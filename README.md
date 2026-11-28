# GenAI Week 2 Lab

Eight small projects from a GenAI internship practice set. This repository gathers the project source files, an accessible hub, offline assets, and clear setup notes. Acceptance work and manual device checks are recorded in [PROJECT_STATUS.md](PROJECT_STATUS.md).

**Project hub:** https://broyadav780-netizen.github.io/GenAI-Week2-Lab/  
**Repository:** https://github.com/broyadav780-netizen/GenAI-Week2-Lab

## Projects

| Project | Brief | How to open |
|---|---|---|
| [Pagewright](resume-builder/) | Offline resume maker | Open `resume-builder/index.html` |
| [Inkwell](scribbly-notes/) | Notebook-style revision notes | Open `scribbly-notes/index.html` |
| [Galla](bill-book/) | Shop billing PWA prototype | Serve on localhost/HTTPS; open `bill-book/` |
| [Jugaad Dash](auto-rally/) | Canvas auto-rickshaw racer | Serve on localhost/HTTPS; open `auto-rally/` |
| [OfferTrail](job-clipper/) | Chrome job-saving extension | Load `job-clipper/` unpacked in Chrome |
| [Swatchling](style-spy/) | Chrome style-inspector extension | Load `style-spy/` unpacked in Chrome |
| [Cross-Q](skills/cross-q/) | Oral-exam examiner skill | See the skill's README |
| [Chai & Co. Glow-Up](same-page-new-design/) | Before/after café design exercise | Open both pages |

## Run locally

Most projects are plain HTML/CSS/JavaScript without a build step. Start a local server for PWAs and other secure-context features:

```powershell
python -m http.server 8000
```

Visit `http://localhost:8000/`. Chrome extensions must be installed from `chrome://extensions` with Developer mode; they are source folders, not part of the hosted app. Cross-Q is portable Markdown, not a web app.

## GitHub Pages

The Actions workflow publishes the repository root from `main`. It hosts the hub and static pages. GitHub Pages provides HTTPS for PWA installs; Chrome extensions still need local installation.

## Scope and safety

These started as first drafts. Features implemented in code are not necessarily verified against every assignment's acceptance criteria. Inkwell now bundles its three fonts; remaining checks and limitations are in [PROJECT_STATUS.md](PROJECT_STATUS.md). Galla is a learning prototype and must not be used as production billing software. Use sample shop data, never real customer or payment data. Keep resumes, job applications, UPI IDs, and personal details out of commits.

## Contributing and third-party code

See [CONTRIBUTING.md](CONTRIBUTING.md). The bundled QRCode generator is attributed under MIT in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md); Inkwell font licenses are included beside the font files.
