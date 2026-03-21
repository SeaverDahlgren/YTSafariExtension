---
summary: Common setup, signing, caching, simulator, and runtime failure modes.
read_when:
  - troubleshooting
  - simulator issues
  - signing issues
  - empty feed regressions
---

# Troubleshooting

## App Opens But Nothing Happens

Expected. The iOS app is a container only.

Use Safari after enabling the extension in:

- `Settings -> Apps -> Safari -> Extensions -> YTSafariFocus`

## Extension Enabled, But YouTube Is Unchanged

Check:

- ran the `YTSafariFocus` app target, not only the extension target
- extension is enabled in Safari settings
- YouTube permission is allowed
- Safari was fully closed and reopened after enabling

## Works On `www`, Not On Mobile

Verify the page is actually on `m.youtube.com` or `www.youtube.com`. Safari can switch between hosts depending on desktop/mobile mode.

If behavior looks stale:

- remove the app from device/simulator
- rerun from Xcode
- disable/re-enable the extension

## Mobile Feed Is Empty

This usually means a selector is too broad and is hiding shared feed containers. Check recent edits to:

- [`web-extension/youtube-content.js`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/youtube-content.js)
- [`web-extension/youtube.css`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/youtube.css)

Known safe pattern:

- hide bottom-nav Home/Shorts
- hide Shorts-specific renderers
- do not hide generic mobile shelf containers unless verified against the subscriptions feed

## Extension Missing From Safari Settings

Usually signing/install issue.

Check:

- Apple Team set on both targets
- device trusts the developer profile
- app was launched once after install

## Simulator Looks Wrong

Treat simulator as a smoke-test environment only. Final acceptance should be on real hardware because Safari Web Extension behavior on simulator can be inconsistent.
