# WA Stock Count

Mobile web app (installable PWA) for the WA warehouse stock count.

- Loads the live item list from the published "NEW WEEKLY STOCK TAKE" sheet.
- Search, categories and brands; count with *qty (box/pallet) × items per pack* lines.
- Sends counts to the "Stock Count - Warehouse" tab through a private Google Apps Script endpoint (URL and key are entered on each device or shared with a team link, never stored in this repo).
- Exports CSV in the same 2-row layout as the sheet.

## Releasing an update
Edit the files, bump `APP_VERSION` in `index.html` **and** `VERSION` in `sw.js`, commit and push. Phones show "New version available → Update".
