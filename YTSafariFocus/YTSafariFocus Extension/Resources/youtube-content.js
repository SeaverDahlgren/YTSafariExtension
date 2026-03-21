(function initYouTubeFocus() {
  const config = self.YTFocusConfig;
  const utils = self.YTFocusContentUtils;
  const site = config.SITES.youtube;

  const BLOCKED_ATTR = "data-ytfocus-youtube-blocked";
  const HOST_ATTR = "data-ytfocus-youtube-host";
  const PAGE_ATTR = "data-ytfocus-youtube-page";
  const PANEL_ID = "ytfocus-youtube-panel";
  const SIGN_IN_SELECTORS = [
    'a[href*="ServiceLogin"]',
    'ytd-guide-signin-promo-renderer',
    'tp-yt-paper-button[aria-label*="Sign in"]',
    'yt-button-view-model a[href*="ServiceLogin"]'
  ];
  const PANEL_ACTIONS = [
    { href: "/results?search_query=", label: "Search" },
    { href: "https://accounts.google.com/ServiceLogin?service=youtube", label: "Sign in" }
  ];
  const MOBILE_DISCOVERY_LINKS = [
    "/",
    "/feed/explore",
    "/feed/trending"
  ];
  const MOBILE_NAV_LABELS = [
    "home",
    "shorts"
  ];

  function getHostType() {
    return location.hostname === "m.youtube.com" ? "mobile" : "desktop";
  }

  function getSubscriptionsUrl() {
    return location.origin + "/feed/subscriptions";
  }

  function isSubscriptionsUnavailable() {
    return SIGN_IN_SELECTORS.some(function hasPrompt(selector) {
      return Boolean(document.querySelector(selector));
    });
  }

  function hideMobileNavigationAnchor(anchor) {
    const href = (anchor.getAttribute("href") || "").trim();
    const path = href ? new URL(href, location.origin).pathname : "";
    const isDiscoveryLink = MOBILE_DISCOVERY_LINKS.indexOf(path) >= 0 || path.indexOf("/shorts") === 0;

    if (!isDiscoveryLink) {
      return;
    }

    const inBottomNav = anchor.closest(
      "ytm-pivot-bar-renderer, ytm-pivot-bar-item-renderer, ytm-navigation-bar-renderer, [role='tablist']"
    );

    if (!inBottomNav) {
      return;
    }

    const container = anchor.closest(
      "ytm-pivot-bar-item-renderer, ytm-navigation-item-renderer, [tab-identifier], [role='tab'], [role='button'], button, li"
    );

    utils.hideElement(container || anchor);
  }

  function hideMobileBottomNavNode(node) {
    const label = [
      node.getAttribute("aria-label") || "",
      node.getAttribute("title") || "",
      node.textContent || ""
    ].join(" ").trim().toLowerCase();

    if (!MOBILE_NAV_LABELS.some(function matches(value) {
      return label === value || label.indexOf(value + " ") === 0 || label.indexOf(" " + value) >= 0;
    })) {
      return;
    }

    const inBottomNav = node.closest(
      "ytm-pivot-bar-renderer, ytm-pivot-bar-item-renderer, ytm-navigation-bar-renderer, [role='tablist']"
    );

    if (!inBottomNav) {
      return;
    }

    const container = node.closest(
      "ytm-pivot-bar-item-renderer, ytm-navigation-item-renderer, [tab-identifier], [role='tab'], button, li"
    );

    utils.hideElement(container || node);
  }

  function hideMobileDiscoveryUi(route) {
    if (getHostType() !== "mobile") {
      return;
    }

    document.querySelectorAll('a[href], area[href]').forEach(hideMobileNavigationAnchor);
    document.querySelectorAll(
      "ytm-pivot-bar-renderer a, ytm-pivot-bar-renderer button, ytm-pivot-bar-item-renderer, ytm-navigation-bar-renderer a, ytm-navigation-bar-renderer button, [role='tablist'] a, [role='tablist'] button, [role='tablist'] [role='tab']"
    ).forEach(hideMobileBottomNavNode);

    [
      "ytm-reel-shelf-renderer",
      "ytm-rich-section-renderer[is-shorts]",
      "ytm-rich-item-renderer:has(a[href^='/shorts'])",
      "ytm-video-with-context-renderer:has(a[href^='/shorts'])"
    ].forEach(function hideSelector(selector) {
      document.querySelectorAll(selector).forEach(function hideNode(node) {
        utils.hideElement(node);
      });
    });

    if (route.pageType === "watch") {
      [
        "ytm-item-section-renderer[section-identifier='related-items']",
        "ytm-watch-next-secondary-results-renderer"
      ].forEach(function hideSelector(selector) {
        document.querySelectorAll(selector).forEach(function hideNode(node) {
          utils.hideElement(node);
        });
      });
    }
  }

  function cleanup() {
    document.documentElement.removeAttribute(HOST_ATTR);
    document.documentElement.removeAttribute(PAGE_ATTR);
    utils.hidePanel(PANEL_ID, BLOCKED_ATTR);
  }

  function applyFocusMode() {
    const route = site.classifyUrl(location.href);
    const hostType = getHostType();

    document.documentElement.setAttribute(HOST_ATTR, hostType);
    document.documentElement.setAttribute(PAGE_ATTR, route.pageType);

    if (route.redirectTarget && location.href !== route.redirectTarget) {
      location.replace(route.redirectTarget);
      return;
    }

    if (route.pageType === "subscriptions" && isSubscriptionsUnavailable()) {
      utils.showPanel({
        actions: PANEL_ACTIONS,
        blockedAttr: BLOCKED_ATTR,
        body: "Sign in to open your subscriptions feed, or use search to open a specific video, playlist, or channel.",
        kicker: site.kicker,
        panelId: PANEL_ID,
        title: "Subscriptions unavailable"
      });
      return;
    }

    if (route.pageType === "other") {
      cleanup();
      return;
    }

    utils.hidePanel(PANEL_ID, BLOCKED_ATTR);
    hideMobileDiscoveryUi(route);
  }

  const scheduleRefresh = utils.createScheduler(applyFocusMode);

  utils.installNavigationHooks(scheduleRefresh, [
    "yt-navigate-finish",
    "yt-page-data-updated"
  ]);
  utils.observeDom(scheduleRefresh);
  scheduleRefresh();
})();
