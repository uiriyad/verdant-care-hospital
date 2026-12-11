# Verdant Care Hospital

Website and admin panel for a fictional diagnostic centre, in Bangla (default) with an English switch.

- `index.html` – the whole public site (pages are routed by `#hash`)
- `i18n.js` – Bangla translations and the বাংলা / EN switch for the site
- `doctors.js`, `centres.js` – built-in doctor profiles and specialist centres
- `site-live.js` – makes the site follow what the admin publishes: doctors, specialties, home page services,
  section order, headline, colours, corners and text size
- `site-defaults.js` – what the site shows before anything is published (generated from `admin/data.js`)
- `admin/` – the admin panel (`admin/index.html`), with an EN ⇄ বাংলা switch (`admin/bn.js`, `admin/i18n.js`)
- `api/site.js`, `api/photo.js` – two small Vercel Functions that keep the website settings and doctor photos
  in a private Vercel Blob store
- `assets/` – images

## Publishing changes from the admin

On Vercel, website changes made in the admin are saved on the server, so every visitor sees them.
Saving needs the website password, stored as the `ADMIN_KEY` environment variable of the Vercel project.
Type it once on the admin sign-in screen (or tap the yellow "Preview" chip at the top). Without it the admin
still works, but changes stay in that browser only. To change the password, edit `ADMIN_KEY` in the Vercel
project settings and redeploy.

When the files are opened without the server (as a local file or a preview copy), the admin and the site
talk through the browser's storage instead, so changes show only in that browser.

## Deploy

Vercel, framework "Other", no build command. Needs a private Blob store connected to the project
(it sets `BLOB_READ_WRITE_TOKEN`) and the `ADMIN_KEY` variable. Functions run in `bom1` (Mumbai, see `vercel.json`).

Booking and contact forms keep data in the visitor's browser only; connect them to a backend before going live.
Names, phone numbers, doctors, partners and accreditations are placeholders.
