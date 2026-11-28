# GenAI Week 2 Lab

Eight small projects from a GenAI internship practice set, organized as a separate GitHub repository with a project hub, setup notes, and GitHub Pages deployment.

**Project hub:** https://broyadav780-netizen.github.io/GenAI-Week2-Lab/  
**Repository:** https://github.com/broyadav780-netizen/GenAI-Week2-Lab

## Projects

| Project | Brief | How to open |
|---|---|---|
| [Pagewright](resume-builder/) | Offline resume maker | Open resume-builder/index.html |
| [Inkwell](scribbly-notes/) | Notebook-style revision notes | Open scribbly-notes/index.html |
| [Galla](bill-book/) | Shop billing PWA prototype | Serve this folder on localhost or HTTPS, then open bill-book/ |
| [Jugaad Dash](auto-rally/) | Canvas auto-rickshaw racing game | Serve this folder on localhost or HTTPS, then open auto-rally/ |
| [OfferTrail](job-clipper/) | Chromium job-saving extension prototype | Load job-clipper/ unpacked from edge://extensions or chrome://extensions |
| [Swatchling](style-spy/) | Chromium page-style inspector prototype | Load style-spy/ unpacked from edge://extensions or chrome://extensions |
| [Cross-Q](skills/cross-q/) | Oral-exam examiner skill | Copy the skill folder into your agent's skills directory |
| [Chai & Co. Glow-Up](same-page-new-design/) | Before/after café design exercise | Open before.html and after.html |

## Run locally

Most projects are plain HTML/CSS/JavaScript and do not need a build step. For PWAs and browser features that require a secure context, serve the repository from localhost:

    python -m http.server 8000

Then open http://localhost:8000/ and choose a project. Chromium extensions must be loaded from the appropriate extensions page with Developer mode enabled; they are source folders, not part of the hosted Pages site. The skill is portable Markdown, not a web app.

## GitHub Pages

The workflow in .github/workflows/pages.yml deploys the repository root from main. GitHub Pages hosts the project hub and static web prototypes. PWAs need HTTPS or localhost for install and service-worker support. Browser extensions still require local installation.

## Project status

These are starter prototypes from the supplied archive. Verified checks include the live project hub, Pagewright's 35-entry preview and JSON import, Inkwell's long-note pagination, five Galla calculation cases with history persistence, and a full desktop Jugaad Dash race with best-time persistence. See PROJECT_STATUS.md for results and remaining acceptance checks. Tests used sample data; Galla is not production billing software.

## Contributing

See CONTRIBUTING.md. Keep projects dependency-light, explain limitations, and never commit personal resume, job, shop, customer, payment, or secret data.

## Third-party code

bill-book/qr.js contains the QRCode generator bundled from qrcode-terminal's vendored QRCode, attributed to Kazuhiko Arase and distributed under the MIT License. See THIRD-PARTY-NOTICES.md.