# Verdant Care Hospital

Static website for a fictional hospital, in Bangla (default) with an English toggle.

- `index.html` – the whole site (pages are routed by `#hash`)
- `i18n.js` – Bangla translations and the বাংলা / EN switch
- `assets/` – images

No build step. Deploy the folder as-is to any static host (Vercel: framework "Other", no build command).

Booking and contact forms keep data in the visitor's browser only; connect them to a backend before going live.
Names, phone numbers, doctors, partners and accreditations are placeholders.
