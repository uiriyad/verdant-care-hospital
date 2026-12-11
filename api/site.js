/* Verdant Care · website settings store.
   GET  /api/site          → what the public website needs: { at, site }
   GET  /api/site?full=1   → also the admin panel's editable copy: { at, site, admin }
   POST /api/site          → save (needs the admin password in the x-admin-key header)
   Data lives in a private Vercel Blob store as one JSON file. Doctor photos uploaded
   from the admin arrive as data URLs and are stored as separate files under photos/. */
const { put, get } = require('@vercel/blob');
const crypto = require('crypto');

const DOC = 'site/current.json';
const PREV = 'site/previous.json';
const sleep = ms => new Promise(r => setTimeout(r, ms));

function keyOk(k) {
  const real = process.env.ADMIN_KEY || '';
  if (!real || typeof k !== 'string' || !k) return false;
  const a = crypto.createHash('sha256').update(k).digest();
  const b = crypto.createHash('sha256').update(real).digest();
  return crypto.timingSafeEqual(a, b);
}

async function readDoc() {
  const r = await get(DOC, { access: 'private', useCache: false });
  if (!r || r.statusCode !== 200) return null;
  return JSON.parse(await new Response(r.stream).text());
}

/* Turn data: URLs into stored files and give back short links */
async function storePhotos(list, cache) {
  const out = {};
  for (const d of list || []) {
    const m = typeof d.photo === 'string' && d.photo.match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
    if (!m) continue;
    const buf = Buffer.from(m[2], 'base64');
    if (buf.length > 1.5e6) { d.photo = ''; continue; }
    const hash = crypto.createHash('sha1').update(buf).digest('hex').slice(0, 10);
    const id = String(d.id || 'doc').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40) || 'doc';
    const ext = m[1] === 'jpeg' ? 'jpg' : m[1];
    const path = `photos/${id}-${hash}.${ext}`;
    if (!cache[path]) {
      await put(path, buf, { access: 'private', contentType: 'image/' + m[1], addRandomSuffix: false, allowOverwrite: true });
      cache[path] = '/api/photo?p=' + encodeURIComponent(path);
    }
    out[d.id] = cache[path];
    d.photo = cache[path];
  }
  return out;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      const doc = await readDoc();
      if (!doc) return res.status(200).json({ at: 0 });
      const full = req.query && req.query.full === '1';
      return res.status(200).json(full ? doc : { at: doc.at, site: doc.site });
    }
    if (req.method === 'POST') {
      if (!keyOk(req.headers['x-admin-key'])) { await sleep(800); return res.status(401).json({ error: 'wrong-password' }); }
      let body = req.body;
      if (typeof body === 'string') body = JSON.parse(body);
      if (!body || typeof body !== 'object') return res.status(400).json({ error: 'bad-request' });
      if (body.check) return res.status(200).json({ ok: true });
      const { site, admin } = body;
      if (!site || typeof site !== 'object' || !admin || typeof admin !== 'object') return res.status(400).json({ error: 'bad-request' });
      const cache = {};
      const photos = await storePhotos(admin.DOCTORS, cache);
      await storePhotos(site.webDocs, cache);
      const at = Number(body.at) > 0 ? Number(body.at) : Date.now();
      site.at = at;
      const doc = { at, site, admin, savedAt: Date.now() };
      const old = await readDoc().catch(() => null);
      if (old) await put(PREV, JSON.stringify(old), { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true });
      await put(DOC, JSON.stringify(doc), { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true, cacheControlMaxAge: 60 });
      return res.status(200).json({ ok: true, at, photos });
    }
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'method' });
  } catch (e) {
    console.error('site api', e);
    return res.status(500).json({ error: 'server' });
  }
};
