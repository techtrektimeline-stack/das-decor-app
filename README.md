# Das Decor App — Step 3 (`ሶስተኛ`)

Complete Phase 1 implementation matching `Das Decor App Specification.pdf` Section 10:
- **Step 1:** Login & Roles (Owner/Worker + Telegram invite), Inventory (categories, compressed photos, notes), Events, Automatic Pricing + Distance Zones.
- **Step 2:** Calendar, Live Time-Overlap Shortage Alerts, Worker View (no prices), Loading & Returning Checklist, IndexedDB Offline Sync Queue.
- **Step 3:**
  - **Payments & Receipts (`ክፍያዎች`):** Multiple installments per event, total/paid/unpaid balance clearly highlighted.
  - **Rentals (`ኪራይ`):** Rented-in supplier items (automatically deducted from event Profit) and Rented-out items with return tracking.
  - **Damage & Loss Log with Photo:** Upload compressed damage photo directly inside the checklist.
  - **Branded Quote PNG (`የዋጋ ምስል`):** Generates a clean Das Decor PNG quote card ready to share to Telegram.
  - **Setup Time Estimates:** Log actual setup minutes per event type to show an estimated range (`2–3 ሰዓት`) + tight-schedule warning (`< 2 hrs` gap on same day).
  - **Onboarding fix:** Brand-new logged-in users go straight to `Create Business (Owner)` instead of seeing the Worker banner.
  - **Cache bump (`das-v4`):** Ensures phones pick up the new version automatically.
