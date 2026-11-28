# GenAI Week 2 Lab

Eight small projects from a GenAI internship practice set. The repository keeps the original, dependency-light prototypes and adds a project hub, clear run instructions, deployment, and honest notes about unfinished requirements.

**Project hub:** https://broyadav780-netizen.github.io/GenAI-Week2-Lab/  
**Repository:** https://github.com/broyadav780-netizen/GenAI-Week2-Lab

## Projects

| Project | Brief | How to open |
|---|---|---|
| [Pagewright](resume-builder/) | Offline resume maker | Open `resume-builder/index.html` |
| [Inkwell](scribbly-notes/) | Notebook-style revision notes | Open `scribbly-notes/index.html` |
| [Galla](bill-book/) | Shop billing PWA prototype | Serve this folder on localhost or HTTPS, then open `bill-book/` |
| [Jugaad Dash](auto-rally/) | Canvas auto-rickshaw racing game | Serve this folder on localhost or HTTPS, then open `auto-rally/` |
| [OfferTrail](job-clipper/) | Chrome job-saving extension prototype | Load `job-clipper/` unpacked in Chrome |
| [Swatchling](style-spy/) | Chrome page-style inspector prototype | Load `style-spy/` unpacked in Chrome |
| [Cross-Q](skills/cross-q/) | Oral-exam examiner skill | Copy the skill folder into your agent's skills directory |
| [Chai & Co. Glow-Up](same-page-new-design/) | Before/after café design exercise | Open `before.html` and `after.html` |

## Run locally

Most projects are plain HTML/CSS/JavaScript and do not need a build step. For the PWAs and any browser feature that requires a secure context, serve from localhost:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/` and choose a project. Chrome extensions must be loaded from `chrome://extensions` with Developer mode enabled; they are source folders, not part of the hosted site. The skill is portable Markdown and is not executable as a web app.

## GitHub Pages

Pages publishes the repository root from `main` with the workflow in `.github/workflows/pages.yml`. It hosts the project hub and static web prototypes. Installable PWAs need HTTPS or localhost, which GitHub Pages provides. Chrome extensions still require local installation in Chrome.

## Current scope and known gaps

These are starter prototypes from the supplied archive, not claims that every assignment acceptance criterion has passed. Inkwell now includes three local handwriting fonts and its 60-line sample produced a three-page preview; PDF/PNG printing still needs visual review. Pagewright's live A4 preview, template switching, and JSON import passed a 35-entry smoke check; print pagination still needs visual review. Extension behavior and permissions still need hands-on checks across multiple sites; the skill's three comparison trials are not recorded; and PWA install/offline behavior needs device verification. See each project folder and [PROJECT_STATUS.md](PROJECT_STATUS.md) for specifics. Use sample shop details and test values; do not use this prototype as production billing software.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Keep projects dependency-light, explain limitations, and never commit personal resume, job, shop, or payment data.

## Third-party code

`bill-book/qr.js` contains the QRCode generator bundled from `qrcode-terminal`'s vendored QRCode, attributed to Kazuhiko Arase and distributed under the MIT License. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).