# YT Safari Focus

Safari Web Extension for iOS/iPadOS that keeps YouTube on subscriptions, removes Home/Shorts/discovery UI, and strips recommendations from watch pages.

## Layout

- `web-extension/`: Safari Web Extension source bundle
- generated Xcode project: created from `web-extension/`

## Behavior

- `/` and `/feed/recommended` redirect to subscriptions
- blocked discovery routes like `/shorts` redirect to subscriptions
- watch pages hide related/recommended UI and keep video + comments
- signed-out subscriptions shows a local fallback panel instead of a loop
