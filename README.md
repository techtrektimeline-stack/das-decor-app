# Das Decor App — Step 2 (`ሁለተኛ`)

Includes everything from Step 1 plus Section 10 Step 2:
- **Calendar (`ቀን መቁጠሪያ`):** Monthly booked-days grid, next-30-days count, tap a date to inspect all events, times, venues, and shortages.
- **Shortage Alerts:** Live time-overlap shortage checking inside the event editor, event list, and calendar day view (morning + evening non-overlapping reuse supported).
- **Worker View:** Approved workers see upcoming events, venues, times, item quantities, and checklists with zero prices, costs, or team controls.
- **Loading & Returning Checklist:** Tick off every item on load and return; unticked items are highlighted in red; supports quick damaged/lost counts and notes.
- **Offline-First Sync (`IndexedDB` + Queue):** Saves immediately on the phone without internet and automatically syncs queued changes (`items`, `item_prices`, `events`, `event_financials`, `event_items`, `checklist_entries`) to Supabase when back online.
- **Pre-configured `config.js`:** Already points to your live Supabase project URL and public publishable key.
- **RFC-4122 UUID IDs:** Ensures offline-created items and events sync cleanly into Postgres `uuid` columns.
- **Cache bump (`das-v3`):** Forces installed phones to pick up the new version.
