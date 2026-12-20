// SlateTrade — theme toggle, Products dropdown, TideSift repository table,
// Slate Carry native gallery, and inquiry forms.

const THEME_KEY = "st_theme_v2";
const CONTACT_EMAIL = "hello@slatetrade.xyz";

const SDKS = [
  {
    name: "hypercurl",
    venue: "Hyperliquid",
    category: "perp",
    coverage: "98.0%",
    tags: "REST · WS · EIP-712 · CLI",
    desc: "Hyperliquid Core /info, /exchange, /explorer, and WebSocket feeds with monotonic nonces, L2 book state, and pure-Rust EIP-712 signing."
  },
  {
    name: "lightercurl",
    venue: "Lighter",
    category: "perp",
    coverage: "98.0%",
    tags: "REST · WS · Live Testnet CI",
    desc: "Zero-knowledge orderbook perpetual client with strict-serde wire models, WebSocket session replay, and continuous live testnet verification."
  },
  {
    name: "xtencurl",
    venue: "Extended",
    category: "perp",
    coverage: "96.0%",
    tags: "REST · WS v1/v2 · Starknet",
    desc: "Extended perpetual exchange workspace spanning REST, legacy WS v1, multiplexed JSON-RPC WS v2, and live testnet account coverage."
  },
  {
    name: "varcurl",
    venue: "Variational Omni",
    category: "perp",
    coverage: "99.95%",
    tags: "REST · RFQ · Ed25519",
    desc: "Variational Omni RFQ perpetuals client featuring Ed25519 request signing, clock-skew recovery, and rate-limit header reconciliation."
  },
  {
    name: "grvtcurl",
    venue: "GRVT",
    category: "perp",
    coverage: "99.80%",
    tags: "REST · WS Full/Lite · EIP-712",
    desc: "Hybrid CLOB + RFQ derivatives client with multi-host routing, cookie session tracking, Trade WS RPCs, and EIP-712 signing."
  },
  {
    name: "pacificacurl",
    venue: "Pacifica",
    category: "perp",
    coverage: "99.62%",
    tags: "REST · WS · Solana",
    desc: "Solana perpetuals protocol stack with canonical JSON signing, credit-budget rate-limit syncing, and heartbeat-guarded WebSockets."
  },
  {
    name: "nadocurl",
    venue: "Nado",
    category: "perp",
    coverage: "99.60%",
    tags: "REST · Gateway WS · EIP-712",
    desc: "Cross-margin spot & perpetual client spanning Gateway v1/v2, Archive, Trigger, Rewards, permessage-deflate streams, and EIP-712 signers."
  },
  {
    name: "edgecurl",
    venue: "edgeX",
    category: "perp",
    coverage: "99.44%",
    tags: "REST · Public/Private WS · StarkEx",
    desc: "Multi-host Perps & Spot protocol client with authenticated WebSocket upgrades, L2 orderbook maintenance, and redacted header logging."
  },
  {
    name: "ostiumcurl",
    venue: "Ostium",
    category: "perp",
    coverage: "99.42%",
    tags: "REST · Price WS · RWA Perps",
    desc: "RWA-first perpetuals SDK covering equities, FX, commodities, and crypto with host-pinned REST routing and live price cache streams."
  },
  {
    name: "astercurl",
    venue: "AsterDEX",
    category: "perp",
    coverage: "98.79%",
    tags: "Futures/Spot V3 · WS · Multi-Host",
    desc: "Multi-host Futures, Spot, and Chain API client with combined/raw/user WebSocket streams and listen-key keepalive state machines."
  },
  {
    name: "phoenixcurl",
    venue: "Phoenix",
    category: "spot",
    coverage: "98.99%",
    tags: "Spot CLOB · Solana RPC · WS Book",
    desc: "Solana on-chain Spot CLOB client with REST/RPC routing, JWT session lifecycle tracking, and sequence-gap auto-resubscribe streams."
  },
  {
    name: "tidecurl",
    venue: "Shared Core",
    category: "core",
    coverage: "98.29%",
    tags: "tidecurl-utils · tidecurl-transport · no_std",
    desc: "Shared Sans-I/O utilities (SIMD Base64, L2Book, sliding-window rate limits) plus unified sync/async HTTP & WS transport adapters."
  }
];

const GALLERY_CAPTIONS = {
  workspace: "Hardware notch Peek & By Asset scanner with 7D sparklines, strategy/size filters, ⌘K quick search, and instant desktop pinning.",
  research: "Full 760×560 Research panel with leg swap, $10k–$100k sizing, Spread/Basis/Price history, round-trip fee estimates, and venue depth share.",
  mine: "Tracked carry positions in Mine with single-leg margin buffer alerts surfaced first alongside 7D settled funding.",
  widgets: "Native macOS Desktop & Notification Center WidgetKit previews across Small, Medium, and Large sizes plus regional market color palettes.",
  calendar: "In-frame Log Position workflow with native Frosted Glass UTC calendar, 24-hour time editor, and customizable popup transparency.",
  intl: "Dynamic JSON localization across 13 locales—shown in Simplified Chinese (Light) and Arabic RTL with BiDi numeric isolation (Dark)."
};

const state = {
  theme: document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light",
  filter: "all",
  surface: "workspace"
};

function updateThemeUI() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", state.theme === "dark" ? "#0A0B0E" : "#FFFFFF");
  }
  const sun = document.querySelector("#theme-toggle .icon-sun");
  const moon = document.querySelector("#theme-toggle .icon-moon");
  const btn = document.getElementById("theme-toggle");
  if (sun && moon) {
    sun.style.display = state.theme === "dark" ? "block" : "none";
    moon.style.display = state.theme === "dark" ? "none" : "block";
  }
  if (btn) {
    btn.setAttribute(
      "aria-label",
      state.theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
  }
  updateCarryGallery();
}

function updateCarryGallery() {
  const stage = document.getElementById("carry-gallery");
  if (!stage) return;

  stage.querySelectorAll(".gallery-mat img").forEach((img) => {
    const match =
      img.getAttribute("data-surface") === state.surface &&
      img.getAttribute("data-variant") === state.theme;
    img.classList.toggle("active", match);
  });

  stage.querySelectorAll(".gallery-tab").forEach((tab) => {
    const active = tab.getAttribute("data-surface") === state.surface;
    tab.setAttribute("aria-selected", active ? "true" : "false");
  });

  const captionEl = document.getElementById("carry-caption");
  if (captionEl) {
    captionEl.textContent = GALLERY_CAPTIONS[state.surface] || "";
  }
}

function renderSdkTable() {
  const tbody = document.getElementById("sdk-table-body");
  if (!tbody) return;

  const items =
    state.filter === "all"
      ? SDKS
      : SDKS.filter((item) => item.category === state.filter);

  tbody.innerHTML = items
    .map((sdk) => {
      const crateUrl =
        sdk.name === "tidecurl"
          ? "https://crates.io/crates/tidecurl-transport"
          : `https://crates.io/crates/${sdk.name}`;
      return `
        <tr>
          <td class="td-name">${sdk.name}</td>
          <td class="td-venue">${sdk.venue}</td>
          <td class="td-cov tabular">${sdk.coverage}</td>
          <td>
            <div>${sdk.desc}</div>
            <div class="td-meta">${sdk.tags}</div>
          </td>
          <td>
            <div class="td-links">
              <a href="https://github.com/tidesift/${sdk.name}" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="${crateUrl}" target="_blank" rel="noopener noreferrer">crates.io</a>
            </div>
          </td>
        </tr>`;
    })
    .join("");
}

function initProductsMenu() {
  const navItem = document.getElementById("products-nav-item");
  const trigger = document.getElementById("products-trigger");
  const menu = document.getElementById("products-menu");
  if (!navItem || !trigger || !menu) return;

  let closeTimer = null;
  const open = () => {
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
    menu.classList.add("open");
    trigger.setAttribute("aria-expanded", "true");
  };
  const close = () => {
    menu.classList.remove("open");
    trigger.setAttribute("aria-expanded", "false");
  };

  navItem.addEventListener("mouseenter", open);
  navItem.addEventListener("mouseleave", () => { closeTimer = setTimeout(close, 140); });
  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    menu.classList.contains("open") ? close() : open();
  });
  document.addEventListener("click", (e) => {
    if (!navItem.contains(e.target)) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
}

function initMobileDrawer() {
  const btn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!btn || !drawer) return;

  const setOpen = (v) => {
    drawer.classList.toggle("open", v);
    btn.setAttribute("aria-expanded", v ? "true" : "false");
  };
  btn.addEventListener("click", () => setOpen(!drawer.classList.contains("open")));
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-tab[data-filter]");
  if (!buttons.length) return;
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.getAttribute("data-filter") || "all";
      buttons.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      renderSdkTable();
    });
  });
}

function initGalleryTabs() {
  const tabs = document.querySelectorAll(".gallery-tab");
  if (!tabs.length) return;
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.surface = tab.getAttribute("data-surface") || "workspace";
      updateCarryGallery();
    });
  });
}

function initContactForms() {
  document.querySelectorAll("[data-contact-form]").forEach((form) => {
    const input = form.querySelector('input[type="email"]');
    const status = form.parentElement.querySelector("[data-form-status]");
    const subject = form.getAttribute("data-subject") || "SlateTrade Inquiry";
    if (!input || !status) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = input.value.trim();
      status.classList.remove("error");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.classList.add("error");
        status.textContent = "Please enter a valid email address.";
        input.focus();
        return;
      }
      const body = `Hello SlateTrade team,\n\nI would like to connect regarding: ${subject}.\n\nContact email: ${email}\n`;
      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.innerHTML = `Ready — open your email draft addressed for <strong>${email.replace(/[<>&"]/g, "")}</strong> — <a href="${mailto}">Open mail draft ↗</a>`;
    });
  });

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        btn.textContent = "Copied";
        setTimeout(() => { btn.textContent = "Copy"; }, 1800);
      } catch (_) {
        window.location.href = `mailto:${CONTACT_EMAIL}`;
      }
    });
  });
}

function init() {
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "dark" || savedTheme === "light") state.theme = savedTheme;
  } catch (_) {}

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem(THEME_KEY, state.theme); } catch (_) {}
      updateThemeUI();
    });
  }

  initProductsMenu();
  initMobileDrawer();
  initFilters();
  initGalleryTabs();
  initContactForms();
  updateThemeUI();
  renderSdkTable();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
