---
summary: Extension runtime structure, file ownership, and source-of-truth boundaries.
read_when:
  - architecture changes
  - extension wiring
  - file ownership
  - redirect flow
---

# Architecture

## Structure

- [`web-extension`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension): source-of-truth JS/CSS/manifest
- [`YTSafariFocus/YTSafariFocus`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/YTSafariFocus/YTSafariFocus): thin iOS host app
- [`YTSafariFocus/YTSafariFocus Extension/Resources`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/YTSafariFocus/YTSafariFocus%20Extension/Resources): bundled extension resources used by the Safari target

## Runtime Pieces

- [`shared-config.js`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/shared-config.js)
  - classifies URLs into `home`, `subscriptions`, `watch`, `search`, `discovery`, `intentional`, `other`
  - preserves the current host when building redirect targets
- [`background.js`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/background.js)
  - listens to top-level committed + SPA navigation updates
  - redirects blocked routes to subscriptions
- [`shared-content.js`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/shared-content.js)
  - DOM scheduler
  - mutation/navigation hooks
  - local fallback panel helpers
- [`youtube-content.js`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/youtube-content.js)
  - sets host/page attributes on `<html>`
  - applies mobile cleanup
  - detects signed-out subscriptions state
- [`youtube.css`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension/youtube.css)
  - desktop cleanup selectors
  - watch-page layout collapse
  - mobile UI hiding

## Host App

- app target is only a container for the Safari extension
- launch screen explains how to enable the extension in iOS Settings
- the app itself does not modify YouTube

## Source Of Truth

- edit files under [`web-extension`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension) first
- keep [`YTSafariFocus/YTSafariFocus Extension/Resources`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/YTSafariFocus/YTSafariFocus%20Extension/Resources) in sync before building or shipping

## Design Constraints

- no settings UI
- no per-feature toggles
- no backend/service dependency
- redirect-first approach for home/discovery blocking
