---
summary: Device install flow and manual regression matrix for desktop and mobile YouTube.
read_when:
  - testing
  - device install
  - safari extension enablement
  - regression checks
---

# Testing

## Preferred Environment

- real iPhone/iPad running Safari
- simulator only for quick smoke checks

## Install Flow

1. Open [`YTSafariFocus.xcodeproj`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/YTSafariFocus/YTSafariFocus.xcodeproj) in Xcode.
2. Set signing for:
   - `YTSafariFocus`
   - `YTSafariFocus Extension`
3. Run the `YTSafariFocus` scheme on the device.
4. Open the `YTSafariFocus` app once.
5. On device: `Settings -> Apps -> Safari -> Extensions -> YTSafariFocus`.
6. Enable the extension and allow it on YouTube.

## Manual Test Matrix

- host coverage:
  - `https://www.youtube.com/`
  - `https://m.youtube.com/`
- redirect checks:
  - `/` -> `/feed/subscriptions`
  - `/feed/recommended` -> `/feed/subscriptions`
  - `/shorts/...` -> `/feed/subscriptions`
  - `/feed/explore` -> `/feed/subscriptions`
  - `/feed/trending` -> `/feed/subscriptions`
- allowed routes:
  - `/watch?v=...` stays open
  - `/results?search_query=...` stays open
  - channel/profile URLs stay open
- watch cleanup:
  - desktop related sidebar absent
  - desktop endscreen recommendations absent
  - comments remain visible
  - mobile related-items containers hidden
- mobile nav cleanup:
  - bottom-nav Home hidden
  - bottom-nav Shorts hidden
  - subscription feed videos still render
- signed-out subscriptions:
  - fallback panel appears
  - `Search` and `Sign in` links work

## Retest Triggers

Retest full matrix after changes to:

- [`web-extension/shared-config.js`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/shared-config.js)
- [`web-extension/background.js`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/background.js)
- [`web-extension/youtube-content.js`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/youtube-content.js)
- [`web-extension/youtube.css`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/youtube.css)
