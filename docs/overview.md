---
summary: Product scope, supported routes, UI cleanup, and current limits.
read_when:
  - project overview
  - feature scope
  - route behavior
  - product limits
---

# Overview

## Goal

Safari Web Extension for iPhone/iPad that makes YouTube subscription-first.

## Current Behavior

- supported hosts:
  - `https://www.youtube.com/*`
  - `https://m.youtube.com/*`
- redirects these routes to subscriptions:
  - `/`
  - `/feed/recommended`
  - `/shorts/...`
  - `/feed/explore`
  - `/feed/trending`
  - discovery category routes like `/gaming`, `/news`, `/live`
- allows intentional routes to stay open:
  - `/watch`
  - `/results`
  - `/playlist`
  - `/channel/...`
  - `/@handle`
  - `/account`
  - selected personal feed routes like library/history/notifications

## UI Cleanup

- desktop:
  - hides Home/Shorts/explore/trending entry points in guide, mini-guide, pivot bar
  - hides discovery shelves
  - hides watch-page related/recommended/autoplay/endscreen UI
  - keeps primary video column and comments
- mobile:
  - hides bottom-nav Home and Shorts entry points
  - hides Shorts shelves/cards
  - hides mobile related-results containers on watch pages

## Signed-Out Behavior

- `/feed/subscriptions` is allowed
- if YouTube shows sign-in prompts instead of the feed, the extension replaces the page with a local panel
- panel actions:
  - `Search`
  - `Sign in`

## Limits

- mobile cleanup is intentionally narrower than desktop cleanup
- YouTube DOM changes can break selectors without warning
- simulator behavior is not reliable enough to treat as final acceptance
