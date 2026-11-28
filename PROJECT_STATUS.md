# Project status

The attached archive describes these as first drafts. This table records what is present and what still needs a human acceptance check. A feature appearing in source code is not proof that it has passed its assignment's "Done when" criteria.

| Project | Implemented | Known follow-up |
|---|---|---|
| Pagewright | Responsive A4 editor, three distinct layouts (single column, two column, banner), draggable sections, print stylesheet, and JSON save/load | Verify long-print pagination and JSON round trip in a real browser. |
| Inkwell | Three local SIL OFL handwriting fonts, four ink choices, three paper styles, stable word variation, measured line wrapping, paged preview, PDF and per-page PNG export | A 60-line sample produced a three-page preview. Verify line integrity, font loading with Wi-Fi off, and visual print/PNG quality. |
| Galla | Billing page, local QR generator, manifest, service worker | Configure a test shop/UPI ID and verify five totals, QR payload, bill image, persistence, install, and offline mode on a phone. Do not use as production billing software. |
| Jugaad Dash | Canvas game, manifest, service worker | Play full races on a phone; check touch, fair collisions/laps, finish, best time, sound, install, and offline mode. |
| OfferTrail | MV3 extension source with JSON-LD/OG/title fallbacks, manual entry message, board columns, edit/delete, drag, search, alarms, local storage, and CSV export | Install in Chrome; test three job sites, notification timing, drag, and CSV in Excel/Sheets. |
| Swatchling | MV3 extension source with area/text-weighted style collection, HEX swatches, font rows, copy, saved kits, CSS export, and scripting-error message | Check colour weighting and font collection by hand on five sites, copy actions, saved kits after restart, and blocked-page messaging. |
| Cross-Q | Examiner skill draft | Run the requested comparison on physics, history, and code notes; record findings in `skills/cross-q/TESTING.md`. |
| Chai & Co. Glow-Up | Before/after pages and notes | The notes say general design principles were used; run the requested design-skill critique if that assignment requirement matters. |

The source archive does not contain the omitted projects numbered 1, 2, 4, 6, 9, 11, 12, 14, or 15.
