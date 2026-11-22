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

## Public repository and GitHub Pages

- Repository: https://github.com/jasine/mediameta
- Website: https://mediameta.context-tech.com/
- Original Pages address: https://jasine.github.io/mediameta/ (redirects to the custom domain)
- Publishing source: **main**, **/(root)**, using **Deploy from a branch**.
  `.nojekyll` serves the checked-in static files without Jekyll processing.
- `CNAME` and the Pages custom-domain setting use `mediameta.context-tech.com`;
  its DNS CNAME points to `jasine.github.io`. HTTPS is enforced once the certificate is ready.
- Both Chinese and English pages support the custom-domain root and the project-site prefix `/mediameta/`.

Only this repository's fresh website history is published. Do not push the
private app repository's history, branches, tags or credentials to this remote.
Pushing `main` updates the website after GitHub Pages finishes deployment; it
does not publish application binaries or create GitHub Releases.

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
