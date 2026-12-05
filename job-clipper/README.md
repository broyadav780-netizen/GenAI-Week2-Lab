# OfferTrail

Manifest V3 Chromium extension prototype for collecting job listings into a local board.

## Install locally

1. Download this repository ZIP or clone it, then extract it.
2. Open `chrome://extensions` in Chrome or `edge://extensions` in Edge and enable **Developer mode**.
3. Choose **Load unpacked** and select the extracted `job-clipper` folder (the folder containing `manifest.json`).
4. Pin OfferTrail, open a job listing, and open the extension popup. Review and edit detected fields before saving.
5. Open the board from the popup to review saved listings.

The extension uses local browser storage. It reads JobPosting JSON-LD when present and falls back to the active page title and URL; detection can fail on some sites, so review and edit every field before saving. The board supports four stages, search, edit, delete, drag-and-drop, deadline notifications, and CSV export. Only HTTP(S) job links are opened, and spreadsheet formula prefixes are escaped on CSV export. Review the `activeTab`, `scripting`, `storage`, `alarms`, and `notifications` permissions in `manifest.json` before installing.

Run the dependency-free extraction and save check with `node test-popup.mjs`, and the board workflow check with `node test-board.mjs`. These verify structured job extraction, saving, script-based event wiring (required by the Manifest V3 extension-page policy), search filtering, edit/move/delete actions, URL validation, and CSV formula escaping.

The repository's automated smoke checks exercised structured data detection, saving, board search/edit/move/delete, URL validation, and CSV formula-prefix escaping with fake data. Installing the unpacked extension in Chrome or Edge, checking real job sites, and observing a real deadline notification remain unverified. Do not use this prototype as a secure job database.
