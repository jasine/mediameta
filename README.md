# MediaMeta

MediaMeta is a macOS media inspection app. This repository contains only the
public-facing bilingual website, reviewed screenshots, guide and distribution
status. **It does not contain application source code or installer binaries.**

## Preview

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory .
```

Open `http://127.0.0.1:8765/` (Chinese) or `/en/` (English).
The site is plain HTML/CSS/JavaScript with local assets and no build step.

## GitHub Pages setup (not deployed yet)

1. Create a public GitHub repository named `mediameta-public`.
2. Push only this repository's fresh `main` branch; do not copy any private app
   repository history, branches, tags or credentials.
3. In Settings → Pages, choose **Deploy from a branch**, **main**, **/(root)**.
   `.nojekyll` tells Pages to serve the static files without Jekyll processing.
4. Verify both languages, images, navigation and distribution status at the
   project-site path `/mediameta-public/`.

Nothing in this checkout enables hosting or publishes a release automatically.

## Downloads and distribution status

Public downloads are not available yet. `release.json` describes the referenced
**test build**, not an available public release. The test build uses ad-hoc
signing and has not been notarized by Apple.

After distribution approval, attach approved installers and SHA-256 checksums to
**GitHub Releases** and update the website with those release asset URLs. Do not
commit DMG/ZIP files, models, debug symbols or internal build/audit reports here.
Licensing, signing/notarization and clean-machine installation checks must be
resolved before public distribution; this source separation is not approval.

## Editing

Edit the Chinese `index.html` / `guide.html` and `locales/en.json` together.
English pages in `en/` are generated from those files by the private parent
project's locale tooling; they are already checked in and need no generator to
be served. Private packaging scripts and screenshot provenance remain private.

## Rights

Public visibility does not grant an open-source license for the app, website or
screenshots. No additional license is granted by this repository.
