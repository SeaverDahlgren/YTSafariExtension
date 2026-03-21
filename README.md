# YT Safari Focus

Safari Web Extension for iOS/iPadOS that keeps YouTube centered on subscriptions.

## Behavior

- redirects `www.youtube.com` and `m.youtube.com` home/discovery routes to subscriptions
- removes Home and Shorts entry points from desktop and mobile YouTube UI
- strips related/recommended watch-page UI so watch pages stay focused on video + comments
- shows a local fallback panel on subscriptions when the user is signed out

## Repo Layout

- [`web-extension`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/web-extension): source-of-truth extension bundle
- [`YTSafariFocus`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/YTSafariFocus): Xcode host app + Safari extension wrapper
- [`docs`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/docs): project docs

## Docs

- [`docs/overview.md`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/docs/overview.md): product scope, supported behavior, limits
- [`docs/architecture.md`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/docs/architecture.md): runtime structure and file ownership
- [`docs/development.md`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/docs/development.md): edit/sync/build workflow
- [`docs/testing.md`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/docs/testing.md): device install and manual test matrix
- [`docs/troubleshooting.md`](/Users/seaverdahlgren/Desktop/Coding/agenticPrograms/YTSafariExtension/docs/troubleshooting.md): common setup/runtime failures
