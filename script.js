const SEARCH_ENGINES = {
  google: {
    label: "Google",
    home: "https://www.google.com/",
    placeholder: "搜索技术文档、英文资料、全球信息……",
    url: (query) => `https://www.google.com/search?q=${encodeURIComponent(query)}`,
  },
  baidu: {
    label: "百度",
    home: "https://www.baidu.com/",
    placeholder: "搜索中文资讯、教程、论坛内容……",
    url: (query) => `https://www.baidu.com/s?wd=${encodeURIComponent(query)}`,
  },
  bing: {
    label: "Bing",
    home: "https://www.bing.com/",
    placeholder: "搜索网页、图片和较干净的结果页……",
    url: (query) => `https://www.bing.com/search?q=${encodeURIComponent(query)}`,
  },
};

const LINK_GROUPS = [
  {
    key: "ai",
    title: "AI 助手",
    links: [
      { name: "ChatGPT", meta: "chatgpt.com", href: "https://chatgpt.com/", logo: "https://images.ctfassets.net/j22is2dtoxu1/intercom-img-d177d076c9a5453052925143/49d5d812b0a6fcc20a14faa8c629d9fb/icon-ios-1024_401x.png" },
      { name: "priceai.cc", meta: "priceai.cc", href: "https://priceai.cc/", logo: "https://priceai.cc/favicon.ico" },
      { name: "ApiRanking", meta: "apiranking.com", href: "https://apiranking.com/" },
      { name: "ChatGLM", meta: "chatglm.cn", href: "https://chatglm.cn/", logo: "https://chatglm.cn/favicon.ico" },
      { name: "NC API", meta: "ncncapi.top", href: "https://ncncapi.top/", logo: "https://ncncapi.top/favicon.ico" },
      { name: "BMCCI", meta: "cca.maya.today", href: "https://cca.maya.today/", logo: "https://cca.maya.today/favicon.ico" },
      { name: "cctq", meta: "cctq.ai", href: "https://www.cctq.ai/", logo: "https://www.cctq.ai/favicon.ico" },
      { name: "皓悦API", meta: "1pkapi", href: "https://1pkapi.com/", logo: "https://1pkapi.com/favicon.ico" },
    ],
  },
  {
    key: "github",
    title: "GitHub",
    links: [
      {
        name: "个人主页",
        meta: "github.com/Tangrenbin",
        href: "https://github.com/Tangrenbin?tab=repositories",
        logo: "https://github.com/favicon.ico",
      },
      {
        name: "个人收藏开源项目",
        meta: "blog.990124.xyz",
        href: "https://blog.990124.xyz/post/jiang-lai-ye-xu-neng-yong-dao-de-kai-yuan-ku.html",
      },
    ],
  },
  {
    key: "personal-site",
    title: "个人网站",
    links: [
      { name: "网站导航", meta: "my-links.990124.xyz", href: "https://my-links.990124.xyz/" },
      { name: "博客", meta: "blog.990124.xyz", href: "https://blog.990124.xyz/" },
      { name: "HPLC技术交流社区", meta: "hplc-club.990124.xyz", href: "https://hplc-club.990124.xyz/" },
      { name: "定投收益计算器", meta: "dca.990124.xyz", href: "https://dca.990124.xyz/" },
    ],
  },
  {
    key: "news",
    title: "中国新闻",
    links: [
      { name: "新华网", meta: "news.cn", href: "https://www.news.cn/" },
      { name: "人民网", meta: "people.com.cn", href: "https://www.people.com.cn/" },
      { name: "央视网新闻", meta: "news.cctv.com", href: "https://news.cctv.com/" },
      { name: "中国新闻网", meta: "chinanews.com.cn", href: "https://www.chinanews.com.cn/" },
      { name: "澎湃新闻", meta: "thepaper.cn", href: "https://www.thepaper.cn/" },
      { name: "财新网", meta: "caixin.com", href: "https://www.caixin.com/" },
      { name: "第一财经", meta: "yicai.com", href: "https://www.yicai.com/" },
      { name: "界面新闻", meta: "jiemian.com", href: "https://www.jiemian.com/" },
    ],
  },
  {
    key: "us-news",
    title: "美国新闻",
    links: [
      { name: "Reuters", meta: "reuters.com", href: "https://www.reuters.com/" },
      { name: "Bloomberg", meta: "bloomberg.com", href: "https://www.bloomberg.com/" },
      { name: "AP News", meta: "apnews.com", href: "https://apnews.com/" },
      { name: "The New York Times", meta: "nytimes.com", href: "https://www.nytimes.com/" },
      { name: "The Wall Street Journal", meta: "wsj.com", href: "https://www.wsj.com/" },
      { name: "The Washington Post", meta: "washingtonpost.com", href: "https://www.washingtonpost.com/" },
      { name: "CNN", meta: "cnn.com", href: "https://www.cnn.com/" },
      { name: "Fox News", meta: "foxnews.com", href: "https://www.foxnews.com/" },
    ],
  },
  {
    key: "proxy",
    title: "代理机场",
    links: [
      { name: "Webshare", meta: "dashboard.webshare.io", href: "https://dashboard.webshare.io/" },
      { name: "69云", meta: "69yun69.com", href: "https://69yun69.com/" },
    ],
  },
  {
    key: "sms-platform",
    title: "接码平台",
    links: [
      { name: "Hero SMS", meta: "hero-sms.com", href: "https://hero-sms.com/cn" },
    ],
  },
  {
    key: "domain",
    title: "域名管理",
    links: [
      { name: "Spaceship", meta: "spaceship.com", href: "https://www.spaceship.com/" },
      { name: "Cloudflare", meta: "dash.cloudflare.com", href: "https://dash.cloudflare.com/" },
    ],
  },
  {
    key: "hosting",
    title: "网站托管",
    links: [
      { name: "Vercel", meta: "vercel.com", href: "https://vercel.com/" },
    ],
  },
  {
    key: "emby",
    title: "Emby 服务器",
    links: [
      { name: "aytplus", meta: "em.aytplus.top", href: "https://em.aytplus.top/" },
      { name: "handoumedia", meta: "faka.handoumedia.top", href: "https://faka.handoumedia.top/" },
    ],
  },
];

const GROUP_ICONS = {
  ai: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3Z"/><path d="M5 3v4M3 5h4"/></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>`,
  "personal-site": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  news: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8M15 18h-5M10 6h8v4h-8V6Z"/></svg>`,
  "us-news": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
  proxy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
  "sms-platform": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/></svg>`,
  domain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/></svg>`,
  hosting: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
  emby: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="m10 8 5 3-5 3V8Z"/><path d="M8 21h8M12 17v4"/></svg>`,
  default: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
};

const THEME_STORAGE_KEY = "mylinks-theme";
const MARKET_REFRESH_MS = 60_000;
const MARKET_REQUEST_TIMEOUT_MS = 6_000;
const MANUAL_REFRESH_MIN_DURATION_MS = 620;
const EASTMONEY_HEADERS = {
  Accept: "application/json,text/plain,*/*",
};
const EASTMONEY_QUOTE_HOSTS = [
  "https://push2.eastmoney.com",
  "https://push2delay.eastmoney.com",
];
const MARKET_YTD_BASELINES = {
  gold: {
    2026: 4331.505,
  },
  au9999: {
    2026: 993.57,
  },
};
const MARKET_CARD_CONFIG = [
  {
    key: "nas100",
    label: "NAS100",
    description: "纳斯达克 100 指数",
    unit: "指数点",
    badge: "100",
    variant: "nas100",
    source: "tencent-us",
    quoteSymbol: "usNDX",
    historySymbol: "usNDX",
    decimals: 2,
  },
  {
    key: "spx500",
    label: "SPX500",
    description: "标普 500 指数",
    unit: "指数点",
    badge: "500",
    variant: "spx500",
    source: "tencent-us",
    quoteSymbol: "usINX",
    historySymbol: "usINX",
    decimals: 2,
  },
  {
    key: "gold",
    label: "GOLD",
    description: "现货黄金",
    unit: "美元/盎司",
    badge: "Au",
    variant: "gold",
    source: "tencent-spot",
    quoteSymbol: "hf_XAU",
    decimals: 2,
  },
  {
    key: "au9999",
    label: "AU9999",
    description: "上海黄金交易所",
    unit: "人民币/克",
    badge: "克",
    variant: "au9999",
    source: "eastmoney-au",
    secid: "118.AU9999",
    decimals: 2,
  },
];

let activeEngine = "google";
let marketRefreshTimer = 0;
let marketRefreshInFlight = false;
let hudClockTimer = 0;

function sleep(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function getLinkHostname(href) {
  try {
    return new URL(href).hostname;
  } catch (error) {
    return "";
  }
}

function getLinkLogoPrimarySrc(href) {
  const hostname = getLinkHostname(href);
  if (!hostname) return "";
  return `https://${hostname}/favicon.ico`;
}

function getLinkLogoFallbackSrc(href) {
  const hostname = getLinkHostname(href);
  if (!hostname) return "";
  return `https://icons.duckduckgo.com/ip3/${hostname}.ico`;
}

function getLinkLogoFallbackText(name) {
  const cleaned = String(name || "").trim().replace(/^the\s+/i, "");
  const asciiWords = cleaned.match(/[A-Za-z0-9]+/g);
  if (asciiWords && asciiWords.length >= 2) {
    return (asciiWords[0][0] + asciiWords[1][0]).toUpperCase();
  }
  if (asciiWords && asciiWords.length === 1) {
    return asciiWords[0].slice(0, 2).toUpperCase();
  }

  const compact = Array.from(cleaned.replace(/\s+/g, ""));
  return compact.slice(0, 2).join("").toUpperCase() || "GO";
}

function bindLinkLogoFallbacks() {
  document.querySelectorAll(".link-logo").forEach((logo) => {
    const image = logo.querySelector(".link-logo-image");
    if (!image) return;

    image.addEventListener("load", () => {
      logo.classList.add("is-loaded");
    });

    image.addEventListener("error", () => {
      const fallbackSrc = image.dataset.fallbackSrc;

      if (fallbackSrc && image.src !== fallbackSrc) {
        image.dataset.fallbackSrc = "";
        image.src = fallbackSrc;
        return;
      }

      logo.classList.remove("is-loaded");
      image.removeAttribute("src");
    });

    if (image.complete && image.naturalWidth > 0) {
      logo.classList.add("is-loaded");
    }
  });
}

function bindEngineIconFallbacks() {
  document.querySelectorAll(".engine-icon").forEach((icon) => {
    const image = icon.querySelector(".engine-icon-image");
    if (!image) return;

    image.addEventListener("load", () => {
      icon.classList.add("is-loaded");
    });

    image.addEventListener("error", () => {
      icon.classList.remove("is-loaded");
      image.removeAttribute("src");
    });

    if (image.complete && image.naturalWidth > 0) {
      icon.classList.add("is-loaded");
    }
  });
}

function computeBentoLayouts(groups) {
  const layouts = new Array(groups.length);
  const singleIndices = [];

  for (let i = 0; i < groups.length; i += 1) {
    if (layouts[i]) continue;
    const count = groups[i].links.length;
    const nextCount = i + 1 < groups.length ? groups[i + 1].links.length : -1;

    if (count >= 5) {
      layouts[i] = { spanClass: "bento-span-12", colsClass: "cols-4" };
    } else if (count === 4) {
      if (!layouts[i + 1] && nextCount === 2) {
        layouts[i] = { spanClass: "bento-span-8", colsClass: "cols-2" };
        layouts[i + 1] = { spanClass: "bento-span-4", colsClass: "cols-1" };
      } else if (!layouts[i + 1] && nextCount === 4) {
        layouts[i] = { spanClass: "bento-span-6", colsClass: "cols-2" };
        layouts[i + 1] = { spanClass: "bento-span-6", colsClass: "cols-2" };
      } else {
        layouts[i] = { spanClass: "bento-span-12", colsClass: "cols-4" };
      }
    } else if (count === 3) {
      layouts[i] = { spanClass: "bento-span-9", colsClass: "cols-3" };
    } else if (count === 2) {
      layouts[i] = { spanClass: "bento-span-6", colsClass: "cols-2" };
    } else {
      layouts[i] = { spanClass: "bento-span-3", colsClass: "cols-1" };
      singleIndices.push(i);
    }
  }

  const hasSpan9 = layouts.some((item) => item?.spanClass === "bento-span-9");
  if (!hasSpan9 && singleIndices.length % 2 === 1) {
    const lastSingle = singleIndices[singleIndices.length - 1];
    layouts[lastSingle] = { spanClass: "bento-span-6", colsClass: "cols-1" };
  }

  return layouts;
}

function renderLinkItem(link) {
  const logoSrc = link.logo || getLinkLogoPrimarySrc(link.href);
  const fallbackLogo = getLinkLogoFallbackSrc(link.href);
  const fallbackText = getLinkLogoFallbackText(link.name);

  return `
    <a class="link-item" href="${escapeHtml(link.href)}" target="_blank" rel="noopener noreferrer">
      <span class="link-logo" aria-hidden="true">
        <img
          class="link-logo-image"
          src="${escapeHtml(logoSrc)}"
          data-fallback-src="${escapeHtml(fallbackLogo)}"
          alt=""
          loading="lazy"
          referrerpolicy="no-referrer"
        />
        <span class="link-logo-fallback">${escapeHtml(fallbackText)}</span>
      </span>
      <div class="link-copy">
        <span class="link-title">${escapeHtml(link.name)}</span>
        <span class="link-meta">${escapeHtml(link.meta)}</span>
      </div>
      <span class="link-arrow" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M7 17 17 7M9 7h8v8" />
        </svg>
      </span>
    </a>
  `;
}

function renderGroupHeader(group) {
  const iconSvg = GROUP_ICONS[group.key] || GROUP_ICONS.default;

  return `
    <header class="group-card-header">
      <div class="group-title-wrap">
        <span class="group-icon" aria-hidden="true">${iconSvg}</span>
        <h3>${escapeHtml(group.title)}</h3>
      </div>
      <span class="group-count">${group.links.length} NODES</span>
    </header>
  `;
}

function renderGroupCard(group, layout) {
  return `
    <article class="group-card ${escapeHtml(group.key)} ${layout.spanClass}">
      ${renderGroupHeader(group)}
      <div class="group-list ${layout.colsClass}">
        ${group.links.map((link) => renderLinkItem(link)).join("")}
      </div>
    </article>
  `;
}

function renderLinks() {
  const root = document.querySelector("#links-root");
  const summary = document.querySelector("#links-summary");
  if (!root) return;

  const layouts = computeBentoLayouts(LINK_GROUPS);
  root.innerHTML = LINK_GROUPS.map((group, index) => renderGroupCard(group, layouts[index])).join("");

  if (summary) {
    const totalLinks = LINK_GROUPS.reduce((acc, group) => acc + group.links.length, 0);
    summary.textContent = `${LINK_GROUPS.length} 个分类 · ${totalLinks} 个精选节点`;
  }

  bindLinkLogoFallbacks();
}

function setActiveEngine(engine) {
  if (!SEARCH_ENGINES[engine]) return;
  activeEngine = engine;

  const panel = document.querySelector(".search-panel");
  const input = document.querySelector("#search-input");
  const hint = document.querySelector("#search-hint");
  const submitLabel = document.querySelector("#search-submit span");
  const buttons = document.querySelectorAll(".engine-card");

  if (panel) panel.dataset.activeEngine = engine;

  buttons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.engine === engine);
  });

  if (input) input.placeholder = SEARCH_ENGINES[engine].placeholder;
  if (hint) hint.textContent = `当前默认引擎：${SEARCH_ENGINES[engine].label} · 点击卡片切换，按 / 快速聚焦，回车立即检索`;
  if (submitLabel) submitLabel.textContent = `用 ${SEARCH_ENGINES[engine].label} 搜索`;
}

function openSearch(engine) {
  const input = document.querySelector("#search-input");
  const currentEngine = SEARCH_ENGINES[engine];
  if (!input || !currentEngine) return;

  const query = input.value.trim();
  const targetUrl = query ? currentEngine.url(query) : currentEngine.home;
  window.open(targetUrl, "_blank", "noopener,noreferrer");
}

function bindSearch() {
  const form = document.querySelector("#search-form");
  const input = document.querySelector("#search-input");
  const clearButton = document.querySelector("#search-clear");
  const buttons = document.querySelectorAll(".engine-card");

  bindEngineIconFallbacks();
  setActiveEngine(activeEngine);

  const syncClearVisibility = () => {
    if (!clearButton || !input) return;
    clearButton.hidden = input.value.length === 0;
  };

  input?.addEventListener("input", syncClearVisibility);

  clearButton?.addEventListener("click", () => {
    if (!input) return;
    input.value = "";
    syncClearVisibility();
    input.focus();
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    openSearch(activeEngine);
  });

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      setActiveEngine(button.dataset.engine);
      input?.focus();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const tag = document.activeElement?.tagName;
      if (tag !== "INPUT" && tag !== "TEXTAREA" && !document.activeElement?.isContentEditable) {
        event.preventDefault();
        input?.focus();
        input?.select();
      }
    } else if (event.key === "Escape" && input && document.activeElement === input) {
      if (input.value) {
        input.value = "";
        syncClearVisibility();
      } else {
        input.blur();
      }
    }
  });
}

function getGreetingByHour(hour) {
  if (hour < 6) return "凌晨好 · 深空静谧巡航";
  if (hour < 9) return "早安 · 新的一天已点亮";
  if (hour < 12) return "上午好 · 保持高效专注";
  if (hour < 14) return "中午好 · 补充能量片刻";
  if (hour < 18) return "下午好 · 灵感全速运转";
  if (hour < 22) return "晚上好 · 漫游数字星海";
  return "夜深了 · 愿思绪自在轻盈";
}

function updateHudClock() {
  const now = new Date();
  const clockEl = document.querySelector("#hud-clock");
  const dateEl = document.querySelector("#hud-date");
  const greetingEl = document.querySelector("#greeting-text");

  if (clockEl) {
    clockEl.textContent = new Intl.DateTimeFormat("zh-CN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    }).format(now);
  }

  if (dateEl) {
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const weekday = new Intl.DateTimeFormat("zh-CN", { weekday: "short" }).format(now);
    dateEl.textContent = `${month}月${day}日 ${weekday}`;
  }

  if (greetingEl) {
    greetingEl.textContent = getGreetingByHour(now.getHours());
  }
}

function initHudClock() {
  updateHudClock();
  if (hudClockTimer) window.clearInterval(hudClockTimer);
  hudClockTimer = window.setInterval(updateHudClock, 1000);
}

function readSavedTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : null;
  } catch (error) {
    return null;
  }
}

function saveThemePreference(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    // 忽略隐私模式或存储受限异常
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const themeToggle = document.querySelector("#theme-toggle");
  const themeText = themeToggle?.querySelector(".theme-text");

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(theme === "light"));
  }
  if (themeText) {
    themeText.textContent = theme === "light" ? "全息浅色" : "霓虹暗夜";
  }
}

function initTheme() {
  const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;
  const saved = readSavedTheme();

  if (saved) {
    applyTheme(saved);
  } else {
    applyTheme(document.documentElement.dataset.theme || "dark");
  }

  const handleSystemChange = () => {
    if (readSavedTheme()) return;
    const next = media?.matches ? "light" : "dark";
    applyTheme(next);
  };

  if (media?.addEventListener) {
    media.addEventListener("change", handleSystemChange);
  } else if (media?.addListener) {
    media.addListener(handleSystemChange);
  }

  const themeToggle = document.querySelector("#theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      saveThemePreference(next);
    });
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}

function getCurrentYear() {
  return new Date().getFullYear();
}

function formatNumber(value, decimals = 2) {
  if (!Number.isFinite(value)) return "--";

  return new Intl.NumberFormat("zh-CN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

function formatSignedNumber(value, decimals = 2) {
  if (!Number.isFinite(value)) return "--";
  const sign = value > 0 ? "+" : value < 0 ? "-" : "";
  return `${sign}${formatNumber(Math.abs(value), decimals)}`;
}

function formatSignedPercent(value, decimals = 2) {
  if (!Number.isFinite(value)) return "--";
  return `${formatSignedNumber(value, decimals)}%`;
}

function getTrendClass(value) {
  if (!Number.isFinite(value) || value === 0) return "is-flat";
  return value > 0 ? "is-up" : "is-down";
}

function formatChangeLine(changePercent, changeValue, decimals = 2) {
  const percentText = formatSignedPercent(changePercent, 2);
  const valueText = formatSignedNumber(changeValue, decimals);
  const arrow = Number.isFinite(changeValue) && changeValue !== 0
    ? (changeValue > 0 ? "▲ " : "▼ ")
    : "";

  if (percentText === "--" && valueText === "--") return "暂无数据";
  if (percentText === "--") return `${arrow}${valueText}`;
  if (valueText === "--") return `${arrow}${percentText}`;
  return `${arrow}${percentText} (${valueText})`;
}

function formatShortTimestamp(rawValue) {
  if (!rawValue) return "等待更新";
  if (rawValue.startsWith("本地 ")) return rawValue;
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(rawValue)) {
    return rawValue.slice(5, 16);
  }
  return rawValue;
}

function formatQuoteTimestamp(value) {
  const timestamp = Number(value);
  const date = new Date(timestamp * 1000);
  if (!Number.isFinite(timestamp) || timestamp <= 0 || Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

function computePercentChange(current, baseline) {
  if (!Number.isFinite(current) || !Number.isFinite(baseline) || baseline === 0) return null;
  return ((current - baseline) / baseline) * 100;
}

function getMarketYtdBaseline(key, year) {
  return MARKET_YTD_BASELINES[key]?.[year] ?? null;
}

function createMarketCardMarkup(config) {
  const currentYear = getCurrentYear();

  return `
    <article class="market-card variant-${escapeHtml(config.variant)} is-loading" data-market-card="${escapeHtml(config.key)}">
      <div class="market-scanline" aria-hidden="true"></div>
      <div class="market-card-head">
        <div class="market-copy">
          <span class="market-badge ${escapeHtml(config.variant)}">${escapeHtml(config.badge)}</span>
          <div class="market-copy-text">
            <h3 class="market-name">${escapeHtml(config.label)}</h3>
            <p class="market-desc">${escapeHtml(config.description)}</p>
          </div>
        </div>
        <span class="market-unit">${escapeHtml(config.unit)}</span>
      </div>

      <div class="market-price-row">
        <div class="market-price is-flat">--</div>
        <div class="market-change is-flat">加载中</div>
      </div>

      <div class="market-foot">
        <span class="market-ytd is-flat">${currentYear}年：--</span>
        <span class="market-updated">等待更新</span>
      </div>
    </article>
  `;
}

function mountMarketWidget() {
  const host = document.querySelector("#market-widget");
  const refreshBtn = document.querySelector("#market-refresh-btn");
  if (!host) return;

  host.innerHTML = MARKET_CARD_CONFIG.map((config) => createMarketCardMarkup(config)).join("");

  refreshBtn?.addEventListener("click", () => {
    refreshMarketWidget({ manual: true });
  });

  if (marketRefreshTimer) {
    window.clearInterval(marketRefreshTimer);
  }

  refreshMarketWidget({ manual: false });
  marketRefreshTimer = window.setInterval(() => {
    refreshMarketWidget({ manual: false });
  }, MARKET_REFRESH_MS);
}

async function refreshMarketWidget({ manual = false } = {}) {
  if (marketRefreshInFlight) return;

  marketRefreshInFlight = true;

  const refreshBtn = document.querySelector("#market-refresh-btn");
  const refreshLabel = refreshBtn?.querySelector(".refresh-label");
  const syncStatus = document.querySelector("#market-sync-status");
  const cards = document.querySelectorAll(".market-card");

  if (refreshBtn) {
    refreshBtn.classList.add("is-spinning");
    refreshBtn.disabled = true;
  }
  if (refreshLabel) {
    refreshLabel.textContent = "同步中...";
  }
  if (syncStatus && manual) {
    syncStatus.textContent = "正在拉取最新行情...";
    syncStatus.classList.remove("is-synced");
  }
  cards.forEach((card) => card.classList.add("is-refreshing"));

  try {
    await Promise.all([
      Promise.allSettled(MARKET_CARD_CONFIG.map((config) => updateMarketCard(config))),
      manual ? sleep(MANUAL_REFRESH_MIN_DURATION_MS) : Promise.resolve(),
    ]);

    if (syncStatus) {
      const timeStr = new Intl.DateTimeFormat("zh-CN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23",
      }).format(new Date());
      syncStatus.textContent = `已同步 ${timeStr}`;
      syncStatus.classList.remove("is-synced");
      void syncStatus.offsetWidth;
      syncStatus.classList.add("is-synced");
    }
  } finally {
    cards.forEach((card) => card.classList.remove("is-refreshing"));
    if (refreshBtn) {
      refreshBtn.classList.remove("is-spinning");
      refreshBtn.disabled = false;
    }
    if (refreshLabel) {
      refreshLabel.textContent = "刷新行情";
    }
    marketRefreshInFlight = false;
  }
}

async function updateMarketCard(config) {
  const card = document.querySelector(`[data-market-card="${config.key}"]`);
  if (!card) return;

  try {
    const snapshot = await loadMarketSnapshot(config);
    applyMarketSnapshot(card, config, snapshot);
  } catch (error) {
    console.warn(`Unable to load ${config.label} market data`, error);
    applyMarketError(card);
  } finally {
    card.classList.remove("is-loading");
  }
}

function applyMarketSnapshot(card, config, snapshot) {
  const currentYear = getCurrentYear();
  const priceElement = card.querySelector(".market-price");
  const changeElement = card.querySelector(".market-change");
  const ytdElement = card.querySelector(".market-ytd");
  const updatedElement = card.querySelector(".market-updated");
  const trendClass = getTrendClass(snapshot.changeValue);

  if (priceElement) {
    priceElement.textContent = formatNumber(snapshot.price, config.decimals);
    priceElement.className = `market-price ${trendClass}`;
  }

  if (changeElement) {
    changeElement.textContent = formatChangeLine(snapshot.changePercent, snapshot.changeValue, config.decimals);
    changeElement.className = `market-change ${trendClass}`;
  }

  if (ytdElement) {
    const ytdText = Number.isFinite(snapshot.ytdPercent)
      ? `${currentYear}年：${formatSignedPercent(snapshot.ytdPercent, 2)}`
      : `${currentYear}年：--`;
    ytdElement.textContent = ytdText;
    ytdElement.className = `market-ytd ${getTrendClass(snapshot.ytdPercent)}`;
  }

  if (updatedElement) {
    updatedElement.textContent = formatShortTimestamp(snapshot.updatedAt);
  }

  card.dataset.trend = trendClass;
  card.classList.remove("is-error");
}

function applyMarketError(card) {
  const currentYear = getCurrentYear();
  const priceElement = card.querySelector(".market-price");
  const changeElement = card.querySelector(".market-change");
  const ytdElement = card.querySelector(".market-ytd");
  const updatedElement = card.querySelector(".market-updated");

  if (priceElement) {
    priceElement.textContent = "--";
    priceElement.className = "market-price is-flat";
  }

  if (changeElement) {
    changeElement.textContent = "加载失败";
    changeElement.className = "market-change is-down";
  }

  if (ytdElement) {
    ytdElement.textContent = `${currentYear}年：--`;
    ytdElement.className = "market-ytd is-flat";
  }

  if (updatedElement) {
    updatedElement.textContent = "稍后重试";
  }

  card.dataset.trend = "is-flat";
  card.classList.add("is-error");
}

async function loadMarketSnapshot(config) {
  switch (config.source) {
    case "tencent-us":
      return loadTencentUsSnapshot(config);
    case "tencent-spot":
      return loadTencentSpotSnapshot(config);
    case "eastmoney-au":
      return loadAu9999Snapshot(config);
    default:
      throw new Error(`Unsupported market source: ${config.source}`);
  }
}

async function fetchText(url, init = {}) {
  const response = await fetch(url, {
    cache: "no-store",
    ...init,
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.text();
}

async function fetchJson(url, init = {}) {
  const text = await fetchText(url, init);
  return JSON.parse(text);
}

function extractQuotedPayload(text) {
  const start = text.indexOf('"');
  const end = text.lastIndexOf('";');

  if (start === -1 || end === -1 || end <= start) {
    throw new Error("Unexpected quote payload");
  }

  return text.slice(start + 1, end);
}

function parseTencentUsQuote(text) {
  const parts = extractQuotedPayload(text).split("~");
  const price = Number(parts[3]);
  const previousClose = Number(parts[4]);
  const changeValue = Number(parts[31]);
  const changePercent = Number(parts[32]);

  return {
    price,
    changeValue: Number.isFinite(changeValue) ? changeValue : price - previousClose,
    changePercent: Number.isFinite(changePercent)
      ? changePercent
      : computePercentChange(price, previousClose),
    ytdPercent: Number(parts[54]),
    updatedAt: parts[30] || "",
  };
}

function parseTencentSpotQuote(text) {
  const parts = extractQuotedPayload(text).split(",");
  const price = Number(parts[0]);
  const previousClose = Number(parts[7]);

  return {
    price,
    changeValue: price - previousClose,
    changePercent: Number(parts[1]),
    updatedAt: [parts[12], parts[6]].filter(Boolean).join(" "),
  };
}

function getTencentUsYearBaseline(historyJson, symbol, year) {
  const rows = historyJson?.data?.[symbol]?.day;
  if (!Array.isArray(rows) || rows.length === 0) return NaN;

  const yearStart = `${year}-01-01`;
  let previousClose = NaN;

  rows.forEach((row) => {
    if (row[0] < yearStart) {
      previousClose = Number(row[2]);
    }
  });

  if (Number.isFinite(previousClose)) return previousClose;

  const firstCurrentYearRow = rows.find((row) => row[0] >= yearStart);
  if (!firstCurrentYearRow) return NaN;

  return Number(firstCurrentYearRow[1]) || Number(firstCurrentYearRow[2]);
}

async function loadTencentUsSnapshot(config) {
  const year = getCurrentYear();
  const quoteUrl = `https://qt.gtimg.cn/q=${encodeURIComponent(config.quoteSymbol)}`;
  const historyUrl = `https://web.ifzq.gtimg.cn/appstock/app/usfqkline/get?param=${encodeURIComponent(config.historySymbol)},day,,,400,qfq`;

  const [quoteText, historyJson] = await Promise.all([
    fetchText(quoteUrl),
    fetchJson(historyUrl),
  ]);

  const quote = parseTencentUsQuote(quoteText);
  const baseline = getTencentUsYearBaseline(historyJson, config.historySymbol, year);
  const ytdPercent = Number.isFinite(baseline)
    ? computePercentChange(quote.price, baseline)
    : quote.ytdPercent;

  return {
    ...quote,
    ytdPercent,
  };
}

async function loadTencentSpotSnapshot(config) {
  const year = getCurrentYear();
  const quoteUrl = `https://qt.gtimg.cn/q=${encodeURIComponent(config.quoteSymbol)}`;
  const quoteText = await fetchText(quoteUrl);
  const quote = parseTencentSpotQuote(quoteText);
  const baseline = getMarketYtdBaseline(config.key, year);

  return {
    ...quote,
    ytdPercent: computePercentChange(quote.price, baseline),
  };
}

function normalizeEastmoneyPrice(value) {
  if (value == null || String(value).trim() === "") return NaN;
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return NaN;
  return Math.abs(numeric) >= 10000 ? numeric / 100 : numeric;
}

function scaleEastmoneyQuoteValue(value) {
  if (value == null || String(value).trim() === "") return NaN;
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return NaN;
  return numeric / 100;
}

function parseEastmoneyQuote(payload) {
  const data = payload?.data;
  if (!data) throw new Error("Missing Eastmoney payload");

  const price = scaleEastmoneyQuoteValue(data.f43);
  const previousClose = scaleEastmoneyQuoteValue(data.f60);
  const delta = scaleEastmoneyQuoteValue(data.f169);

  if (!Number.isFinite(price) || price <= 0) {
    throw new Error("Invalid Eastmoney AU9999 price");
  }

  return {
    price,
    changeValue: Number.isFinite(delta) ? delta : price - previousClose,
    changePercent: scaleEastmoneyQuoteValue(data.f170),
    updatedAt: formatQuoteTimestamp(data.f86),
  };
}

function parseEastmoneyFuturesQuote(payload) {
  const data = payload?.qt;
  // 专用贵金属接口的价格已经是人民币/克，不需要再除以 100。
  const price = data?.p == null ? NaN : Number(data.p);
  if (data?.dm !== "AU9999" || !Number.isFinite(price) || price <= 0) {
    throw new Error("Invalid Eastmoney futures AU9999 payload");
  }

  const previousClose = Number(data.qrspj);
  const hasPreviousClose = Number.isFinite(previousClose) && previousClose > 0;

  return {
    price,
    changeValue: hasPreviousClose ? price - previousClose : null,
    changePercent: hasPreviousClose ? computePercentChange(price, previousClose) : null,
    updatedAt: formatQuoteTimestamp(data.utime),
  };
}

async function fetchAu9999Json(url) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), MARKET_REQUEST_TIMEOUT_MS);

  try {
    return await fetchJson(url, { headers: EASTMONEY_HEADERS, signal: controller.signal });
  } finally {
    window.clearTimeout(timeout);
  }
}

function getEastmoneyYearBaseline(payload) {
  const directBaseline = normalizeEastmoneyPrice(payload?.data?.preKPrice);
  if (Number.isFinite(directBaseline)) return directBaseline;

  const firstKline = payload?.data?.klines?.[0];
  if (!firstKline) return NaN;

  const [, openPrice, closePrice] = String(firstKline).split(",");
  return Number(openPrice) || Number(closePrice);
}

async function loadAu9999Snapshot(config) {
  const currentYear = getCurrentYear();
  const quotePath = `/api/qt/stock/get?secid=${encodeURIComponent(config.secid)}&fields=f57,f58,f43,f169,f170,f60,f86`;
  // 优先使用支持跨域的贵金属专用接口，通用行情接口仅作备用。
  const sources = [
    {
      url: `https://futsseapi.eastmoney.com/static/${encodeURIComponent(config.secid.replace(".", "_"))}_qt`,
      parse: parseEastmoneyFuturesQuote,
    },
    ...EASTMONEY_QUOTE_HOSTS.map((host) => ({
      url: `${host}${quotePath}`,
      parse: parseEastmoneyQuote,
    })),
  ];
  let quote;
  let lastError;

  for (const source of sources) {
    try {
      const payload = await fetchAu9999Json(source.url);
      quote = source.parse(payload);
      break;
    } catch (error) {
      lastError = error;
    }
  }

  if (!quote) {
    throw lastError || new Error("Eastmoney quote endpoints returned no data");
  }

  const configuredBaseline = getMarketYtdBaseline(config.key, currentYear);

  if (Number.isFinite(configuredBaseline)) {
    return {
      ...quote,
      ytdPercent: computePercentChange(quote.price, configuredBaseline),
    };
  }

  const historyUrl = `https://push2his.eastmoney.com/api/qt/stock/kline/get?secid=${encodeURIComponent(config.secid)}&fields1=f1,f2,f3,f4,f5,f6&fields2=f51,f52,f53,f54,f55,f56,f57,f58&klt=101&fqt=0&beg=${currentYear}0101&end=20500101`;
  let ytdPercent = null;

  try {
    const historyPayload = await fetchAu9999Json(historyUrl);
    const baseline = getEastmoneyYearBaseline(historyPayload);
    ytdPercent = computePercentChange(quote.price, baseline);
  } catch (error) {
    ytdPercent = null;
  }

  return {
    ...quote,
    ytdPercent,
  };
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initHudClock();
  renderLinks();
  bindSearch();
  mountMarketWidget();
});
