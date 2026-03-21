importScripts("shared-config.js");

const site = self.YTFocusConfig.SITES.youtube;

const NAVIGATION_FILTER = {
  url: [
    { hostEquals: "www.youtube.com", schemes: ["https"] },
    { hostEquals: "m.youtube.com", schemes: ["https"] }
  ]
};

function maybeRedirect(details) {
  if (details.frameId !== 0 || details.tabId < 0) {
    return;
  }

  const route = site.classifyUrl(details.url);

  if (!route.redirectTarget || details.url === route.redirectTarget) {
    return;
  }

  chrome.tabs.update(details.tabId, { url: route.redirectTarget });
}

chrome.webNavigation.onCommitted.addListener(maybeRedirect, NAVIGATION_FILTER);
chrome.webNavigation.onHistoryStateUpdated.addListener(maybeRedirect, NAVIGATION_FILTER);
