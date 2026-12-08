# r-gzip

A free, ad-free, cross-platform graphical archiver. Windows / macOS / Linux built from one codebase —
full read/write for zip / 7z / tar, read-only extraction for RAR.

[简体中文](README.md) | **English**

## Screenshots

<p align="center">
  <img src="assets/screens/main-list.png" width="860" alt="Main window: folder tree, file list, detail pane">
</p>

<p align="center"><sub>Main window · folder tree on the left, type-colored file list, details at the bottom</sub></p>

<p align="center">
  <img src="assets/screens/context-menu.png" width="860" alt="Context menu: open / extract / compress / copy-cut / rename / delete">
</p>

<p align="center"><sub>Context menu · open, internal viewer, extract to folder, add to archive, password, copy/cut, rename, delete</sub></p>

<p align="center">
  <img src="assets/screens/dark-mode.png" width="860" alt="Dark mode">
</p>

<p align="center"><sub>Dark mode</sub></p>

<p align="center">
  <img src="assets/screens/compress-settings.png" width="860" alt="Settings · Compression">
</p>

<p align="center"><sub>Settings · archive password, archive format, compression method</sub></p>

<p align="center">
  <img src="assets/screens/update-settings.png" width="860" alt="Settings · Integration: updates and custom update endpoint">
</p>

<p align="center"><sub>Settings · Integration: current version, check for updates, check on startup, custom update endpoint</sub></p>

<p align="center">
  <img src="assets/screens/about.png" width="620" alt="About: version and donation QR codes">
</p>

<p align="center"><sub>About · version and donation entry</sub></p>

## Download

See [Releases](https://github.com/xiaotuni/r-gzip/releases/latest) for the latest version.

| Platform | Installer | Notes |
|---|---|---|
| Windows 10 / 11 (x64) | `r-gzip_<version>_x64-setup.exe` | NSIS installer, supports in-app updates |
| macOS / Linux | Not released yet | Build from source |

2.5 seconds after launch the app silently checks for a new version and only shows a dialog when one exists.
**Nothing is downloaded or installed until you click "Update now"** — the package is minisign-verified,
and a signature mismatch aborts the install.

## Features

- **Formats**: read/write zip / 7z / tar (including gz, bz2, xz); RAR4 / RAR5 extraction only; multi-volume zip / 7z / rar
- **List interaction**: Ctrl / Shift multi-select and rubber-band selection, draggable columns, sticky header, inline rename, per-area font settings
- **Inside archives**: directory tree, selective extraction, test archive, create / rename / delete / copy / cut / paste (batched progress)
- **Internal viewer**: view text inside archives and on disk, encoding detection with manual override, edit and save back into the archive for files under 5 MB
- **Appearance**: dark mode, Chinese / English UI, per-area font size / color / letter spacing, window position and size memory
- **Other**: file associations, overwrite prompts, free-space precheck and atomic writes, archive info (version / platform / MD5), file info (cluster alignment / compression estimate)

## Donate

If it saved you a little time, you can buy the author a coffee.

<p align="center">
  <img src="assets/wechat-pay.png" width="200" alt="WeChat Pay">
  <img src="assets/alipay-pay.png" width="200" alt="Alipay">
</p>

<p align="center"><sub>WeChat / Alipay</sub></p>
