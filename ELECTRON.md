# SSS v2 Electron Desktop

This repository can also be packaged as a Windows Electron desktop app. The original website files remain unchanged and continue to work as a website.

## Build locally

Install Node.js 22 or newer, then run:

```sh
npm install
npm start
npm run dist:win
```

Build output is written to `dist/`:

- `SSS-v2-Desktop-2.0.0-x64.exe` — portable single-executable launcher.
- `SSS-v2-Desktop-2.0.0-x64.zip` — packaged app folder in a distribution archive.

The app's HTML pages and assets are bundled into Electron's ASAR archive in the packaged build. This makes the app less immediately editable than a loose source folder, but ASAR is packaging—not encryption or strong source-code protection. It can still be extracted.

## GitHub Actions

Run **Build SSS v2 Electron Desktop** manually from Actions to get build artifacts, or push a tag such as `electron-v2.0.0` to build and attach the EXE and ZIP to a GitHub Release.

The Windows build targets x64. Electron includes Chromium and Node runtime components, so the distributable will be much larger than a normal HTML site.
