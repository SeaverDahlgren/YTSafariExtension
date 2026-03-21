---
summary: Edit, sync, syntax-check, and Xcode build workflow.
read_when:
  - development workflow
  - syncing extension resources
  - build commands
  - local validation
---

# Development

## Prereqs

- Xcode with iOS SDK
- Apple signing team for device testing
- Node runtime for `node --check`

## Edit Workflow

1. Change source files in [`web-extension`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension).
2. Sync changed extension files into [`YTSafariFocus/YTSafariFocus Extension/Resources`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/YTSafariFocus/YTSafariFocus%20Extension/Resources).
3. Rebuild the Xcode project.
4. Reinstall or rerun on device/simulator if Safari caches the prior bundle.

## Validation

Syntax check JS:

```sh
node --check web-extension/shared-config.js
node --check web-extension/shared-content.js
node --check web-extension/background.js
node --check web-extension/youtube-content.js
```

Build iOS wrapper:

```sh
xcodebuild -project YTSafariFocus/YTSafariFocus.xcodeproj \
  -scheme YTSafariFocus \
  -destination 'generic/platform=iOS' \
  -derivedDataPath /tmp/ytsafarifocus-dd \
  CODE_SIGNING_ALLOWED=NO build
```

## File Ownership

- authoritative extension files:
  - [`web-extension/manifest.json`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/manifest.json)
  - [`web-extension/background.js`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/background.js)
  - [`web-extension/shared-config.js`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/shared-config.js)
  - [`web-extension/shared-content.js`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/shared-content.js)
  - [`web-extension/youtube-content.js`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/youtube-content.js)
  - [`web-extension/youtube.css`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/youtube.css)
- packaged copies:
  - matching files under [`YTSafariFocus/YTSafariFocus Extension/Resources`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/YTSafariFocus/YTSafariFocus%20Extension/Resources)

## Current Warning

`xcodebuild` may emit a host-app launch configuration warning. Current builds still succeed and the warning is non-blocking for extension development.
