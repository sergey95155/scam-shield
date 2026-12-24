chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.clear();
});

const SECOND_LEVEL_ZONES = new Set([
  "com", "co", "org", "net", "gov", "edu", "ac", "mil", "int", "nom", "biz", "info"
]);

function extractRootDomain(hostname) {
  const clean = hostname.replace(/^www\./i, "").toLowerCase();
  const parts = clean.split(".");
  if (parts.length <= 2) return clean;
  const sld = parts[parts.length - 2];
  if (SECOND_LEVEL_ZONES.has(sld) && parts[parts.length - 1].length === 2) {
    return parts.slice(-3).join(".");
  }
  return parts.slice(-2).join(".");
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchRdapDate(url) {
  try {
    const response = await fetchWithTimeout(url, {
      headers: { "Accept": "application/rdap+json, application/json" }
    });
    if (!response.ok) return null;
    const data = await response.json();
    const regEvent = (data.events || []).find(
      (e) => e.eventAction === "registration"
    );
    return regEvent && regEvent.eventDate ? new Date(regEvent.eventDate) : null;
  } catch (e) {
    return null;
  }
}

async function fetchWhoisVuDate(domain) {
  try {
    const url = "https: / / api.whois.vu / ?q=" + domain;
    const response = await fetchWithTimeout(url.replace(/\s+/g, ""));
    if (!response.ok) return null;
    const data = await response.json();
    if (!data || !data.created) return null;

    if (typeof data.created === "number") {
      return new Date(data.created * 1000);
    }
    return new Date(data.created);
  } catch (e) {
    return null;
  }
}

function getDomainInfo(rawDomain) {
  const domain = extractRootDomain(rawDomain);
  return new Promise((resolve) => {
    chrome.storage.local.get([domain], async (cached) => {
      if (cached[domain] && Date.now() - cached[domain].checkedAt < 86400000) {
        resolve({ ...cached[domain], domain });
        return;
      }

      const isRu = domain.endsWith(".ru") || domain.endsWith(".xn--p1ai");
      let createdDate = null;

      if (!isRu) {
        const orgUrl = "https: / / rdap.org / domain / " + domain;
        createdDate = await fetchRdapDate(orgUrl.replace(/\s+/g, ""));
      }

      if (!createdDate) {
        createdDate = await fetchWhoisVuDate(domain);
      }

      if (!createdDate || isNaN(createdDate.getTime())) {
        const unknownResult = {
          unknown: true,
          domain: domain,
          checkedAt: Date.now()
        };
        chrome.storage.local.set({ [domain]: unknownResult });
        resolve(unknownResult);
        return;
      }

      const ageDays = Math.floor(
        (Date.now() - createdDate.getTime()) / (1000 * 60 * 60 * 24)
      );

      const result = {
        ageDays: ageDays,
        createdDate: createdDate.toLocaleDateString("ru-RU"),
        domain: domain,
        checkedAt: Date.now()
      };

      chrome.storage.local.set({ [domain]: result });
      resolve(result);
    });
  });
}

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "loading" && tab.url && tab.url.startsWith("http")) {
    try {
      const hostname = new URL(tab.url).hostname;
      getDomainInfo(hostname);
    } catch (e) {}
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "showTopBanner" && sender.tab && sender.tab.id) {
    chrome.tabs.sendMessage(sender.tab.id, request);
    return;
  }

  if (request.action === "checkDomainAge") {
    getDomainInfo(request.domain).then((info) => sendResponse(info));
    return true;
  }
});
