# GenAI Week 2 Lab

Eight small projects from a GenAI internship practice set, organized as a separate GitHub repository with a project hub, setup notes, and GitHub Pages deployment.

**Project hub:** https://broyadav780-netizen.github.io/GenAI-Week2-Lab/  
**Repository:** https://github.com/broyadav780-netizen/GenAI-Week2-Lab

## Projects

| Project | Brief | How to open |
|---|---|---|
| [Pagewright](resume-builder/index.html) | Offline resume maker | Open resume-builder/index.html |
| [Inkwell](scribbly-notes/index.html) | Notebook-style revision notes | Open scribbly-notes/index.html |
| [Galla](bill-book/index.html) | Shop billing PWA prototype | Serve this folder on localhost or HTTPS, then open bill-book/index.html |
| [Jugaad Dash](auto-rally/index.html) | Canvas auto-rickshaw racing game | Serve this folder on localhost or HTTPS, then open auto-rally/index.html |
| [OfferTrail](job-clipper/README.md) | Chromium job-saving extension prototype | Follow the local installation steps below; review `job-clipper/manifest.json` |
| [Swatchling](style-spy/README.md) | Chromium page-style inspector prototype | Follow the local installation steps below; review `style-spy/manifest.json` |
| [Cross-Q](skills/cross-q/index.html) | Oral-exam examiner skill | Read the skill page, then copy the skill folder into your agent's skills directory |
| [Chai & Co. Glow-Up](same-page-new-design/after.html) | Before/after café design exercise | Open the redesign and use its link to switch to the original page |

## Test online

- [Play Jugaad Dash](https://broyadav780-netizen.github.io/GenAI-Week2-Lab/auto-rally/)
- [Compare Chai & Co.](https://broyadav780-netizen.github.io/GenAI-Week2-Lab/same-page-new-design/after.html) · [Open the original](https://broyadav780-netizen.github.io/GenAI-Week2-Lab/same-page-new-design/before.html)
- [Read Cross-Q](https://broyadav780-netizen.github.io/GenAI-Week2-Lab/skills/cross-q/) · A live oral-exam test still requires an agent session; see [Cross-Q checks](skills/cross-q/TESTING.md).
- [Install and test OfferTrail](job-clipper/README.md) · [Install and test Swatchling](style-spy/README.md). Browser extensions must be loaded locally in Edge or Chrome; they cannot run as hosted web pages.

## Run locally

Most projects are plain HTML/CSS/JavaScript and do not need a build step. For PWAs and browser features that require a secure context, serve the repository from localhost:

    python -m http.server 8000

Then open http://localhost:8000/ and choose a project. The hub links point to explicit HTML entry files so they also work when opened from a local file browser.

### Install OfferTrail or Swatchling locally

1. Download this repository as a ZIP or clone it, then extract it.
2. Open `chrome://extensions` in Chrome or `edge://extensions` in Edge.
3. Turn on **Developer mode**, choose **Load unpacked**, and select the `job-clipper` folder for OfferTrail or `style-spy` for Swatchling.
4. Pin the extension, open a normal job listing or website, and click the extension icon. Restricted browser pages may block inspection.
5. Review the requested permissions in each folder's `manifest.json`. OfferTrail saves jobs in local extension storage; Swatchling reads the active tab after you open its popup and stores named kits locally.

These are unpacked development extensions, not store-published releases. Browser installation and store submission are not implied by the hosted project hub. See [OfferTrail details](job-clipper/README.md) and [Swatchling details](style-spy/README.md). The Cross-Q skill is portable Markdown, not a web app.

## GitHub Pages

The workflow in .github/workflows/pages.yml deploys the repository root from main or the repair branch. GitHub Pages hosts the project hub and static web prototypes. PWAs need HTTPS or localhost for install and service-worker support. Browser extensions still require local installation.

## Project status

These are starter prototypes from the supplied archive. The hub now links directly to each app entry point, and the comparison pages link to each other. Scripted checks cover Jugaad Dash game flow, OfferTrail extraction and board actions, Swatchling inspection and exports, and local links. See PROJECT_STATUS.md for exact results and checks that still need a real browser, extension installation, or a fresh agent session. Tests use sample data; Galla is not production billing software.

## Contributing

See CONTRIBUTING.md. Keep projects dependency-light, explain limitations, and never commit personal resume, job, shop, customer, payment, or secret data.

## Third-party code

bill-book/qr.js contains the QRCode generator bundled from qrcode-terminal's vendored QRCode, attributed to Kazuhiko Arase and distributed under the MIT License. See THIRD-PARTY-NOTICES.md.
