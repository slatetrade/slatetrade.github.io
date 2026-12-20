// SlateTrade — shared theme, Products dropdown, i18n (EN / 中文),
// TideSift repository table, Slate Carry native gallery, and inquiry forms.

const THEME_KEY = "st_theme_v2";
const LANG_KEY = "st_lang";
const CONTACT_EMAIL = "hello@slatetrade.xyz";

const SDKS = [
  {
    name: "hypercurl",
    venue: "Hyperliquid",
    category: "perp",
    coverage: "98.0%",
    tags: "REST · WS · EIP-712 · CLI",
    desc: {
      en: "Hyperliquid Core /info, /exchange, /explorer, and WebSocket feeds with monotonic nonces, L2 book state, and pure-Rust EIP-712 signing.",
      zh: "覆盖 Hyperliquid Core 全量 /info、/exchange、/explorer 与 WebSocket，内置单调 Nonce、L2 盘口状态机与纯 Rust EIP-712 签名。"
    }
  },
  {
    name: "lightercurl",
    venue: "Lighter",
    category: "perp",
    coverage: "98.0%",
    tags: "REST · WS · Live Testnet CI",
    desc: {
      en: "Zero-knowledge orderbook perpetual client with strict-serde wire models, WebSocket session replay, and continuous live testnet verification.",
      zh: "面向 Lighter ZK 永续订单簿的协议栈，支持 strict-serde 校验、WebSocket 会话重放与实盘测试网持续验证。"
    }
  },
  {
    name: "xtencurl",
    venue: "Extended",
    category: "perp",
    coverage: "96.0%",
    tags: "REST · WS v1/v2 · Starknet",
    desc: {
      en: "Extended perpetual exchange workspace spanning REST, legacy WS v1, multiplexed JSON-RPC WS v2, and live testnet account coverage.",
      zh: "覆盖 Extended REST、WS v1 与多路复用 JSON-RPC WS v2，具备完整账户私有接口实盘测试网校验。"
    }
  },
  {
    name: "varcurl",
    venue: "Variational Omni",
    category: "perp",
    coverage: "99.95%",
    tags: "REST · RFQ · Ed25519",
    desc: {
      en: "Variational Omni RFQ perpetuals client featuring Ed25519 request signing, clock-skew recovery, and rate-limit header reconciliation.",
      zh: "覆盖 Variational Omni RFQ 永续协议，支持 Ed25519 请求签名、时钟偏移校准与限流响应头对账。"
    }
  },
  {
    name: "grvtcurl",
    venue: "GRVT",
    category: "perp",
    coverage: "99.80%",
    tags: "REST · WS Full/Lite · EIP-712",
    desc: {
      en: "Hybrid CLOB + RFQ derivatives client with multi-host routing, cookie session tracking, Trade WS RPCs, and EIP-712 signing.",
      zh: "覆盖 GRVT 混合 CLOB/RFQ 衍生品协议，支持多域名路由、Cookie 会话追踪、交易 WS RPC 与 EIP-712 签名。"
    }
  },
  {
    name: "pacificacurl",
    venue: "Pacifica",
    category: "perp",
    coverage: "99.62%",
    tags: "REST · WS · Solana",
    desc: {
      en: "Solana perpetuals protocol stack with canonical JSON signing, credit-budget rate-limit syncing, and heartbeat-guarded WebSockets.",
      zh: "面向 Solana 生态 Pacifica 永续协议，支持规范 JSON 签名、额度预算限流同步与心跳守护 WebSocket。"
    }
  },
  {
    name: "nadocurl",
    venue: "Nado",
    category: "perp",
    coverage: "99.60%",
    tags: "REST · Gateway WS · EIP-712",
    desc: {
      en: "Cross-margin spot & perpetual client spanning Gateway v1/v2, Archive, Trigger, Rewards, permessage-deflate streams, and EIP-712 signers.",
      zh: "覆盖 Nado 全仓现货与永续，完整支持 Gateway v1/v2、Archive、Trigger、Rewards 与压缩订阅流。"
    }
  },
  {
    name: "edgecurl",
    venue: "edgeX",
    category: "perp",
    coverage: "99.44%",
    tags: "REST · Public/Private WS · StarkEx",
    desc: {
      en: "Multi-host Perps & Spot protocol client with authenticated WebSocket upgrades, L2 orderbook maintenance, and redacted header logging.",
      zh: "覆盖 edgeX 多域名永续与现货接口，支持鉴权 WebSocket 升级、L2 盘口维护与敏感请求头脱敏。"
    }
  },
  {
    name: "ostiumcurl",
    venue: "Ostium",
    category: "perp",
    coverage: "99.42%",
    tags: "REST · Price WS · RWA Perps",
    desc: {
      en: "RWA-first perpetuals SDK covering equities, FX, commodities, and crypto with host-pinned REST routing and live price cache streams.",
      zh: "面向 Ostium 股票/外汇/商品/加密 RWA 永续协议，提供域名钉扎 REST 路由与实时价格缓存流。"
    }
  },
  {
    name: "astercurl",
    venue: "AsterDEX",
    category: "perp",
    coverage: "98.79%",
    tags: "Futures/Spot V3 · WS · Multi-Host",
    desc: {
      en: "Multi-host Futures, Spot, and Chain API client with combined/raw/user WebSocket streams and listen-key keepalive state machines.",
      zh: "覆盖 AsterDEX 合约/现货/链上多域名接口，内置聚合/单流/用户数据 WS 与 ListenKey 保活状态机。"
    }
  },
  {
    name: "phoenixcurl",
    venue: "Phoenix",
    category: "spot",
    coverage: "98.99%",
    tags: "Spot CLOB · Solana RPC · WS Book",
    desc: {
      en: "Solana on-chain Spot CLOB client with REST/RPC routing, JWT session lifecycle tracking, and sequence-gap auto-resubscribe streams.",
      zh: "覆盖 Solana 链上现货订单簿 Phoenix，支持 REST/RPC 路由、JWT 会话刷新与序列号缺口自动重订阅。"
    }
  },
  {
    name: "tidecurl",
    venue: "Shared Core",
    category: "core",
    coverage: "98.29%",
    tags: "tidecurl-utils · tidecurl-transport · no_std",
    desc: {
      en: "Shared Sans-I/O utilities (SIMD Base64, L2Book, sliding-window rate limits) plus unified sync/async HTTP & WS transport adapters.",
      zh: "全系共享底座：含无 I/O 工具库（SIMD Base64、L2 盘口、滑动窗口限流）与 ureq/reqwest/tungstenite 统一传输适配层。"
    }
  }
];

const I18N = {
  en: {
    pages: {
      home: {
        title: "SlateTrade — Deterministic Software for Modern Electronic Markets",
        desc: "SlateTrade builds open-source Rust protocol engines, exact financial numerics, venue-native exchange SDKs, normalized market data, and native trading terminals."
      },
      tidesift: {
        title: "TideSift — Exchange SDKs & Market Data | SlateTrade",
        desc: "11 venue-native Sans-I/O Rust exchange workspaces, shared tidecurl transport, 96%–99.95% offline line coverage, and upcoming historical Parquet feeds."
      },
      fulmar: {
        title: "Fulmar — Sans-I/O HTTP & WebSocket Protocols | SlateTrade",
        desc: "Pure Rust state-machine implementations of HTTP/1.1, HTTP/2, HTTP/3, and WebSocket decoupled from sockets, clocks, and async executors."
      },
      karat: {
        title: "Karat — Compile-Time Exact Financial Numerics | SlateTrade",
        desc: "Zero-allocation no_std Rust numeric library providing Decimal<I, F, Repr> up to 308 digits, wire-precision Scaled<D>, and arbitrary-width integers."
      },
      "slate-carry": {
        title: "Slate Carry — Native macOS Carry & Funding Terminal | SlateTrade",
        desc: "Native macOS 15+ funding-rate and perpetual carry terminal with desktop widgets, 13-language RTL support, frosted glass UI, and zero custody."
      },
      company: {
        title: "Company, Roadmap & Contact | SlateTrade",
        desc: "About SlateTrade and Slate Software Limited: delivery roadmap, engineering principles, and direct contact channels."
      },
      "not-found": {
        title: "Page Not Found | SlateTrade",
        desc: "The requested page could not be found on SlateTrade."
      }
    },

    // Header & Products Dropdown
    navProducts: "Products",
    navEngineering: "Engineering",
    navCompany: "Company",
    navContact: "Contact",

    menuTideDesc: "11 venue-native Rust SDKs and upcoming Parquet historical feeds.",
    menuFulmarDesc: "Sans-I/O HTTP/1.1, HTTP/2, HTTP/3, and WebSocket state machines.",
    menuKaratDesc: "Compile-time-checked exact fixed-point numerics up to 308 digits.",
    menuCarryDesc: "Native macOS funding-rate and perpetual carry terminal.",
    menuMarketData: "TideSift Historical Market Data",

    statusOpenSource: "Open Source",
    statusEarlyAccess: "Early Access",
    statusUpcoming: "Upcoming",
    statusShipped: "Shipped",
    statusInProgress: "In Progress",
    statusPlanned: "Planned",

    // Footer
    footerDesc: "Deterministic trading infrastructure, open-source Rust protocols, market data, and native financial software.",
    footerColProducts: "Products",
    footerColOpenSource: "Open Source",
    footerColCompany: "Company",
    footerAbout: "About & Roadmap",
    footerEngineering: "Engineering",
    footerContact: "Contact",
    footerCopy: "© 2026 Slate Software Limited. All rights reserved.",
    footerMeta: "Rust · Native macOS · Non-custodial",
    footerDisclaimer: "Disclaimer: SlateTrade, Slate Carry, Fulmar, Karat, and the TideSift open-source SDKs are independent software tools provided \"as is\" and \"as available\" for informational, analytics, and software development purposes only. Nothing on this site constitutes financial, investment, trading, legal, or tax advice. Digital asset, perpetual futures, and derivatives trading involve substantial risk of loss. All third-party exchange names and trademarks belong to their respective owners and do not imply affiliation or endorsement.",

    // Homepage (4 calm, non-repetitive bands)
    homeHeroTitle: "Deterministic software for modern electronic markets.",
    homeHeroLead: "SlateTrade builds open-source Rust protocol engines, exact financial numerics, venue-native exchange SDKs, normalized market data, and native trading terminals.",
    homeCtaExplore: "Explore Products",
    homeCtaArch: "Engineering & Architecture →",

    stat1Val: "12",
    stat1Desc: "Open-source Rust workspaces across TideSift (tidecurl + 11 exchange SDKs)",
    stat2Val: "96–99.95%",
    stat2Desc: "Verified offline line coverage across every venue SDK repository",
    stat3Val: "Zero",
    stat3Desc: "Hidden runtime heap allocations in core protocol and numeric crates",
    stat4Val: "15",
    stat4Desc: "Cross-compilation, Miri, ASan, and no_std verification targets in CI",

    homeProductsTitle: "Products",
    homeProductsSub: "Four focused layers — each usable independently or composed into a complete market stack.",
    rowTideSummary: "Venue-native three-crate Rust SDKs for 11 perpetual and spot CLOB exchanges, paired with upcoming gap-audited Parquet historical market data.",
    rowFulmarSummary: "Pure Sans-I/O HTTP/1.1, HTTP/2, HTTP/3, and WebSocket state machines completely decoupled from sockets, timers, and async executors.",
    rowKaratSummary: "Compile-time-checked fixed-point decimals up to 308 digits and arbitrary-width integers for financial engines and wire codecs.",
    rowCarrySummary: "Native macOS 15+ funding-rate and perpetual carry terminal with desktop widgets, interactive alerts, 13-language support, and zero custody.",

    homeEngTitle: "Built from the metal up.",
    homeEngSub: "We avoid brittle lowest-common-denominator wrappers in favor of verifiable, runtime-agnostic components.",
    engP1Title: "Sans-I/O protocol discipline",
    engP1Body: "Protocol parsing, framing, heartbeats, and request signing live in pure state machines. The same Rust code runs on tokio, compio, io_uring, WebAssembly, and deterministic simulators.",
    engP2Title: "Compile-time exactness",
    engP2Body: "Fixed-point dimensions, explicit RoundingMode, independent core/alloc/std feature tiers, and #![forbid(unsafe_code)] across all 12 TideSift workspaces.",
    engP3Title: "Non-custodial boundaries",
    engP3Body: "Strict separation between public market analytics, open-source exchange SDKs, and private keys. Read-only monitoring keeps credentials off our infrastructure.",

    archHeadLeft: "Architecture",
    archHeadRight: "4 composable layers",
    archL3Spec: "macOS 15+ · Notch · Widgets · 13 Locales",
    archL2Spec: "11 Venue SDKs · tidecurl-transport · Parquet Feeds",
    archL1Spec: "Sans-I/O HTTP/1.1, HTTP/2, HTTP/3 & WebSocket",
    archL0Spec: "308-Digit Decimal · Scaled · Uint/Int · no_std",

    homeClosingTitle: "Evaluating our infrastructure, datasets, or early access?",
    homeClosingBody: "Reach out to Slate Software Limited regarding TideSift historical Parquet data, Slate Carry early access, or commercial licensing.",
    homeClosingBtn: "Get in touch",
    homeClosingRoad: "View roadmap →",

    // TideSift Page
    crumbProducts: "Products",
    tsTitle: "Venue-native Rust exchange SDKs and historical market data.",
    tsLead: "Every supported exchange gets its own three-crate Rust workspace (types, proto, client) instead of a leaky generic wrapper—backed by 96%–99.95% offline test coverage and upcoming Parquet historical feeds.",
    tsBtnGithub: "GitHub Organization ↗",
    tsBtnData: "Historical Market Data ↓",
    tsSpec1Label: "Workspaces",
    tsSpec1Val: "12 open-source Rust repos",
    tsSpec2Label: "Layout",
    tsSpec2Val: "types · proto · client",
    tsSpec3Label: "Coverage",
    tsSpec3Val: "96.0% – 99.95% offline",
    tsSpec4Label: "License",
    tsSpec4Val: "MIT / Apache-2.0",

    tsLayerTitle: "Three-layer workspace standard",
    tsL0Title: "Layer 0 · <venue>-types",
    tsL0Body: "Strict wire structs, enums, and domain identifiers in no_std + alloc with zero HTTP or runtime dependencies.",
    tsL1Title: "Layer 1 · <venue>-proto",
    tsL1Body: "Sans-I/O request builders, WebSocket session state machines, L2 orderbook maintenance, rate limits, and pure-Rust signing.",
    tsL2Title: "Layer 2 · <venue>-client",
    tsL2Body: "Sync and async HTTP/WebSocket clients backed by tidecurl-transport (ureq, reqwest, tungstenite, tokio-tungstenite).",

    tsMatrixTitle: "Repository index",
    filterAll: "All (12)",
    filterPerp: "Perp DEX (10)",
    filterSpot: "Spot CLOB (1)",
    filterCore: "Shared Core (1)",
    thRepo: "Repository",
    thVenue: "Venue",
    thCov: "Coverage",
    thScope: "Capabilities & Scope",
    thLinks: "Links",
    linkGithub: "GitHub",
    linkCrates: "crates.io",

    tsDataTitle: "TideSift Historical Market Data",
    tsDataBody: "Upcoming gap-audited L2 orderbook snapshots, trades, funding rate ticks, and open interest delivered in columnar Parquet format across next-generation Perp DEXs.",
    tsDataBtn: "Inquire about datasets",

    // Fulmar Page
    fmTitle: "Sans-I/O HTTP/1.1, HTTP/2, HTTP/3, and WebSocket protocol cores.",
    fmLead: "Fulmar implements modern network protocols as pure Rust state machines completely decoupled from sockets, clocks, threads, and async runtimes.",
    fmBtnGithub: "slatetrade/fulmar ↗",
    fmBtnContact: "Licensing & inquiries",
    fmSpec1Label: "Protocols",
    fmSpec1Val: "HTTP/1.1 · H2 · H3 · WS",
    fmSpec2Label: "Model",
    fmSpec2Val: "Pure Sans-I/O state machines",
    fmSpec3Label: "Footprint",
    fmSpec3Val: "no_std / no-alloc core",
    fmSpec4Label: "Extensions",
    fmSpec4Val: "RFC 7692 permessage-deflate",

    fmCodeTitle: "State-machine interface",
    fmCodeSub: "Feed inbound wire bytes and monotonic timestamps; poll structured events and outbound buffers with zero hidden allocations.",
    fmCratesTitle: "Workspace modules",
    fmThCrate: "Crate",
    fmThRole: "Responsibility",
    fmThTier: "Tier",
    fmC1Role: "Version-independent HTTP message, method, status, and header semantics",
    fmC2Role: "Zero-copy URI parsing, normalization, and resolution primitives",
    fmC3Role: "Streaming multipart/form-data encoder and parser state machine",
    fmC4Role: "HTTP/1.1, HTTP/2 (HPACK/streams), and HTTP/3 framing state machines",
    fmC5Role: "RFC 6455 WebSocket framing, masking, control frames, and RFC 7692 deflate",
    fmC6Role: "Optional pluggable async I/O drivers behind explicit feature flags",

    // Karat Page
    krTitle: "Compile-time-checked exact financial numerics.",
    krLead: "A zero-allocation no_std numeric foundation for trading engines, settlement pipelines, and protocol codecs where silent float rounding is unacceptable.",
    krBtnGithub: "slatetrade/karat ↗",
    krBtnContact: "Engineering inquiries",
    krSpec1Label: "Precision",
    krSpec1Val: "Up to 308 decimal digits",
    krSpec2Label: "Evaluation",
    krSpec2Val: "const fn inline arithmetic",
    krSpec3Label: "Feature tiers",
    krSpec3Val: "Independent core / alloc / std",
    krSpec4Label: "Rounding",
    krSpec4Val: "Explicit RoundingMode",

    krCodeTitle: "Type-level decimal dimensions",
    krCodeSub: "Exact multiplication widens output dimensions at compile time; narrowing requires an explicit RoundingMode.",
    krTypesTitle: "Core numeric types",
    krThType: "Type",
    krThDesc: "Contract & Behavior",
    krThStorage: "Storage",
    krT1Desc: "Fixed-point exact decimal with compile-time integer and fractional bounds up to 308 digits",
    krT1Store: "Inline integer or limb array",
    krT2Desc: "Wire-precision scaled decimal preserving trailing zeros and exchange tick formatting",
    krT2Store: "Inline wrapper over Decimal",
    krT3Desc: "Arbitrary-width unsigned and signed integers for on-chain amounts, nonces, and balances",
    krT3Store: "Inline limb or off-stack alloc",
    krT4Desc: "Type-checked non-zero wrappers eliminating division-by-zero panics at compile time",
    krT4Store: "Zero-cost niche wrapper",

    // Slate Carry Page (Updated to real 2026-12-20 native SwiftUI capabilities!)
    scTitle: "Native macOS perpetual carry and funding terminal.",
    scLead: "Monitor cross-venue perpetual funding spreads, depth-adjusted round-trip costs, and single-leg margin buffers from your MacBook notch, menu bar, floating pills, and desktop widgets—built in native SwiftUI on a pure Rust architecture with zero custody.",
    scBtnBeta: "Request Early Access",
    scBtnSdk: "Explore TideSift SDKs →",
    scSpec1Label: "Current Platform",
    scSpec1Val: "macOS 15+ (iOS / Watch planned)",
    scSpec2Label: "Surfaces",
    scSpec2Val: "Notch · Menu Bar · Pills · Widgets",
    scSpec3Label: "Localization",
    scSpec3Val: "13 languages incl. Arabic/Hebrew RTL",
    scSpec4Label: "Security Model",
    scSpec4Val: "Read-only · Non-custodial",

    scGalleryTitle: "Native interface previews",
    scGallerySub: "Actual offscreen SwiftUI renders from the macOS 15+ build. Previews automatically adapt when you switch Light or Dark mode in the header.",
    tabWorkspace: "Workspace",
    tabResearch: "Research",
    tabMine: "Mine & Alerts",
    tabWidgets: "Widgets",
    tabCalendar: "Log & Calendar",
    tabIntl: "13 Languages & RTL",
    galleryCaptions: {
      workspace: "Hardware notch Peek & By Asset scanner with 7D sparklines, strategy/size filters, ⌘K quick search, and instant desktop pinning.",
      research: "Full 760×560 Research panel with leg swap, $10k–$100k sizing, Spread/Basis/Price history, round-trip fee estimates, and venue depth share.",
      mine: "Tracked carry positions in Mine with single-leg margin buffer alerts surfaced first alongside 7D settled funding.",
      widgets: "Native macOS Desktop & Notification Center WidgetKit previews across Small, Medium, and Large sizes plus regional market color palettes.",
      calendar: "In-frame Log Position workflow with native Frosted Glass UTC calendar, 24-hour time editor, and customizable popup transparency.",
      intl: "Dynamic JSON localization across 13 locales—shown in Simplified Chinese (Light) and Arabic RTL with BiDi numeric isolation (Dark)."
    },
    galleryNote: "Native SwiftUI renders · offline demo fixtures",

    scCapTitle: "Designed for active multi-venue workflows",
    scC1Title: "Notch, menu bar, pills, and desktop widgets",
    scC1Body: "Hardware-attached notch wings that yield horizontally for system menus, rolling menu-bar tickers, tear-off horizontal/vertical pill groups, and native macOS WidgetKit cards.",
    scC2Title: "Depth-aware research and position logging",
    scC2Body: "Inspect Spread, Basis, and Mark Price across 24H/7D/30D windows, size legs from $10k to $100k, estimate fees and book depth usage, and log positions with an in-frame UTC calendar.",
    scC3Title: "Alerts, shortcuts, and global localization",
    scC3Body: "Interactive macOS Notification Center margin alerts (View, Acknowledge, Snooze), keyboard-first ⌘1–⌘3 / ⌘K navigation, regional market palettes, and 13 languages including full RTL.",
    scC4Title: "Strictly read-only and non-custodial",
    scC4Body: "Zero custody, zero withdrawal scopes, and zero server-side private key storage. Built to keep market intelligence and private execution strictly separated.",

    scBetaTitle: "Request Slate Carry Early Access",
    scBetaBody: "Leave your email for macOS beta invitations and shipping milestones.",

    // Company Page
    coTitle: "Verifiable software for electronic markets.",
    coLead: "SlateTrade is developed by Slate Software Limited. We build open-source Rust protocol engines, venue-native exchange SDKs, normalized historical datasets, and native financial software.",
    coSpec1Label: "Operating Entity",
    coSpec1Val: "Slate Software Limited",
    coSpec2Label: "Focus",
    coSpec2Val: "Trading Infrastructure & Data",
    coSpec3Label: "Stack",
    coSpec3Val: "Rust · Swift (macOS)",
    coSpec4Label: "Email",

    coRoadTitle: "Roadmap",
    road1Title: "Open-Source Foundation",
    road1I1: "11 Perp & Spot CLOB Rust SDKs (Layer 0–2)",
    road1I2: "tidecurl shared utilities and unified transport",
    road1I3: "96%–99.95% offline line coverage, Miri, and 15 CI targets",
    road1I4: "Public Fulmar and Karat Rust workspaces",
    road2Title: "Beta & Historical Data",
    road2I1: "Slate Carry macOS live feed integration and early access",
    road2I2: "24/7 Parquet L2 orderbook, funding, and OI archival pipeline",
    road2I3: "Zero-allocation selective JSON codec integration",
    road2I4: "Additional CEX and US equities venue adapters",
    road3Title: "Multi-Platform & Licensing",
    road3I1: "iOS, iPadOS, and watchOS companion apps with 24/7 alerts",
    road3I2: "TideSift Historical Parquet and Replay API",
    road3I3: "Self-hostable zero-allocation feed node licensing",
    road3I4: "Python, WebAssembly, and Swift bindings",

    coContactTitle: "Contact",
    coContactSub: "For TideSift Market Data, Slate Carry early access, commercial licensing, or open-source security inquiries.",
    formPlaceholder: "name@company.com",
    formBtn: "Compose Inquiry",
    formDirect: "Direct email:",
    formCopy: "Copy",
    formCopied: "Copied",
    formErr: "Please enter a valid email address.",
    formOkPrefix: "Ready — open your email draft addressed for",
    formMailLink: "Open mail draft",

    // 404
    notFoundTitle: "Page not found.",
    notFoundBody: "The page you requested does not exist on SlateTrade.",
    notFoundHome: "Return home"
  },

  zh: {
    pages: {
      home: {
        title: "SlateTrade — 面向现代电子市场的确定性交易软件",
        desc: "SlateTrade 打造开源 Rust 网络协议内核、编译期精确金融数值库、交易所原生 SDK、标准化历史行情数据与原生金融终端。"
      },
      tidesift: {
        title: "TideSift — 交易所 Rust SDK 与历史行情数据 | SlateTrade",
        desc: "11 家交易所原生 Sans-I/O Rust 三层 SDK、共享 tidecurl 传输层、96%–99.95% 离线覆盖率及即将推出的 Parquet 历史数据。"
      },
      fulmar: {
        title: "Fulmar — Sans-I/O HTTP 与 WebSocket 协议内核 | SlateTrade",
        desc: "与 Socket、时钟和异步运行时完全解耦的纯 Rust HTTP/1.1、HTTP/2、HTTP/3 与 WebSocket 状态机。"
      },
      karat: {
        title: "Karat — 编译期精确金融数值库 | SlateTrade",
        desc: "面向金融引擎与线协议编解码的零分配 no_std Rust 数值底座，支持最高 308 位定点数与任意位宽整数。"
      },
      "slate-carry": {
        title: "Slate Carry — macOS 原生永续资金费率与套利终端 | SlateTrade",
        desc: "原生 macOS 15+ 跨所永续资金费率与套利终端，支持桌面小组件、13 语言含 RTL、真实磨砂玻璃界面与严格非托管架构。"
      },
      company: {
        title: "公司、路线图与联系我们 | SlateTrade",
        desc: "关于 SlateTrade 与 Slate Software Limited：产品路线图、工程原则与官方联系渠道。"
      },
      "not-found": {
        title: "页面未找到 | SlateTrade",
        desc: "你访问的 SlateTrade 页面不存在。"
      }
    },

    navProducts: "产品",
    navEngineering: "技术架构",
    navCompany: "公司",
    navContact: "联系我们",

    menuTideDesc: "11 家交易所原生 Rust SDK 及即将推出的 Parquet 历史数据。",
    menuFulmarDesc: "Sans-I/O HTTP/1.1、HTTP/2、HTTP/3 与 WebSocket 状态机。",
    menuKaratDesc: "最高 308 位编译期校验精确金融定点数与大整数库。",
    menuCarryDesc: "macOS 原生跨所永续资金费率与套利监控终端。",
    menuMarketData: "TideSift 历史行情数据",

    statusOpenSource: "开源",
    statusEarlyAccess: "早期内测",
    statusUpcoming: "即将推出",
    statusShipped: "已发布",
    statusInProgress: "进行中",
    statusPlanned: "规划中",

    footerDesc: "面向电子市场的确定性交易基础设施、开源 Rust 网络协议、标准化行情数据与原生金融软件。",
    footerColProducts: "产品",
    footerColOpenSource: "开源仓库",
    footerColCompany: "公司",
    footerAbout: "关于与路线图",
    footerEngineering: "技术架构",
    footerContact: "联系我们",
    footerCopy: "© 2026 Slate Software Limited. 保留所有权利。",
    footerMeta: "Rust · 原生 macOS · 严格非托管",
    footerDisclaimer: "免责声明：SlateTrade、Slate Carry、Fulmar、Karat 及 TideSift 开源 SDK 均为按“现状（as is）”与“可用（as available）”提供的独立软件工具，仅用于信息展示、数据分析与软件开发。本网站任何内容均不构成金融、投资、交易、法律或税务建议。数字资产、永续合约及衍生品交易具有极高亏损风险。所有第三方交易所名称与商标归其各自所有者所有，不代表任何合作或背书关系。",

    homeHeroTitle: "面向现代电子市场的确定性交易软件。",
    homeHeroLead: "SlateTrade 打造开源 Rust 网络协议内核、精确金融数值库、交易所原生 SDK、标准化历史行情数据与原生市场终端。",
    homeCtaExplore: "浏览产品",
    homeCtaArch: "技术架构与原则 →",

    stat1Val: "12",
    stat1Desc: "TideSift 开源 Rust 工作区（tidecurl 底座 + 11 家交易所 SDK）",
    stat2Val: "96–99.95%",
    stat2Desc: "全部交易所 SDK 仓库实测离线代码行覆盖率",
    stat3Val: "零分配",
    stat3Desc: "核心协议状态机与金融数值热路径无隐藏堆分配",
    stat4Val: "15",
    stat4Desc: "跨平台编译、Miri、ASan 与 no_std CI 验证目标",

    homeProductsTitle: "产品矩阵",
    homeProductsSub: "四个边界清晰的产品层，可独立集成，也可组合成完整的交易与行情系统。",
    rowTideSummary: "面向 11 家永续与现货 CLOB 交易所的原生三层 Rust SDK，以及即将推出的缺口审计 Parquet 历史行情数据。",
    rowFulmarSummary: "与 Socket、时钟和异步执行器完全解耦的纯 Sans-I/O HTTP/1.1、HTTP/2、HTTP/3 与 WebSocket 状态机。",
    rowKaratSummary: "面向交易引擎与线协议编解码的编译期精确金融定点数（最高 308 位）与任意位宽整数库。",
    rowCarrySummary: "原生 macOS 15+ 跨所永续资金费率与套利监控终端，内置桌面小组件、交互预警、13 种语言及严格非托管架构。",

    homeEngTitle: "从底层线协议到桌面终端。",
    homeEngSub: "我们摒弃粗糙的最大公约数封装，坚持构建边界清晰、与运行时解耦的可验证组件。",
    engP1Title: "Sans-I/O 协议解耦",
    engP1Body: "协议解析、分帧、心跳与请求签名全部收拢为纯状态机；同一份 Rust 代码可运行在 tokio、compio、io_uring、WASM 与确定性仿真测试中。",
    engP2Title: "编译期精确约束",
    engP2Body: "定点位宽编码、显式 RoundingMode、独立 core/alloc/std 特性层级，以及 TideSift 全线 12 个仓库的 #![forbid(unsafe_code)]。",
    engP3Title: "非托管安全边界",
    engP3Body: "严格隔离公共行情分析、开源客户端协议与用户自有私钥；只读监控不向云端上传凭证，不托管任何资金。",

    archHeadLeft: "四层技术架构",
    archHeadRight: "独立可组合",
    archL3Spec: "macOS 15+ · 刘海 · 桌面小组件 · 13 种语言",
    archL2Spec: "11 家交易所 SDK · tidecurl 传输层 · Parquet 行情",
    archL1Spec: "Sans-I/O HTTP/1.1、HTTP/2、HTTP/3 与 WebSocket",
    archL0Spec: "308 位定点数 · Scaled · 大整数 · no_std",

    homeClosingTitle: "正在评估我们的基础设施、数据集或早期内测？",
    homeClosingBody: "欢迎联系 Slate Software Limited，咨询 TideSift 历史 Parquet 数据、Slate Carry 内测或商业授权。",
    homeClosingBtn: "联系我们",
    homeClosingRoad: "查看路线图 →",

    crumbProducts: "产品",
    tsTitle: "交易所原生 Rust SDK 与标准化历史行情数据。",
    tsLead: "每家交易所维护独立的三层 Rust 工作区（types · proto · client），避免粗糙统一封装带来的细节缺失；全系 96%–99.95% 离线测试覆盖率，并配套建设 Parquet 历史行情服务。",
    tsBtnGithub: "访问 GitHub 组织 ↗",
    tsBtnData: "历史行情数据 ↓",
    tsSpec1Label: "开源仓库",
    tsSpec1Val: "12 个 Rust 工作区",
    tsSpec2Label: "分层规范",
    tsSpec2Val: "types · proto · client",
    tsSpec3Label: "行覆盖率",
    tsSpec3Val: "96.0% – 99.95% 离线实测",
    tsSpec4Label: "开源协议",
    tsSpec4Val: "MIT / Apache-2.0",

    tsLayerTitle: "三层工作区架构",
    tsL0Title: "Layer 0 · <venue>-types",
    tsL0Body: "严格的线协议数据结构、枚举与领域标识符；纯 no_std + alloc，零 HTTP 与运行时依赖。",
    tsL1Title: "Layer 1 · <venue>-proto",
    tsL1Body: "Sans-I/O 接口请求构造、WebSocket 会话状态机、L2 盘口维护、限流追踪与纯 Rust 签名。",
    tsL2Title: "Layer 2 · <venue>-client",
    tsL2Body: "基于 tidecurl-transport（ureq、reqwest、tungstenite、tokio-tungstenite）的同步与异步客户端。",

    tsMatrixTitle: "开源仓库索引",
    filterAll: "全部 (12)",
    filterPerp: "永续 DEX (10)",
    filterSpot: "现货 CLOB (1)",
    filterCore: "共享底座 (1)",
    thRepo: "仓库",
    thVenue: "交易所 / 定位",
    thCov: "覆盖率",
    thScope: "协议能力与范围",
    thLinks: "链接",
    linkGithub: "GitHub",
    linkCrates: "crates.io",

    tsDataTitle: "TideSift 历史行情数据",
    tsDataBody: "即将推出面向新一代永续 DEX 的缺口审计 L2 盘口快照、逐笔成交、资金费率与持仓量数据，以列式 Parquet 格式交付。",
    tsDataBtn: "咨询数据集",

    fmTitle: "Sans-I/O HTTP/1.1、HTTP/2、HTTP/3 与 WebSocket 协议内核。",
    fmLead: "Fulmar 将现代网络协议实现为与 Socket、时钟、线程和异步运行时完全解耦的纯 Rust 状态机。",
    fmBtnGithub: "slatetrade/fulmar ↗",
    fmBtnContact: "授权与技术咨询",
    fmSpec1Label: "协议覆盖",
    fmSpec1Val: "HTTP/1.1 · H2 · H3 · WS",
    fmSpec2Label: "执行模型",
    fmSpec2Val: "纯 Sans-I/O 状态机",
    fmSpec3Label: "运行开销",
    fmSpec3Val: "核心支持 no_std / no-alloc",
    fmSpec4Label: "扩展标准",
    fmSpec4Val: "RFC 7692 permessage-deflate",

    fmCodeTitle: "状态机接口",
    fmCodeSub: "仅传入入站字节流与单调时间戳，按需拉取事件与待发送缓冲，热路径零隐藏堆分配。",
    fmCratesTitle: "工作区模块划分",
    fmThCrate: "Crate",
    fmThRole: "核心职责",
    fmThTier: "层级",
    fmC1Role: "跨版本无关的 HTTP 报文、方法、状态码与请求头语义",
    fmC2Role: "零拷贝 URI 解析、规范化与路径解析原语",
    fmC3Role: "流式 multipart/form-data 编解码状态机",
    fmC4Role: "HTTP/1.1、HTTP/2（HPACK/流控）与 HTTP/3 分帧状态机",
    fmC5Role: "RFC 6455 WebSocket 分帧、掩码、控制帧与 RFC 7692 压缩扩展",
    fmC6Role: "位于显式 feature flag 之后的可插拔异步 I/O 驱动层",

    krTitle: "编译期校验的精确金融数值库。",
    krLead: "面向交易引擎、结算管线与线协议编解码的零分配 no_std 数值基础，彻底消除浮点数静默舍入误差。",
    krBtnGithub: "slatetrade/karat ↗",
    krBtnContact: "工程与合作咨询",
    krSpec1Label: "定点精度",
    krSpec1Val: "最高 308 位十进制小数",
    krSpec2Label: "求值能力",
    krSpec2Val: "const fn 内联运算",
    krSpec3Label: "特性分级",
    krSpec3Val: "独立 core / alloc / std",
    krSpec4Label: "舍入策略",
    krSpec4Val: "显式 RoundingMode",

    krCodeTitle: "类型级精度约束",
    krCodeSub: "精确乘法在编译期自动扩宽结果位宽；任何精度收缩都必须显式指定 RoundingMode。",
    krTypesTitle: "核心数值类型",
    krThType: "类型",
    krThDesc: "语义契约与行为",
    krThStorage: "存储布局",
    krT1Desc: "编译期定界的高精度定点数，支持最高 308 位精确十进制运算",
    krT1Store: "内联整数或 Limb 数组",
    krT2Desc: "保留原始线协议尾随零与最小跳动精度的定标小数",
    krT2Store: "Decimal 零开销封装",
    krT3Desc: "面向链上资产数量、Nonce 与余额的任意位宽无符号/有符号整数",
    krT3Store: "内联 Limb 或独立堆存储",
    krT4Desc: "编译期非零数值包装类型，从类型层面消除除零 panic 风险",
    krT4Store: "零成本 Niche 封装",

    scTitle: "原生 macOS 永续资金费率与套利终端。",
    scLead: "直接在 MacBook 刘海、菜单栏、可拆离浮动胶囊与桌面小组件中追踪跨所永续资金费差、计入深度的双边成本与单腿保证金缓冲——原生 SwiftUI 与纯 Rust 架构驱动，严格零托管。",
    scBtnBeta: "申请早期内测",
    scBtnSdk: "了解底层 TideSift SDK →",
    scSpec1Label: "当前平台",
    scSpec1Val: "macOS 15+（iOS / Watch 规划中）",
    scSpec2Label: "交互形态",
    scSpec2Val: "刘海 · 菜单栏 · 胶囊 · 小组件",
    scSpec3Label: "全球化",
    scSpec3Val: "13 种语言（含阿/希伯来语 RTL）",
    scSpec4Label: "安全边界",
    scSpec4Val: "严格只读 · 零托管",

    scGalleryTitle: "原生界面实机预览",
    scGallerySub: "以下为 macOS 15+ 原生 SwiftUI 真实离屏渲染图；切换页面右上角浅色 / 深色模式可实时同步查看对应主题。",
    tabWorkspace: "刘海与扫描器",
    tabResearch: "深度研判",
    tabMine: "持仓与预警",
    tabWidgets: "桌面小组件",
    tabCalendar: "录仓与 UTC 日历",
    tabIntl: "13 语言与 RTL",
    galleryCaptions: {
      workspace: "贴合硬件刘海的 Peek 与按标的扫描器，内置 7 日迷你趋势、策略/规模筛选、⌘K 快捷搜索与一键固定桌面胶囊。",
      research: "760×560 深度研究面板，支持多空腿互换、$10k–$100k 规模测算、价差/基差/标记价曲线、往返费用与盘口深度占比。",
      mine: "Mine 持仓视图优先置顶单腿保证金缓冲预警，并同步展示各对冲持仓的 7 日已结算资金费。",
      widgets: "原生 macOS 桌面与通知中心 WidgetKit 小组件预览，支持 Small / Medium / Large 三尺寸与东亚红涨绿跌色板。",
      calendar: "框内录仓表单内置原生磨砂玻璃 UTC 日历与 24 小时时间编辑器，支持弹窗独立透明度调节。",
      intl: "动态 JSON 13 语言支持——浅色模式展示简体中文界面，深色模式展示阿拉伯语 RTL 与数值 BiDi 隔离布局。"
    },
    galleryNote: "macOS 原生 SwiftUI 实机渲染 · 离线示例数据",

    scCapTitle: "面向跨所交易台与独立交易者打磨",
    scC1Title: "刘海、菜单栏、胶囊与桌面小组件",
    scC1Body: "贴顶硬件刘海横向让位系统菜单、菜单栏防抖滚动行情、支持拖拽排序拆合的横/竖胶囊组，以及原生 macOS WidgetKit 卡片。",
    scC2Title: "计入深度的研究面板与框内录仓",
    scC2Body: "在 24H / 7D / 30D 周期对比价差、基差与双腿价格，按 $10k–$100k 档位测算往返费用与盘口深度占用，并支持框内 UTC 日历录仓。",
    scC3Title: "系统预警、全键盘流与全球化支持",
    scC3Body: "macOS 通知中心交互式保证金预警（查看 / 已读 / 稍后提醒）、⌘1–⌘3 与 ⌘K 快捷操作、区域涨跌色板及 13 语言完整 RTL 适配。",
    scC4Title: "严格只读与零托管边界",
    scC4Body: "绝不索取提币权限，绝不向服务端上传私钥，确保公共行情洞察与私有交易执行严格解耦。",

    scBetaTitle: "申请 Slate Carry 早期内测",
    scBetaBody: "留下邮箱即可获取 macOS 内测邀请与重要版本更新通知。",

    coTitle: "为电子市场构建可验证的确定性软件。",
    coLead: "SlateTrade 由 Slate Software Limited 运营开发，专注于开源 Rust 网络协议内核、交易所原生 SDK、标准化历史行情数据与原生金融软件。",
    coSpec1Label: "运营主体",
    coSpec1Val: "Slate Software Limited",
    coSpec2Label: "核心方向",
    coSpec2Val: "交易基础设施与行情数据",
    coSpec3Label: "技术栈",
    coSpec3Val: "Rust · Swift (macOS)",
    coSpec4Label: "联系邮箱",

    coRoadTitle: "路线图",
    road1Title: "开源协议基础层",
    road1I1: "11 家永续与现货 CLOB Rust SDK（Layer 0–2）",
    road1I2: "tidecurl 共享工具库与统一传输层",
    road1I3: "96%–99.95% 离线行覆盖率、Miri 与 15 目标 CI 矩阵",
    road1I4: "Fulmar 与 Karat 开源 Rust 工作区",
    road2Title: "内测与历史行情管线",
    road2I1: "Slate Carry macOS 接入实时行情并开放早期内测",
    road2I2: "7×24 Parquet L2 盘口、资金费率与持仓量归档管线",
    road2I3: "零分配按需 JSON 编解码管线集成",
    road2I4: "扩展主流 CEX 与合规美股接口适配器",
    road3Title: "多端伴侣与商业授权",
    road3I1: "iOS、iPadOS 与 watchOS 伴侣应用及 7×24 推送预警",
    road3I2: "TideSift 历史 Parquet 数据集与回放 API",
    road3I3: "可自部署的零分配行情订阅节点商业授权",
    road3I4: "Python、WebAssembly 与 Swift 跨语言绑定",

    coContactTitle: "联系我们",
    coContactSub: "欢迎咨询 TideSift 历史行情数据、Slate Carry 早期内测、商业授权或开源安全反馈。",
    formPlaceholder: "name@company.com",
    formBtn: "生成联系邮件",
    formDirect: "直连邮箱：",
    formCopy: "复制",
    formCopied: "已复制",
    formErr: "请输入有效的电子邮箱地址。",
    formOkPrefix: "已准备就绪 — 点击打开预填邮件：",
    formMailLink: "打开邮件草稿",

    notFoundTitle: "未找到该页面。",
    notFoundBody: "你访问的路径在 SlateTrade 官网中不存在。",
    notFoundHome: "返回首页"
  }
};

const state = {
  theme: document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light",
  lang: "en",
  filter: "all",
  surface: "workspace"
};

function getDict() {
  return I18N[state.lang] || I18N.en;
}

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
      state.theme === "dark"
        ? (state.lang === "zh" ? "切换浅色模式" : "Switch to light mode")
        : (state.lang === "zh" ? "切换深色模式" : "Switch to dark mode")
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
  const dict = getDict();
  if (captionEl && dict.galleryCaptions) {
    captionEl.textContent = dict.galleryCaptions[state.surface] || "";
  }
}

function renderSdkTable() {
  const tbody = document.getElementById("sdk-table-body");
  if (!tbody) return;
  const dict = getDict();
  const items =
    state.filter === "all"
      ? SDKS
      : SDKS.filter((item) => item.category === state.filter);

  tbody.innerHTML = items
    .map((sdk) => {
      const desc = sdk.desc[state.lang] || sdk.desc.en;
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
            <div>${desc}</div>
            <div class="td-meta">${sdk.tags}</div>
          </td>
          <td>
            <div class="td-links">
              <a href="https://github.com/tidesift/${sdk.name}" target="_blank" rel="noopener noreferrer">${dict.linkGithub}</a>
              <a href="${crateUrl}" target="_blank" rel="noopener noreferrer">${dict.linkCrates}</a>
            </div>
          </td>
        </tr>`;
    })
    .join("");
}

function applyI18n() {
  const dict = getDict();
  const pageId = document.body.getAttribute("data-page") || "home";
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";

  const meta = dict.pages && dict.pages[pageId];
  if (meta) {
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", meta.desc);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && typeof dict[key] === "string") {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (key && typeof dict[key] === "string") {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.textContent = state.lang === "en" ? "中文" : "EN";
    langBtn.setAttribute(
      "aria-label",
      state.lang === "en" ? "切换到中文" : "Switch to English"
    );
  }

  updateThemeUI();
  renderSdkTable();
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
      const dict = getDict();
      const email = input.value.trim();
      status.classList.remove("error");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.classList.add("error");
        status.textContent = dict.formErr;
        input.focus();
        return;
      }
      const body = `Hello SlateTrade team,\n\nI would like to connect regarding: ${subject}.\n\nContact email: ${email}\n`;
      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.innerHTML = `${dict.formOkPrefix} <strong>${email.replace(/[<>&"]/g, "")}</strong> — <a href="${mailto}">${dict.formMailLink} ↗</a>`;
    });
  });

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        btn.textContent = getDict().formCopied;
        setTimeout(() => { btn.textContent = getDict().formCopy; }, 1800);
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
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === "en" || savedLang === "zh") state.lang = savedLang;
  } catch (_) {}

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem(THEME_KEY, state.theme); } catch (_) {}
      updateThemeUI();
    });
  }

  const langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      state.lang = state.lang === "en" ? "zh" : "en";
      try { localStorage.setItem(LANG_KEY, state.lang); } catch (_) {}
      applyI18n();
    });
  }

  initProductsMenu();
  initMobileDrawer();
  initFilters();
  initGalleryTabs();
  initContactForms();
  applyI18n();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
