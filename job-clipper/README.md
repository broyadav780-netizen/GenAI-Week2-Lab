# OfferTrail

Manifest V3 Chrome extension prototype for collecting job listings.

## Install locally

1. Download this repository or clone it.
2. In Chrome, open `chrome://extensions` and enable **Developer mode**.
3. Choose **Load unpacked** and select this `job-clipper` folder.
4. Pin OfferTrail, open a job listing, and open the extension popup. Review and edit detected fields before saving.
5. Open the board from the popup to review saved listings.

The extension uses local Chrome storage. Detection can fail on some sites; enter or correct the fields manually. This prototype still needs the multi-site, reminder, edit/delete, search, and CSV acceptance checks listed in the root [project status](../PROJECT_STATUS.md). Review permissions in `manifest.json` before installing.
