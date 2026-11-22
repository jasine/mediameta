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

Public test release: **v0.1**. The app reports **0.2.0 / Build 83**.
This release preserves the current free-use behavior; purchase activation is not
enabled in this build. Apple silicon Macs only, macOS 14 or later.

- [Release notes and assets](https://github.com/jasine/mediameta/releases/tag/v0.1)
- [DMG installer](https://github.com/jasine/mediameta/releases/download/v0.1/MediaMeta-arm64.dmg)
- [ZIP alternative](https://github.com/jasine/mediameta/releases/download/v0.1/MediaMeta-arm64.zip)
- [Version, size and SHA-256 manifest](https://github.com/jasine/mediameta/releases/download/v0.1/MediaMeta-arm64.json)
- [DMG SHA-256](https://github.com/jasine/mediameta/releases/download/v0.1/MediaMeta-arm64.dmg.sha256)

**Test distribution:** ad-hoc signed, not Developer ID signed or Apple-notarized.
Clean-machine installation and all supported macOS versions have not been
verified. Follow the website installation notes; do not disable macOS security
protections globally. Bundled third-party notices remain in the app.

`release.json` contains the reviewed download URLs and installer hashes.
Installers are Release attachments, not part of website Git history. Do not
commit binaries, models, debug symbols, credentials or internal audit reports.

## Editing

Edit the Chinese `index.html` / `guide.html` and `locales/en.json` together.
English pages in `en/` are generated from those files by the private parent
project's locale tooling; they are already checked in and need no generator to
be served. Private packaging scripts and screenshot provenance remain private.

## Rights

Public visibility does not grant an open-source license for the app, website or
screenshots. No additional license is granted by this repository.
