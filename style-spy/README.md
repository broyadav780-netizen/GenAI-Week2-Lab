# Swatchling

Manifest V3 Chrome extension prototype for inspecting page colours and fonts.

## Install locally

1. Download this repository or clone it.
2. In Chrome, open `chrome://extensions` and enable **Developer mode**.
3. Choose **Load unpacked** and select this `style-spy` folder.
4. Visit a page you are allowed to inspect and open the Swatchling popup.

The extension requests access to the active tab to inspect its rendered styles. Review permissions in `manifest.json` before installing. Multi-site accuracy and all acceptance checks remain to be verified; see the root [project status](../PROJECT_STATUS.md).
