# Das Decor App — Step 1 (`መጀመሪያ`)

Static mobile-first PWA (no build step). Upload all files to your GitHub repo root (GitHub Pages / HTTPS).

## Included in Step 1 (Spec Section 10)
- **Login & Roles (Supabase-ready):** Owner login/signup, business setup, Telegram worker invite link (`?invite=<token>`), approve/suspend workers, server-enforced isolation via `item_prices` & `event_financials` RLS.
- **Inventory (`እቃዎች`):** Name, category, photo (auto-compressed), total quantity, unit price (ETB), optional notes, edit & delete.
- **Events (`ዝግጅቶች`):** Event type, client name & phone, preferred contact channel, venue & address, date, start/end time, item selection.
- **Automatic Pricing (`ዋጋ ማውጫ`):** Live preview of items subtotal + transport (manual or distance zones) + optional labor - discount = total & remaining balance.
- **Existing prototype features kept & fixed:** Time-overlap shortage warnings, Telegram share (crew list without prices / client quote with prices), JSON export/import backup (now refreshes UI on import), offline Service Worker with old-cache cleanup (`das-v2`), plus Amharic/English (`አማ / EN`) switch.

## Connect Supabase
Edit `config.js` and paste only:
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY` (publishable key)

Never place your database password or `service_role` key inside `config.js`.
