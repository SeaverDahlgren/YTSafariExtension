(function attachYTFocusConfig(global) {
  const YOUTUBE_DESKTOP_HOST = "www.youtube.com";
  const YOUTUBE_MOBILE_HOST = "m.youtube.com";
  const YOUTUBE_HOSTS = new Set([
    YOUTUBE_DESKTOP_HOST,
    YOUTUBE_MOBILE_HOST
  ]);
  const YOUTUBE_SUBSCRIPTIONS_PATH = "/feed/subscriptions";
  const YOUTUBE_HOME_PATHS = new Set(["/", "/feed/recommended"]);
  const YOUTUBE_DISCOVERY_PREFIXES = [
    "/shorts",
    "/feed/explore",
    "/feed/trending",
    "/gaming",
    "/news",
    "/podcasts",
    "/fashion",
    "/learning",
    "/live"
  ];
  const YOUTUBE_ALLOWED_PREFIXES = [
    YOUTUBE_SUBSCRIPTIONS_PATH,
    "/watch",
    "/results",
    "/playlist",
    "/channel",
    "/@",
    "/c/",
    "/user/",
    "/feed/history",
    "/feed/library",
    "/feed/you",
    "/feed/playlists",
    "/feed/channels",
    "/feed/notifications",
    "/account"
  ];

  function normalizePath(pathname) {
    if (!pathname) {
      return "/";
    }

    if (pathname.length > 1 && pathname.endsWith("/")) {
      return pathname.replace(/\/+$/, "");
    }

    return pathname;
  }

  function pathMatchesPrefix(path, prefix) {
    if (prefix.endsWith("/")) {
      return path.startsWith(prefix);
    }

    return path === prefix || path.startsWith(prefix + "/");
  }

  function toUrl(input, fallbackOrigin) {
    try {
      return new URL(input, fallbackOrigin);
    } catch (error) {
      return null;
    }
  }

  function classifyYoutubeUrl(input) {
    const url = toUrl(input, "https://" + YOUTUBE_DESKTOP_HOST);

    if (!url || !YOUTUBE_HOSTS.has(url.hostname)) {
      return { pageType: "other", path: "", redirectTarget: null };
    }

    const path = normalizePath(url.pathname);
    const subscriptionsUrl = url.origin + YOUTUBE_SUBSCRIPTIONS_PATH;

    if (YOUTUBE_HOME_PATHS.has(path)) {
      return {
        pageType: "home",
        path: path,
        redirectTarget: subscriptionsUrl
      };
    }

    if (path === YOUTUBE_SUBSCRIPTIONS_PATH) {
      return { pageType: "subscriptions", path: path, redirectTarget: null };
    }

    if (path === "/watch") {
      return { pageType: "watch", path: path, redirectTarget: null };
    }

    if (path === "/results") {
      return { pageType: "search", path: path, redirectTarget: null };
    }

    if (YOUTUBE_DISCOVERY_PREFIXES.some(function matches(prefix) {
      return pathMatchesPrefix(path, prefix);
    })) {
      return {
        pageType: "discovery",
        path: path,
        redirectTarget: subscriptionsUrl
      };
    }

    if (YOUTUBE_ALLOWED_PREFIXES.some(function matches(prefix) {
      return pathMatchesPrefix(path, prefix);
    })) {
      return { pageType: "intentional", path: path, redirectTarget: null };
    }

    return { pageType: "other", path: path, redirectTarget: null };
  }

  global.YTFocusConfig = {
    SITES: {
      youtube: {
        kicker: "YT Focus",
        settingKey: "youtubeEnabled",
        classifyUrl: classifyYoutubeUrl
      }
    }
  };
})(self);
