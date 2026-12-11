/* Serves doctor photos uploaded from the admin panel (private Blob store). */
const { get } = require('@vercel/blob');
module.exports = async (req, res) => {
  const p = String((req.query && req.query.p) || '');
  if (!/^photos\/[a-z0-9-]+\.(jpg|png|webp)$/.test(p)) return res.status(404).end();
  try {
    const r = await get(p, { access: 'private' });
    if (!r || r.statusCode !== 200) return res.status(404).end();
    res.setHeader('Content-Type', r.blob.contentType || 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    return res.status(200).send(Buffer.from(await new Response(r.stream).arrayBuffer()));
  } catch (e) {
    console.error('photo', e);
    return res.status(500).end();
  }
};
