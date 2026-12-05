# Swatchling

Manifest V3 Chromium extension prototype for inspecting page colours and typography.

## Install locally

1. Download this repository ZIP or clone it, then extract it.
2. Open `chrome://extensions` in Chrome or `edge://extensions` in Edge and enable **Developer mode**.
3. Choose **Load unpacked** and select the extracted `style-spy` folder (the folder containing `manifest.json`).
4. Visit a normal web page you are allowed to inspect, then open the Swatchling popup.

The extension reads the active tab's computed styles when its popup opens. It displays frequent colours and font details, copies a colour or CSS declaration when clicked, and stores named kits in local extension storage. Some browser-internal, protected, cross-origin, or unusual pages may block style inspection. Review `activeTab`, `scripting`, `storage`, and `clipboardWrite` in `manifest.json` before installing.

Automated smoke checks exercised style extraction, colour conversion, font display, kit persistence, and CSS export with fake page styles. Installing the unpacked extension in Chrome or Edge, checking several real sites, and testing clipboard behavior in the browser remain unverified.
