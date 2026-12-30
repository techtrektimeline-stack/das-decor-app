# Das Decor App — Step 4 (`አራተኛ` — Complete Spec)

Includes all of Phase 1 (Steps 1–3) plus Phase 2 Room Design & Ethiopian Calendar:
- **Room Design / Smart Layout (`ዲዛይን` tab — Section 7):**
  - Upload or photograph the venue room.
  - Enter **Length × Width × Height (m)** manually.
  - Proposes a layout using **only items from your own inventory** (capped at actual stock!).
  - Draws a branded **2D Visual Floor Plan PNG** ready to present to the client on the spot or share over Telegram.
  - **One-tap Apply to Event** sends the proposed items & quantities directly into the selected event and recalculates total price.
- **Ethiopian Calendar (Section 9):** Accurate Gregorian → Ethiopian date display (`መስከረም`–`ጳጉሜን`, `ዓ.ም.`) alongside Gregorian dates on events, calendar, and quote PNG.
- **Offline-first & Supabase-synced:** Pre-configured `config.js`, IndexedDB queue, `das-v5` cache cleanup.
- **Optional Future Upgrade:** To add photorealistic AI rendering later, call Gemini Vision from a Supabase Edge Function using the room photo, dimensions, and `items` list (keeping the API key on the server, never in `config.js`).
