# Acode Lite

Lightweight Android-only fork of Acode v1.13.8 (MIT). Keeps file open/edit/save,
tabs, syntax highlighting for all bundled languages, find/replace, themes, and
SAF folder access. Removed: plugins/extensions, terminal/proot/Alpine,
FTP/SFTP, Git/AI (not bundled upstream), ads, billing, iOS.

Package id: com.foxdebug.acode.lite

## Build on GitHub Actions
1. Create a GitHub repository named `acode-lite`.
2. Upload this source (zip contents) to the repository root.
3. Open the Actions tab and run "Build Acode Lite".
4. Download `acode-lite.apk` from the run artifact or the Release it publishes.

Optional stable signing: add repository secrets `KEYSTORE_CONTENT`
(base64 of your keystore) and `BUILD_JSON_CONTENT` (base64 of build.json
pointing at /tmp/release.keystore). Without them each build is signed with a
one-time key, so updates require uninstalling first.
