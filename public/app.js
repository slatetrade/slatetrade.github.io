// SlateTrade — shared theme, Products mega-menu, i18n (EN / 中文),
// TideSift SDK matrix, Slate Carry surface preview, and inquiry forms.

const THEME_KEY = "st_theme_v2";
const LANG_KEY = "st_lang";
const CONTACT_EMAIL = "hello@slatetrade.xyz";

const SDKS = [
  {
    name: "hypercurl",
    venue: "Hyperliquid",
    category: "perp",
    coverage: "98.0%",
    tags: ["REST", "WS", "EIP-712", "CLI"],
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
    tags: ["REST", "WS", "Testnet CI"],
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
    tags: ["REST", "WS v1/v2", "Starknet"],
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
    tags: ["REST", "RFQ", "Ed25519"],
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
    tags: ["REST", "WS Full/Lite", "EIP-712"],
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
    tags: ["REST", "WS", "Solana"],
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
    tags: ["REST", "Gateway WS", "EIP-712"],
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
    tags: ["REST", "Public/Private WS", "StarkEx"],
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
    tags: ["REST", "Price WS", "RWA Perps"],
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
    tags: ["Futures/Spot V3", "WS", "Multi-Host"],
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
    tags: ["Spot CLOB", "Solana RPC", "WS Book"],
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
    tags: ["tidecurl-utils", "tidecurl-transport", "no_std"],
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
        title: "SlateTrade — Deterministic Infrastructure for Modern Electronic Markets",
        desc: "SlateTrade builds open-source Rust protocol engines, exact financial numerics, exchange SDKs, normalized market data pipelines, and native market terminals. Built by Slate Software Limited."
      },
      tidesift: {
        title: "TideSift — Exchange SDKs & Historical Market Data | SlateTrade",
        desc: "11 native Sans-I/O Rust exchange SDK workspaces, shared tidecurl transport, 96%–99.95% offline line coverage, and upcoming gap-audited Parquet historical feeds."
      },
      fulmar: {
        title: "Fulmar — Sans-I/O HTTP/1.1, HTTP/2, HTTP/3 & WebSocket Protocol Family | SlateTrade",
        desc: "Pure Rust state-machine implementations of HTTP/1.1, HTTP/2, HTTP/3, and WebSocket with zero sockets, zero hidden allocations, and pluggable async runtimes."
      },
      karat: {
        title: "Karat — Compile-Time-Checked Exact Financial Numerics | SlateTrade",
        desc: "Zero-allocation no_std Rust numeric library providing fixed-point Decimal<I, F, Repr> up to 308 digits, wire-precision Scaled<D>, and arbitrary-width integers."
      },
      "slate-carry": {
        title: "Slate Carry — Native Apple Perpetual Carry & Funding Terminal | SlateTrade",
        desc: "Read-only, non-custodial perpetual funding spread and carry intelligence terminal built for macOS, iOS, iPadOS, and watchOS on a pure Rust core."
      },
      company: {
        title: "Company, Roadmap & Contact | SlateTrade",
        desc: "About SlateTrade and Slate Software Limited: engineering principles, shipping roadmap, open-source commitments, and institutional contact channels."
      },
      "not-found": {
        title: "Page Not Found | SlateTrade",
        desc: "The requested page could not be found on SlateTrade."
      }
    },

    // Shared Header & Mega-Menu
    navProducts: "Products",
    navArch: "Architecture",
    navOpenSource: "Open Source",
    navCompany: "Company",
    navContact: "Contact",

    megaColData: "Data & Exchange SDKs",
    megaColInfra: "Core Infrastructure",
    megaColApps: "Applications",

    megaTideSdkTitle: "TideSift SDKs",
    megaTideSdkDesc: "11 native Sans-I/O Rust exchange workspaces and shared tidecurl transport.",
    megaTideDataTitle: "TideSift Market Data",
    megaTideDataDesc: "Gap-audited L2 orderbooks, trades, funding ticks, and OI in Parquet.",
    megaFulmarTitle: "Fulmar",
    megaFulmarDesc: "Sans-I/O HTTP/1.1, HTTP/2, HTTP/3, and WebSocket protocol state machines.",
    megaKaratTitle: "Karat",
    megaKaratDesc: "Compile-time-checked exact financial numerics up to 308 decimal digits.",
    megaCarryTitle: "Slate Carry",
    megaCarryDesc: "Native Apple cross-venue funding and carry intelligence terminal.",
    megaFooterLead: "Modular trading stack built in Rust by Slate Software Limited.",
    megaFooterAll: "View all products →",

    badgeOpenSource: "Open Source",
    badgeUpcoming: "Upcoming",
    badgeEarlyAccess: "Early Access",
    badgeShipped: "Shipped",
    badgeInProgress: "In Progress",
    badgePlanned: "Planned",

    // Shared Footer
    footerBrandDesc: "Deterministic trading infrastructure, open-source protocol engines, market data pipelines, and native financial software.",
    footerColProducts: "Products",
    footerColResources: "Open Source",
    footerColCompany: "Company",
    footerLinkCompany: "About & Roadmap",
    footerLinkContact: "Contact & Inquiries",
    footerLinkArch: "System Architecture",
    footerCopy: "© 2026 Slate Software Limited. All rights reserved.",
    footerRegion: "Built in Rust · Non-custodial software",
    footerDisclaimer: "Disclaimer: SlateTrade, Slate Carry, Fulmar, Karat, and the TideSift open-source SDKs are independent software tools provided \"as is\" and \"as available\" for informational, analytics, and software development purposes only. Nothing on this website constitutes financial, investment, trading, legal, or tax advice. Digital asset, perpetual futures, and derivatives trading involve substantial risk of loss. All third-party exchange names and trademarks belong to their respective owners and do not imply affiliation or endorsement.",

    // Homepage
    homeKicker: "TRADING INFRASTRUCTURE & FINANCIAL SOFTWARE",
    homeHeroTitle: "Deterministic infrastructure for modern electronic markets.",
    homeHeroLead: "SlateTrade engineers open-source Rust protocol cores, compile-time exact numerics, venue-native exchange SDKs, normalized historical datasets, and native market terminals.",
    homeHeroCtaPrimary: "Explore Products",
    homeHeroCtaSecondary: "GitHub Organizations",

    stackHeadLeft: "SYSTEM ARCHITECTURE",
    stackHeadRight: "4 COMPOSABLE LAYERS",
    stackL3Id: "LAYER 03",
    stackL3Name: "Slate Carry",
    stackL3Desc: "Native Apple funding-rate & carry intelligence terminal",
    stackL2Id: "LAYER 02",
    stackL2Name: "TideSift",
    stackL2Desc: "11 venue-native Rust SDKs, shared transport & Parquet feeds",
    stackL1Id: "LAYER 01",
    stackL1Name: "Fulmar",
    stackL1Desc: "Sans-I/O HTTP/1.1, HTTP/2, HTTP/3 & WebSocket state machines",
    stackL0Id: "LAYER 00",
    stackL0Name: "Karat",
    stackL0Desc: "Compile-time-checked exact fixed-point numerics (no_std)",

    metric1Val: "12",
    metric1Label: "Open-source Rust repositories across TideSift (tidecurl + 11 exchange SDKs)",
    metric2Val: "96%–99.95%",
    metric2Label: "Verified offline line coverage across every venue workspace",
    metric3Val: "0 allocs",
    metric3Label: "Zero hidden heap allocations in core protocol and numeric crates",
    metric4Val: "15 targets",
    metric4Label: "Cross-compilation, Miri, ASan, and no_std CI verification matrix",

    homeProductsKicker: "PRODUCTS",
    homeProductsTitle: "A vertical software stack built from the wire up.",
    homeProductsSub: "Every layer is engineered to stand independently as a clean library or compose into production market-data systems and native client terminals.",

    prodCatData: "DATA & PROTOCOL SDKS",
    prodCatNet: "NETWORK PROTOCOL CORE",
    prodCatNum: "EXACT FINANCIAL NUMERICS",
    prodCatApp: "NATIVE MARKET TERMINAL",

    prodTideTitle: "TideSift",
    prodTideDesc: "Venue-native three-crate Rust SDKs (types, proto, client) for 11 perpetual and spot CLOB exchanges, paired with upcoming gap-audited Parquet historical market data.",
    prodTideB1: "Dedicated workspace per exchange with zero leaky generic abstractions",
    prodTideB2: "Unified sync/async HTTP and WebSocket transport via tidecurl-transport",
    prodTideB3: "Upcoming Parquet L2 orderbook, trade, funding, and OI datasets",
    prodTideLink: "Explore TideSift →",

    prodFulmarTitle: "Fulmar",
    prodFulmarDesc: "Pure Sans-I/O state-machine implementations of HTTP/1.1, HTTP/2, HTTP/3, and WebSocket with no sockets, clocks, or runtime coupling.",
    prodFulmarB1: "Shared http-semantics, uri-proto, h1/h2/h3-proto & websocket-proto crates",
    prodFulmarB2: "Runs across tokio, smol, compio, bare-metal no_std, WASM, and simulators",
    prodFulmarB3: "Panic-free hot paths with RFC 7692 permessage-deflate support",
    prodFulmarLink: "Explore Fulmar →",

    prodKaratTitle: "Karat",
    prodKaratDesc: "Compile-time-checked fixed-point arithmetic and arbitrary-width integers designed for financial engines and wire codecs where silent float rounding is unacceptable.",
    prodKaratB1: "Decimal<I, F, Repr> up to 308 digits with exact widening multiplication",
    prodKaratB2: "Scaled<D> preserving original wire precision and explicit RoundingMode",
    prodKaratB3: "const fn inline arithmetic with strictly independent std / alloc tiers",
    prodKaratLink: "Explore Karat →",

    prodCarryTitle: "Slate Carry",
    prodCarryDesc: "A native Apple application for monitoring cross-venue perpetual funding spreads, depth-adjusted carry costs, and isolated single-leg margin buffers.",
    prodCarryB1: "Glance, Peek, Research, and Mine workflows across macOS, iOS, iPadOS & watchOS",
    prodCarryB2: "Depth-aware sizing ($10k–$100k) with break-even and round-trip fee analysis",
    prodCarryB3: "Strictly read-only, non-custodial architecture backed by a pure Rust core",
    prodCarryLink: "Explore Slate Carry →",

    homeArchKicker: "ENGINEERING PRINCIPLES",
    homeArchTitle: "Designed for determinism, auditability, and long-term reliability.",
    homeArchSub: "We avoid brittle wrappers and opaque runtime dependencies in favor of small, verifiable building blocks.",

    pillar1Title: "Sans-I/O State Machines",
    pillar1Body: "Protocol parsing, framing, heartbeats, and request signing are isolated from I/O drivers. The exact same Rust core runs in production sockets, browser WASM, and deterministic test harnesses.",
    pillar2Title: "Compile-Time Correctness",
    pillar2Body: "Every crate enforces strict types, explicit rounding semantics, independent no_std/alloc/std feature tiers, and #![forbid(unsafe_code)] across the SDK surface.",
    pillar3Title: "Non-Custodial Separation",
    pillar3Body: "Clear operational boundaries between public market intelligence, open-source client protocols, and user-controlled credentials. Zero custody and zero hidden execution.",

    homeOsKicker: "OPEN SOURCE PORTFOLIO",
    homeOsTitle: "Transparent foundations, verified continuously in CI.",
    homeOsSub: "Our foundational protocol crates and exchange SDKs are developed in the open under permissive MIT / Apache-2.0 dual licensing.",
    homeOsAction: "Browse All 12 TideSift Repos",

    osThProject: "Project",
    osThOrg: "Organization",
    osThScope: "Scope",
    osThStandard: "Verification",
    osThLink: "Links",

    osRowTideScope: "11 venue SDKs + shared tidecurl core (Layer 0–2)",
    osRowTideStd: "96%–99.95% line coverage · Miri · 15 targets",
    osRowFulmarScope: "Sans-I/O HTTP/1.1, HTTP/2, HTTP/3 & WebSocket",
    osRowFulmarStd: "no_std / no-alloc core · pluggable drivers",
    osRowKaratScope: "Fixed-point Decimal, Scaled, Uint/Int numerics",
    osRowKaratStd: "const fn · independent std / alloc tiers",
    linkOverview: "Overview",

    homeCtaTitle: "Evaluating our infrastructure, datasets, or early access programs?",
    homeCtaBody: "Reach out to our engineering team for TideSift Market Data inquiries, Slate Carry beta access, or commercial licensing.",
    homeCtaPrimary: "Contact SlateTrade",
    homeCtaSecondary: "View Roadmap",

    // TideSift Product Page
    crumbProducts: "Products",
    tsHeroTitle: "Venue-native Rust exchange SDKs and normalized market data.",
    tsHeroSub: "TideSift provides dedicated three-crate Rust workspaces for 11 perpetual and spot CLOB exchanges—avoiding leaky lowest-common-denominator wrappers—plus an upcoming historical Parquet data service.",
    tsHeroBtnGithub: "View TideSift on GitHub",
    tsHeroBtnData: "Historical Market Data",

    specRepos: "Repositories",
    specReposVal: "12 public Rust workspaces",
    specArch: "Architecture",
    specArchVal: "Layer 0 (types) · 1 (proto) · 2 (client)",
    specCov: "Test Coverage",
    specCovVal: "96.0% – 99.95% offline line coverage",
    specSafety: "Memory Safety",
    specSafetyVal: "#![forbid(unsafe_code)] · Miri · ASan",
    specLicense: "License",
    specLicenseVal: "MIT / Apache-2.0",

    tsLayersKicker: "THREE-LAYER WORKSPACE STANDARD",
    tsLayersTitle: "One uniform crate layout across every venue.",
    tsLayersSub: "Every exchange repository follows the same strict separation of concerns so teams can adopt only wire models, pure protocol builders, or complete sync/async clients.",
    tsL0Title: "Layer 0 · <venue>-types",
    tsL0Body: "Strict wire models, enums, identifiers, and numeric types. Pure no_std + alloc with zero HTTP or runtime dependencies.",
    tsL1Title: "Layer 1 · <venue>-proto",
    tsL1Body: "Sans-I/O endpoint builders, WebSocket frame state machines, L2 book maintenance, rate-limit trackers, and pure-Rust request signers.",
    tsL2Title: "Layer 2 · <venue>-client",
    tsL2Body: "Ergonomic sync and async clients backed by tidecurl-transport (ureq, reqwest, tungstenite, tokio-tungstenite) with full wire replay tests.",

    tsMatrixKicker: "REPOSITORY MATRIX",
    tsMatrixTitle: "12 open-source Rust workspaces.",
    tsMatrixSub: "Filter by market category to inspect verified coverage, protocol capabilities, GitHub repositories, and crates.io packages.",
    filterAll: "All (12)",
    filterPerp: "Perp DEX (10)",
    filterSpot: "Spot CLOB (1)",
    filterCore: "Shared Core (1)",
    thRepo: "Repository",
    thVenue: "Venue",
    thCov: "Coverage",
    thCaps: "Capabilities & Scope",
    thLinks: "Links",
    linkGithub: "GitHub",
    linkCrates: "crates.io",

    tsDataKicker: "UPCOMING DATA PRODUCT",
    tsDataTitle: "TideSift Historical Market Data & Normalized Feeds",
    tsDataBody: "Gap-audited L2 orderbook snapshots, incremental deltas, trade ticks, funding rates, and open interest delivered in columnar Parquet format across next-generation Perp DEXs—ingested on our zero-allocation Rust feed architecture.",
    tsDataCta: "Inquire About Datasets",

    // Fulmar Product Page
    fmHeroTitle: "Sans-I/O HTTP/1.1, HTTP/2, HTTP/3 & WebSocket protocol cores.",
    fmHeroSub: "Fulmar implements modern network protocols as pure Rust state machines completely decoupled from sockets, timers, threads, and async executors—built for deterministic low-latency systems.",
    fmHeroBtnGithub: "View slatetrade/fulmar",
    fmHeroBtnContact: "Licensing & Support",

    fmSpecRepo: "Repository",
    fmSpecProto: "Protocols",
    fmSpecProtoVal: "HTTP/1.1 · HTTP/2 · HTTP/3 · WebSocket",
    fmSpecModel: "Execution Model",
    fmSpecModelVal: "Pure Sans-I/O state machines",
    fmSpecAlloc: "Runtime Footprint",
    fmSpecAllocVal: "no_std & no-alloc capable cores",
    fmSpecExt: "Extensions",
    fmSpecExtVal: "RFC 7692 permessage-deflate",

    fmCodeKicker: "STATE-MACHINE INTERFACE",
    fmCodeTitle: "Supply bytes, clock, and RNG. Keep full control over I/O.",
    fmCodeSub: "Because protocol state never owns a socket or spawns hidden tasks, the exact same core runs on tokio, smol, compio, io_uring, WebAssembly, and deterministic simulation harnesses.",

    fmCratesKicker: "WORKSPACE ARCHITECTURE",
    fmCratesTitle: "Modular protocol crates and optional drivers.",
    fmCratesSub: "Depend only on the exact protocol layer required by your runtime or embedded target.",
    fmThCrate: "Crate",
    fmThRole: "Responsibility",
    fmThTier: "Target Tier",
    fmC1Role: "Version-independent HTTP message, method, status, and header semantics",
    fmC2Role: "Zero-copy URI parsing, normalization, and resolution primitives",
    fmC3Role: "Streaming multipart/form-data encoder and parser state machine",
    fmC4Role: "HTTP/1.1, HTTP/2 (HPACK/streams), and HTTP/3 framing state machines",
    fmC5Role: "RFC 6455 WebSocket framing, masking, control frames, and RFC 7692 deflate",
    fmC6Role: "Optional pluggable async I/O drivers behind explicit feature flags",

    // Karat Product Page
    krHeroTitle: "Compile-time-checked exact financial numerics for Rust.",
    krHeroSub: "Karat provides a zero-allocation, no_std numeric foundation for trading engines, risk calculators, settlement pipelines, and protocol codecs where silent float precision loss cannot occur.",
    krHeroBtnGithub: "View slatetrade/karat",
    krHeroBtnContact: "Engineering Inquiry",

    krSpecRepo: "Repository",
    krSpecPrec: "Decimal Range",
    krSpecPrecVal: "Up to 308 exact decimal digits",
    krSpecConst: "Evaluation",
    krSpecConstVal: "const fn inline arithmetic",
    krSpecTiers: "Feature Tiers",
    krSpecTiersVal: "Independent core / alloc / std",
    krSpecRound: "Rounding",
    krSpecRoundVal: "Explicit RoundingMode (never silent)",

    krCodeKicker: "TYPE-LEVEL DIMENSIONS",
    krCodeTitle: "Precision encoded directly in the type system.",
    krCodeSub: "Operations that expand precision widen their output dimensions at compile time; narrowing requires an explicit RoundingMode.",

    krTypesKicker: "CORE NUMERIC TYPES",
    krTypesTitle: "Built for both hot-path arithmetic and wire fidelity.",
    krTypesSub: "Represent exact exchange prices, contract quantities, and arbitrary-width chain integers without unexpected heap allocations.",
    krThType: "Type",
    krThDesc: "Contract & Behavior",
    krThStorage: "Storage Model",
    krT1Desc: "Fixed-point exact decimal with compile-time integer/fractional digit bounds up to 308 digits",
    krT1Store: "Inline native integer or limb array",
    krT2Desc: "Wire-precision scaled decimal preserving trailing zeros and exchange tick formatting",
    krT2Store: "Inline wrapper over Decimal",
    krT3Desc: "Arbitrary-width unsigned and signed integers for on-chain amounts, nonces, and balances",
    krT3Store: "Inline limb or off-stack alloc",
    krT4Desc: "Type-checked non-zero numeric wrappers preventing division-by-zero panics at compile time",
    krT4Store: "Zero-cost niche-optimized wrapper",

    // Slate Carry Product Page
    scHeroTitle: "Perpetual carry & funding intelligence for Apple platforms.",
    scHeroSub: "Slate Carry is a native macOS, iOS, iPadOS, and watchOS terminal that surfaces cross-venue perpetual funding spreads, depth-adjusted break-even costs, and single-leg margin buffers—backed by a pure Rust core and zero custody.",
    scHeroBtnBeta: "Request Early Access",
    scHeroBtnSdk: "Powered by TideSift",

    scSpecPlatforms: "Platforms",
    scSpecPlatformsVal: "macOS · iOS · iPadOS · watchOS",
    scSpecCore: "Engine Core",
    scSpecCoreVal: "Pure Rust (TideSift · Fulmar · Karat)",
    scSpecCustody: "Custody Model",
    scSpecCustodyVal: "Strictly read-only · non-custodial",
    scSpecStatus: "Release Stage",
    scSpecStatusVal: "Private Early Access",

    scPreviewKicker: "INTERFACE SURFACES",
    scPreviewTitle: "One numeric contract from menu bar glance to full research.",
    scPreviewSub: "Switch between the four core workflows below. Preview automatically matches your current Light / Dark theme setting.",
    tabGlance: "Glance",
    tabPeek: "Peek",
    tabResearch: "Research",
    tabMine: "Mine",
    surfaceCaptions: {
      glance: "Glance — Hardware notch wings, detachable floating pills, and side rail with zero focus stealing.",
      peek: "Peek — Expanded By Asset & By Venue opportunity matrix with 7D sparklines and instant pin controls.",
      research: "Research — Cross-venue leg sizing ($10k–$100k), spread/basis/price history, round-trip fees, and book depth.",
      mine: "Mine — Tracked delta-neutral carry positions with isolated single-leg margin buffer alerts."
    },
    stageDisclaimer: "Native macOS preview · illustrative sample data · read-only",

    scCapKicker: "CAPABILITIES",
    scCapTitle: "Engineered for active multi-venue desks and independent traders.",
    scCap1Title: "Notch, Menu Bar & Detachable Pills",
    scCap1Body: "Pin live carry spreads to the MacBook notch or detach individual pairs into floating pills and vertical rails without interrupting active workflows.",
    scCap2Title: "Depth & Cost-Aware Carry",
    scCap2Body: "Evaluate real net yield across $10k–$100k sizing tiers with 7D/30D averages, estimated round-trip fees, book depth ratios, and break-even hours.",
    scCap3Title: "Single-Leg Margin Alerts",
    scCap3Body: "Track delta-neutral hedges in Mine with isolated single-leg buffer warnings and freshness indicators synced across macOS, iOS, and Apple Watch.",
    scCap4Title: "Local-First Security Boundary",
    scCap4Body: "Zero custody, zero withdrawal permissions, and zero server-side key storage. Read-only monitoring keeps local credentials protected in Apple Keychain.",

    scBetaTitle: "Request Slate Carry Early Access",
    scBetaBody: "Leave your email for macOS TestFlight / direct beta invitations and release notes. No marketing spam.",

    // Company Page
    coHeroTitle: "Building verifiable software for electronic markets.",
    coHeroSub: "SlateTrade is developed by Slate Software Limited. We build open-source protocol engines, venue-native Rust SDKs, normalized historical datasets, and native trading intelligence software.",

    coSpecEntity: "Operating Entity",
    coSpecEntityVal: "Slate Software Limited",
    coSpecFocus: "Core Domain",
    coSpecFocusVal: "Trading Infrastructure & Market Data",
    coSpecStack: "Primary Stack",
    coSpecStackVal: "Rust · Native Apple (Swift)",
    coSpecContact: "Direct Email",

    coRoadKicker: "DELIVERY ROADMAP",
    coRoadTitle: "Shipping methodically, layer by layer.",
    coRoadSub: "Protocol correctness and test coverage come before client distribution and institutional data pipelines.",
    road1Title: "Open-Source Foundation",
    road1I1: "11 Perp & Spot CLOB Rust SDKs (Layer 0–2)",
    road1I2: "tidecurl shared utilities & unified transport",
    road1I3: "96%–99.95% offline line coverage, Miri & 15 CI targets",
    road1I4: "Public Fulmar & Karat Rust workspaces",
    road2Title: "Beta & Market Data Pipeline",
    road2I1: "Slate Carry macOS early access & TestFlight beta",
    road2I2: "24/7 Parquet L2 orderbook, funding & OI archival pipeline",
    road2I3: "Zero-allocation selective JSON codec integration",
    road2I4: "Expanded CEX and official US equities venue adapters",
    road3Title: "Universal & Institutional",
    road3I1: "Universal Apple release (Mac, iPhone, iPad, Watch)",
    road3I2: "TideSift Historical Parquet & Replay API",
    road3I3: "Self-hostable zero-allocation feed node licensing",
    road3I4: "Cross-language Python, WebAssembly & Swift bindings",

    coContactKicker: "CONTACT & INQUIRIES",
    coContactTitle: "Get in touch with SlateTrade.",
    coContactSub: "Use the form below to compose a pre-addressed inquiry or email our team directly.",
    coCh1Title: "Early Access & Beta",
    coCh1Body: "Slate Carry macOS/iOS invitations and release updates.",
    coCh2Title: "Market Data & Licensing",
    coCh2Body: "TideSift historical Parquet datasets and Fulmar/feed licensing.",
    coCh3Title: "Open Source & Security",
    coCh3Body: "Protocol questions, venue adapters, and responsible security reports.",

    formPlaceholder: "name@company.com",
    formBtn: "Compose Inquiry",
    formDirect: "Direct email:",
    formCopy: "Copy address",
    formCopied: "Copied",
    formErr: "Please enter a valid email address.",
    formOkPrefix: "Ready — open your email client pre-addressed for",
    formMailLink: "Open mail draft",

    // 404 Page
    notFoundKicker: "ERROR 404",
    notFoundTitle: "Page not found.",
    notFoundBody: "The path you requested does not exist on SlateTrade. Use the links below to navigate to our homepage or product documentation.",
    notFoundHome: "Return to Homepage"
  },

  zh: {
    pages: {
      home: {
        title: "SlateTrade — 面向现代电子市场的确定性交易基础设施",
        desc: "SlateTrade 打造开源 Rust 网络协议内核、编译期精确金融数值库、原生交易所 SDK、标准化历史行情数据与原生金融终端。由 Slate Software Limited 出品。"
      },
      tidesift: {
        title: "TideSift — 原生 Rust 交易所 SDK 与历史行情数据 | SlateTrade",
        desc: "11 家永续与现货 CLOB 交易所的开源 Sans-I/O Rust 三层 SDK、共享 tidecurl 传输层、96%–99.95% 测试覆盖率及即将推出的 Parquet 历史数据。"
      },
      fulmar: {
        title: "Fulmar — Sans-I/O HTTP/1.1、HTTP/2、HTTP/3 与 WebSocket 协议族 | SlateTrade",
        desc: "纯 Rust 状态机实现的 HTTP/1.1、HTTP/2、HTTP/3 与 WebSocket 协议核心，零 Socket 耦合、零隐藏堆分配，支持任意异步运行时。"
      },
      karat: {
        title: "Karat — 编译期校验的精确金融数值库 | SlateTrade",
        desc: "面向金融引擎与协议编解码的零分配 no_std Rust 数值底座，提供最高 308 位 Decimal<I, F, Repr>、Scaled<D> 与任意位宽整数。"
      },
      "slate-carry": {
        title: "Slate Carry — Apple 原生永续资金费率与套利终端 | SlateTrade",
        desc: "面向 macOS、iOS、iPadOS 与 watchOS 的只读、零托管跨所资金费率与套利分析终端，底层由纯 Rust 核心驱动。"
      },
      company: {
        title: "公司、路线图与联系我们 | SlateTrade",
        desc: "关于 SlateTrade 与 Slate Software Limited：工程原则、产品路线图、开源承诺与商务/内测联系渠道。"
      },
      "not-found": {
        title: "页面未找到 | SlateTrade",
        desc: "你访问的 SlateTrade 页面不存在。"
      }
    },

    // Shared Header & Mega-Menu
    navProducts: "产品",
    navArch: "技术架构",
    navOpenSource: "开源生态",
    navCompany: "公司",
    navContact: "联系我们",

    megaColData: "行情数据与交易所 SDK",
    megaColInfra: "底层系统基础设施",
    megaColApps: "终端应用产品",

    megaTideSdkTitle: "TideSift SDK",
    megaTideSdkDesc: "11 家交易所原生 Sans-I/O Rust 工作区与共享 tidecurl 传输层。",
    megaTideDataTitle: "TideSift 历史行情数据",
    megaTideDataDesc: "缺口审计的 L2 订单簿、逐笔成交、资金费率与持仓量 Parquet 数据。",
    megaFulmarTitle: "Fulmar",
    megaFulmarDesc: "Sans-I/O HTTP/1.1、HTTP/2、HTTP/3 与 WebSocket 协议状态机。",
    megaKaratTitle: "Karat",
    megaKaratDesc: "最高 308 位编译期校验精确金融定点数与任意位宽整数库。",
    megaCarryTitle: "Slate Carry",
    megaCarryDesc: "Apple 原生跨所永续资金费率与套利监控终端。",
    megaFooterLead: "由 Slate Software Limited 基于 Rust 构建的模块化交易技术栈。",
    megaFooterAll: "查看全部产品 →",

    badgeOpenSource: "开源",
    badgeUpcoming: "即将推出",
    badgeEarlyAccess: "早期内测",
    badgeShipped: "已发布",
    badgeInProgress: "进行中",
    badgePlanned: "规划中",

    // Shared Footer
    footerBrandDesc: "面向电子市场的确定性交易基础设施、开源网络协议引擎、历史行情管线与原生金融软件。",
    footerColProducts: "产品矩阵",
    footerColResources: "开源仓库",
    footerColCompany: "公司与支持",
    footerLinkCompany: "关于与路线图",
    footerLinkContact: "商务与内测联系",
    footerLinkArch: "四层技术架构",
    footerCopy: "© 2026 Slate Software Limited. 保留所有权利。",
    footerRegion: "纯 Rust 构建 · 严格非托管软件",
    footerDisclaimer: "免责声明：SlateTrade、Slate Carry、Fulmar、Karat 及 TideSift 开源 SDK 均为按“现状（as is）”与“可用（as available）”提供的独立软件工具，仅用于信息展示、数据分析与软件开发。本网站任何内容均不构成金融、投资、交易、法律或税务建议。数字资产、永续合约及衍生品交易具有极高亏损风险。所有第三方交易所名称与商标归其各自所有者所有，不代表任何合作或背书关系。",

    // Homepage
    homeKicker: "交易基础设施与专业金融软件",
    homeHeroTitle: "面向现代电子市场的确定性交易基础设施。",
    homeHeroLead: "SlateTrade 专注于打造开源 Rust 网络协议内核、编译期精确金融数值库、交易所原生 SDK、标准化历史行情管线以及原生多端市场终端。",
    homeHeroCtaPrimary: "探索产品矩阵",
    homeHeroCtaSecondary: "GitHub 开源组织",

    stackHeadLeft: "四层技术栈",
    stackHeadRight: "独立可组合架构",
    stackL3Id: "LAYER 03",
    stackL3Name: "Slate Carry",
    stackL3Desc: "Apple 原生永续资金费率与套利监控终端",
    stackL2Id: "LAYER 02",
    stackL2Name: "TideSift",
    stackL2Desc: "11 家原生 Rust 交易所 SDK、统一传输层与 Parquet 行情",
    stackL1Id: "LAYER 01",
    stackL1Name: "Fulmar",
    stackL1Desc: "Sans-I/O HTTP/1.1、HTTP/2、HTTP/3 与 WebSocket 状态机",
    stackL0Id: "LAYER 00",
    stackL0Name: "Karat",
    stackL0Desc: "编译期校验的精确金融定点数与大整数内核（no_std）",

    metric1Val: "12",
    metric1Label: "TideSift 开源 Rust 仓库（tidecurl 核心 + 11 家交易所 SDK）",
    metric2Val: "96%–99.95%",
    metric2Label: "全部交易所工作区实测离线代码行覆盖率",
    metric3Val: "0 allocs",
    metric3Label: "核心协议状态机与金融数值热路径零隐藏堆分配",
    metric4Val: "15 targets",
    metric4Label: "跨平台编译、Miri、ASan 与 no_std 持续集成验证矩阵",

    homeProductsKicker: "产品矩阵",
    homeProductsTitle: "从底层线协议到原生终端的垂直软件栈。",
    homeProductsSub: "每一层既可作为独立库直接集成到现有交易系统中，也可无缝组合成生产级行情基础设施与客户端产品。",

    prodCatData: "行情数据与交易所 SDK",
    prodCatNet: "底层网络协议内核",
    prodCatNum: "精确金融数值底座",
    prodCatApp: "原生市场终端应用",

    prodTideTitle: "TideSift",
    prodTideDesc: "为 11 家永续与现货 CLOB 交易所打造的原生三层 Rust SDK（types · proto · client），并配套即将上线的缺口审计 Parquet 历史行情数据。",
    prodTideB1: "每家交易所独立维护工作区，拒绝牺牲协议细节的粗糙统一壳",
    prodTideB2: "通过 tidecurl-transport 统一接入同步与异步 HTTP / WebSocket 传输",
    prodTideB3: "即将推出 L2 盘口、成交、资金费率与持仓量历史 Parquet 数据集",
    prodTideLink: "了解 TideSift →",

    prodFulmarTitle: "Fulmar",
    prodFulmarDesc: "纯 Sans-I/O 状态机实现的 HTTP/1.1、HTTP/2、HTTP/3 与 WebSocket 协议家族，不绑定 Socket、时钟与异步运行时。",
    prodFulmarB1: "模块化拆分 http-semantics、uri-proto、h1/h2/h3-proto 与 websocket-proto",
    prodFulmarB2: "同一核心可运行于 tokio、smol、compio、no_std、WASM 及确定性仿真测试",
    prodFulmarB3: "无 panic 热路径设计，完整支持 RFC 7692 permessage-deflate 压缩",
    prodFulmarLink: "了解 Fulmar →",

    prodKaratTitle: "Karat",
    prodKaratDesc: "面向撮合引擎、风控核算与线协议编解码的编译期定点数与任意位宽整数库，杜绝浮点数静默舍入误差。",
    prodKaratB1: "最高 308 位 Decimal<I, F, Repr>，乘法自动在类型层扩宽精度",
    prodKaratB2: "Scaled<D> 完整保留交易所线协议精度，并强制显式指定 RoundingMode",
    prodKaratB3: "支持 const fn 内联运算，严格区分独立 core / alloc / std 特性层级",
    prodKaratLink: "了解 Karat →",

    prodCarryTitle: "Slate Carry",
    prodCarryDesc: "面向 Apple 生态的原生跨所永续资金费率与套利监控终端，提供计入深度的真实套利测算与单腿保证金缓冲预警。",
    prodCarryB1: "覆盖 macOS、iOS、iPadOS 与 watchOS 的 Glance / Peek / Research / Mine 流程",
    prodCarryB2: "支持 $10k–$100k 分档深度测算、往返费率与回本周期（BE）计算",
    prodCarryB3: "纯 Rust 核心驱动，坚持严格只读与零托管安全边界",
    prodCarryLink: "了解 Slate Carry →",

    homeArchKicker: "工程原则",
    homeArchTitle: "以确定性、可审计性与长期稳定性为核心标准。",
    homeArchSub: "我们摒弃脆弱的黑盒封装与隐式运行时依赖，坚持构建边界清晰、可严格验证的基础设施组件。",

    pillar1Title: "Sans-I/O 协议解耦",
    pillar1Body: "协议解析、分帧、心跳守护与请求签名完全独立于底层 I/O 驱动。同一份 Rust 核心代码可直接复用于实盘 Socket、浏览器 WASM 与确定性回放仿真。",
    pillar2Title: "编译期正确性约束",
    pillar2Body: "通过严格类型系统、显式舍入策略、独立 no_std / alloc / std 特性分级以及 SDK 全线 #![forbid(unsafe_code)]，把错误拦截在编译阶段。",
    pillar3Title: "非托管安全边界",
    pillar3Body: "在行情分析终端、开源客户端协议与用户自有凭证之间建立明确隔离。零托管、零提币权限、无隐蔽自动下单逻辑。",

    homeOsKicker: "开源生态总览",
    homeOsTitle: "核心基础层全面开源，并由 CI 持续验证。",
    homeOsSub: "我们的底层网络协议库、精确数值库与交易所 SDK 均采用宽松的 MIT / Apache-2.0 双协议开源。",
    homeOsAction: "查看全部 12 个 TideSift 仓库",

    osThProject: "项目",
    osThOrg: "所属组织",
    osThScope: "覆盖范围",
    osThStandard: "质量验证标准",
    osThLink: "链接",

    osRowTideScope: "11 家交易所原生 SDK + 共享 tidecurl 核心（Layer 0–2）",
    osRowTideStd: "96%–99.95% 离线行覆盖率 · Miri · 15 目标平台",
    osRowFulmarScope: "Sans-I/O HTTP/1.1、HTTP/2、HTTP/3 与 WebSocket 协议族",
    osRowFulmarStd: "no_std / no-alloc 协议核心 · 可插拔异步驱动",
    osRowKaratScope: "定点数 Decimal、Scaled 与任意位宽 Uint/Int",
    osRowKaratStd: "const fn 内联运算 · 独立 std / alloc 特性层级",
    linkOverview: "产品概览",

    homeCtaTitle: "正在评估我们的基础设施、历史数据集或内测计划？",
    homeCtaBody: "欢迎直接联系工程团队，咨询 TideSift 历史行情数据、Slate Carry 内测资格或商业授权方案。",
    homeCtaPrimary: "联系 SlateTrade",
    homeCtaSecondary: "查看路线图",

    // TideSift Product Page
    crumbProducts: "产品",
    tsHeroTitle: "交易所原生 Rust SDK 与标准化历史行情数据。",
    tsHeroSub: "TideSift 为 11 家永续与现货 CLOB 交易所维护独立的三层 Rust SDK 工作区（拒绝粗糙通用封装），并正在建设缺口审计的 Parquet 历史行情服务。",
    tsHeroBtnGithub: "访问 TideSift GitHub",
    tsHeroBtnData: "了解历史行情数据",

    specRepos: "开源仓库",
    specReposVal: "12 个独立 Rust 工作区",
    specArch: "分层架构",
    specArchVal: "Layer 0 (types) · 1 (proto) · 2 (client)",
    specCov: "测试覆盖率",
    specCovVal: "96.0% – 99.95% 离线行覆盖率",
    specSafety: "内存安全",
    specSafetyVal: "#![forbid(unsafe_code)] · Miri · ASan",
    specLicense: "开源协议",
    specLicenseVal: "MIT / Apache-2.0",

    tsLayersKicker: "三层工作区规范",
    tsLayersTitle: "所有交易所遵循统一的 Crate 分层标准。",
    tsLayersSub: "每家交易所仓库都保持一致的职责边界，团队可按需只引入线协议类型、纯协议构造器或完整的同步/异步客户端。",
    tsL0Title: "Layer 0 · <venue>-types",
    tsL0Body: "严格的线协议数据结构、枚举、标识符与数值类型；纯 no_std + alloc，零 HTTP 与异步运行时依赖。",
    tsL1Title: "Layer 1 · <venue>-proto",
    tsL1Body: "Sans-I/O 接口请求构造器、WebSocket 分帧状态机、L2 盘口维护、限流追踪与纯 Rust 签名实现。",
    tsL2Title: "Layer 2 · <venue>-client",
    tsL2Body: "基于 tidecurl-transport（ureq、reqwest、tungstenite、tokio-tungstenite）的同步/异步客户端与完整线协议回放测试。",

    tsMatrixKicker: "开源仓库矩阵",
    tsMatrixTitle: "12 个开源 Rust 工作区一览。",
    tsMatrixSub: "按市场类型筛选，查看各交易所 SDK 的实测行覆盖率、协议能力与 GitHub / crates.io 链接。",
    filterAll: "全部 (12)",
    filterPerp: "永续 DEX (10)",
    filterSpot: "现货 CLOB (1)",
    filterCore: "共享底座 (1)",
    thRepo: "仓库",
    thVenue: "交易所 / 定位",
    thCov: "覆盖率",
    thCaps: "协议能力与范围",
    thLinks: "链接",
    linkGithub: "GitHub",
    linkCrates: "crates.io",

    tsDataKicker: "即将推出的数据产品",
    tsDataTitle: "TideSift 历史行情数据与标准化订阅流",
    tsDataBody: "面向新一代永续 DEX 的缺口审计 L2 盘口快照、增量更新、逐笔成交、资金费率与持仓量数据，以列式 Parquet 格式交付，由零分配 Rust 采集栈持续归档。",
    tsDataCta: "咨询数据集与内测",

    // Fulmar Product Page
    fmHeroTitle: "Sans-I/O HTTP/1.1、HTTP/2、HTTP/3 与 WebSocket 协议内核。",
    fmHeroSub: "Fulmar 将现代网络协议实现为与 Socket、时钟、线程和异步执行器完全解耦的纯 Rust 状态机，专为确定性、低延迟交易与行情系统打造。",
    fmHeroBtnGithub: "查看 slatetrade/fulmar",
    fmHeroBtnContact: "授权与技术咨询",

    fmSpecRepo: "代码仓库",
    fmSpecProto: "支持协议",
    fmSpecProtoVal: "HTTP/1.1 · HTTP/2 · HTTP/3 · WebSocket",
    fmSpecModel: "执行模型",
    fmSpecModelVal: "纯 Sans-I/O 状态机",
    fmSpecAlloc: "运行开销",
    fmSpecAllocVal: "核心支持 no_std 与 no-alloc",
    fmSpecExt: "协议扩展",
    fmSpecExtVal: "RFC 7692 permessage-deflate",

    fmCodeKicker: "状态机接口",
    fmCodeTitle: "只喂入字节、时钟与随机数，完全掌控底层 I/O。",
    fmCodeSub: "协议状态机本身不持有 Socket、不派生后台任务，同一份核心可无缝运行在 tokio、smol、compio、io_uring、WebAssembly 与确定性仿真测试中。",

    fmCratesKicker: "工作区模块划分",
    fmCratesTitle: "细粒度协议 Crate 与可选异步驱动。",
    fmCratesSub: "根据你的运行时与部署目标，仅引入所需的协议层级。",
    fmThCrate: "Crate 模块",
    fmThRole: "核心职责",
    fmThTier: "适用环境",
    fmC1Role: "跨版本无关的 HTTP 报文、方法、状态码与请求头语义模型",
    fmC2Role: "零拷贝 URI 解析、规范化与相对路径拼接原语",
    fmC3Role: "流式 multipart/form-data 编码与解析状态机",
    fmC4Role: "HTTP/1.1、HTTP/2（HPACK/流控）与 HTTP/3 分帧状态机",
    fmC5Role: "RFC 6455 WebSocket 分帧、掩码、控制帧与 RFC 7692 压缩扩展",
    fmC6Role: "置于独立 feature flag 之后的可插拔异步 I/O 驱动层",

    // Karat Product Page
    krHeroTitle: "面向 Rust 的编译期精确金融数值库。",
    krHeroSub: "Karat 为交易引擎、风控核算、结算管线与协议编解码提供零分配 no_std 数值基础，彻底消除浮点数静默精度丢失与隐式堆分配风险。",
    krHeroBtnGithub: "查看 slatetrade/karat",
    krHeroBtnContact: "工程与合作咨询",

    krSpecRepo: "代码仓库",
    krSpecPrec: "定点精度范围",
    krSpecPrecVal: "最高支持 308 位十进制精确小数",
    krSpecConst: "编译期能力",
    krSpecConstVal: "const fn 内联运算",
    krSpecTiers: "特性分级",
    krSpecTiersVal: "独立 core / alloc / std",
    krSpecRound: "舍入策略",
    krSpecRoundVal: "显式 RoundingMode（绝不静默截断）",

    krCodeKicker: "类型级精度约束",
    krCodeTitle: "在类型系统中直接编码整数与小数位宽。",
    krCodeSub: "会产生位宽增长的精确乘法会在编译期自动扩展输出类型；任何精度收缩都必须显式传入 RoundingMode。",

    krTypesKicker: "核心数值类型",
    krTypesTitle: "兼顾撮合热路径性能与线协议精度还原。",
    krTypesSub: "无需隐式堆分配即可精确表示交易所价格、合约数量与链上大整数。",
    krThType: "数值类型",
    krThDesc: "语义契约与行为",
    krThStorage: "存储布局",
    krT1Desc: "编译期定界的高精度定点数，支持最高 308 位精确十进制运算",
    krT1Store: "内联原生整数或 Limb 数组",
    krT2Desc: "保留原始线协议尾随零与最小跳动精度（tick）的定标小数",
    krT2Store: "Decimal 零开销封装",
    krT3Desc: "面向链上资产数量、Nonce 与余额的任意位宽无符号/有符号整数",
    krT3Store: "内联 Limb 或独立堆存储",
    krT4Desc: "编译期非零数值包装类型，从类型层面消除除零 panic 风险",
    krT4Store: "零成本 Niche 优化布局",

    // Slate Carry Product Page
    scHeroTitle: "Apple 生态原生永续资金费率与套利终端。",
    scHeroSub: "Slate Carry 覆盖 macOS、iOS、iPadOS 与 watchOS，直接在系统原生界面中呈现跨所永续资金费差、计入深度的真实回本周期与单腿保证金缓冲预警，由纯 Rust 核心驱动且严格非托管。",
    scHeroBtnBeta: "申请早期内测",
    scHeroBtnSdk: "了解底层 TideSift",

    scSpecPlatforms: "支持平台",
    scSpecPlatformsVal: "macOS · iOS · iPadOS · watchOS",
    scSpecCore: "底层核心",
    scSpecCoreVal: "纯 Rust（TideSift · Fulmar · Karat）",
    scSpecCustody: "托管边界",
    scSpecCustodyVal: "严格只读 · 零托管",
    scSpecStatus: "发布阶段",
    scSpecStatusVal: "定向早期内测",

    scPreviewKicker: "界面工作流预览",
    scPreviewTitle: "从菜单栏一眼扫视到深度研判，共享同一套数值口径。",
    scPreviewSub: "切换下方四个核心界面查看实机预览；画面会自动随你当前的浅色 / 深色主题同步切换。",
    tabGlance: "Glance · 概览",
    tabPeek: "Peek · 展开矩阵",
    tabResearch: "Research · 深度研判",
    tabMine: "Mine · 持仓预警",
    surfaceCaptions: {
      glance: "Glance — 贴合硬件刘海双翼、可拆离浮动胶囊与纵向侧栏，不抢占其他应用焦点。",
      peek: "Peek — 展开的 By Asset / By Venue 机会矩阵，内置 7 日迷你趋势与一键固定控制。",
      research: "Research — 跨所双腿资金规模测算（$10k–$100k）、费差/基差/价格曲线、往返费用与盘口深度。",
      mine: "Mine — 追踪中的 Delta 中性套利持仓，优先突出单腿保证金缓冲预警与数据新鲜度状态。"
    },
    stageDisclaimer: "macOS 原生界面预览 · 本地示意数据 · 严格只读",

    scCapKicker: "核心能力",
    scCapTitle: "为跨所交易台与独立交易者设计的桌面级工具。",
    scCap1Title: "刘海、菜单栏与可拆离胶囊",
    scCap1Body: "常驻 MacBook 刘海或系统菜单栏，可将重点关注的交易对拆离为横排胶囊或侧栏，随时扫视而不打断当前工作流。",
    scCap2Title: "计入费用与盘口深度的真实套利",
    scCap2Body: "按每腿 $10k–$100k 资金规模测算 7D/30D 均值、双边手续费、盘口深度占比与真实回本时长（BE）。",
    scCap3Title: "单腿保证金缓冲预警",
    scCap3Body: "在 Mine 视图集中监控对冲持仓，对单腿保证金逼近阈值与数据过期状态分级提醒，联动 macOS、iOS 与 Apple Watch。",
    scCap4Title: "本地优先与非托管边界",
    scCap4Body: "不索取提币权限、不上传私钥、不做诱导式下单；所有本地配置与只读凭证仅存放在系统 Keychain 中。",

    scBetaTitle: "申请 Slate Carry 早期内测",
    scBetaBody: "留下邮箱即可获取 macOS TestFlight / 直装内测邀请与版本更新通知，无任何营销打扰。",

    // Company Page
    coHeroTitle: "为电子市场构建可验证的确定性软件。",
    coHeroSub: "SlateTrade 由 Slate Software Limited 运营开发，专注于开源网络协议内核、交易所原生 Rust SDK、标准化历史行情数据与原生金融终端产品。",

    coSpecEntity: "运营主体",
    coSpecEntityVal: "Slate Software Limited",
    coSpecFocus: "核心方向",
    coSpecFocusVal: "交易基础设施与市场数据",
    coSpecStack: "技术栈",
    coSpecStackVal: "Rust · 原生 Apple (Swift)",
    coSpecContact: "直连邮箱",

    coRoadKicker: "产品路线图",
    coRoadTitle: "分层推进，稳步交付。",
    coRoadSub: "先夯实协议正确性与测试覆盖率，再推进客户端发布与机构级数据服务。",
    road1Title: "开源协议基础层",
    road1I1: "11 家永续与现货 CLOB Rust SDK（Layer 0–2）",
    road1I2: "tidecurl 共享工具库与统一传输适配层",
    road1I3: "96%–99.95% 离线行覆盖率、Miri 与 15 目标 CI 矩阵",
    road1I4: "Fulmar 与 Karat 开源 Rust 工作区",
    road2Title: "客户端内测与行情归档",
    road2I1: "Slate Carry macOS 早期内测与 TestFlight 渠道",
    road2I2: "7×24 Parquet L2 盘口、资金费率与持仓量采集归档",
    road2I3: "零分配按需 JSON 编解码管线集成",
    road2I4: "扩展主流 CEX 与合规美股接口适配器",
    road3Title: "全平台发布与机构授权",
    road3I1: "Apple 全平台正式版（Mac、iPhone、iPad、Watch）",
    road3I2: "TideSift 历史 Parquet 数据集与回放 API",
    road3I3: "支持自部署的零分配行情订阅节点商业授权",
    road3I4: "Python、WebAssembly 与 Swift 跨语言绑定",

    coContactKicker: "联系与合作",
    coContactTitle: "联系 SlateTrade 团队。",
    coContactSub: "通过下方表单生成预填邮件，或直接发送邮件至我们的官方联系邮箱。",
    coCh1Title: "早期内测申请",
    coCh1Body: "Slate Carry macOS / iOS 内测邀请与更新通知。",
    coCh2Title: "行情数据与授权",
    coCh2Body: "TideSift Parquet 历史数据集与 Fulmar 商业授权咨询。",
    coCh3Title: "开源与安全反馈",
    coCh3Body: "交易所协议问题、适配建议与负责任的安全漏洞披露。",

    formPlaceholder: "name@company.com",
    formBtn: "生成联系邮件",
    formDirect: "直连邮箱：",
    formCopy: "复制邮箱",
    formCopied: "已复制",
    formErr: "请输入有效的电子邮箱地址。",
    formOkPrefix: "已准备就绪 — 点击下方按钮打开预填邮件：",
    formMailLink: "打开邮件草稿",

    // 404 Page
    notFoundKicker: "错误 404",
    notFoundTitle: "未找到该页面。",
    notFoundBody: "你访问的路径在 SlateTrade 官网中不存在，请通过下方链接返回首页或查看各产品页面。",
    notFoundHome: "返回首页"
  }
};

const state = {
  theme: document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light",
  lang: "en",
  filter: "all",
  surface: "glance"
};

function getPageId() {
  return document.body.getAttribute("data-page") || "home";
}

function getDict() {
  return I18N[state.lang] || I18N.en;
}

function updateThemeUI() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", state.theme === "dark" ? "#0B0D11" : "#FFFFFF");
  }
  const sun = document.querySelector("#theme-toggle .icon-sun");
  const moon = document.querySelector("#theme-toggle .icon-moon");
  const toggleBtn = document.getElementById("theme-toggle");
  if (sun && moon) {
    // Show moon in light mode (click to switch to dark), sun in dark mode (click to switch to light)
    sun.style.display = state.theme === "dark" ? "block" : "none";
    moon.style.display = state.theme === "dark" ? "none" : "block";
  }
  if (toggleBtn) {
    toggleBtn.setAttribute(
      "aria-label",
      state.theme === "dark"
        ? (state.lang === "zh" ? "切换到浅色模式" : "Switch to light mode")
        : (state.lang === "zh" ? "切换到深色模式" : "Switch to dark mode")
    );
  }
  updateCarryPreview();
}

function updateCarryPreview() {
  const stage = document.getElementById("carry-stage");
  if (!stage) return;

  const imgs = stage.querySelectorAll(".carry-viewport img");
  imgs.forEach((img) => {
    const match =
      img.getAttribute("data-surface") === state.surface &&
      img.getAttribute("data-variant") === state.theme;
    img.classList.toggle("active", match);
  });

  stage.querySelectorAll(".surface-tab").forEach((btn) => {
    const active = btn.getAttribute("data-surface") === state.surface;
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });

  const captionEl = document.getElementById("carry-caption");
  const dict = getDict();
  if (captionEl && dict.surfaceCaptions) {
    captionEl.textContent = dict.surfaceCaptions[state.surface] || "";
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
      const tagsHtml = sdk.tags
        .map((t) => `<span class="badge badge-neutral">${t}</span>`)
        .join("");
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
            <div style="margin-bottom:8px;">${desc}</div>
            <div class="td-tags">${tagsHtml}</div>
          </td>
          <td>
            <div class="td-links">
              <a href="https://github.com/tidesift/${sdk.name}" target="_blank" rel="noopener noreferrer">${dict.linkGithub} ↗</a>
              <a href="${crateUrl}" target="_blank" rel="noopener noreferrer">${dict.linkCrates}</a>
            </div>
          </td>
        </tr>`;
    })
    .join("");
}

function applyI18n() {
  const dict = getDict();
  const pageId = getPageId();
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";

  const pageMeta = dict.pages && dict.pages[pageId];
  if (pageMeta) {
    document.title = pageMeta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", pageMeta.desc);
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

function initMegaMenu() {
  const navItem = document.getElementById("products-nav-item");
  const trigger = document.getElementById("products-trigger");
  const menu = document.getElementById("products-mega-menu");
  if (!navItem || !trigger || !menu) return;

  let closeTimer = null;

  const openMenu = () => {
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
    }
    menu.classList.add("open");
    trigger.setAttribute("aria-expanded", "true");
  };

  const closeMenu = () => {
    menu.classList.remove("open");
    trigger.setAttribute("aria-expanded", "false");
  };

  const scheduleClose = () => {
    closeTimer = setTimeout(closeMenu, 140);
  };

  navItem.addEventListener("mouseenter", openMenu);
  navItem.addEventListener("mouseleave", scheduleClose);

  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    if (menu.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  document.addEventListener("click", (e) => {
    if (!navItem.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenu();
    }
  });

  menu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", closeMenu);
  });
}

function initMobileDrawer() {
  const btn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!btn || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  };

  btn.addEventListener("click", () => {
    setOpen(!drawer.classList.contains("open"));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-tab");
  if (!buttons.length) return;
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.getAttribute("data-filter") || "all";
      buttons.forEach((b) =>
        b.setAttribute("aria-pressed", b === btn ? "true" : "false")
      );
      renderSdkTable();
    });
  });
}

function initCarryTabs() {
  const tabs = document.querySelectorAll(".surface-tab");
  if (!tabs.length) return;
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.surface = tab.getAttribute("data-surface") || "glance";
      updateCarryPreview();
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
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      status.classList.remove("error");

      if (!valid) {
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
      const dict = getDict();
      try {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        btn.textContent = dict.formCopied;
        setTimeout(() => {
          btn.textContent = getDict().formCopy;
        }, 1800);
      } catch (_) {
        window.location.href = `mailto:${CONTACT_EMAIL}`;
      }
    });
  });
}

function init() {
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "dark" || savedTheme === "light") {
      state.theme = savedTheme;
    }
    const savedLang = localStorage.getItem(LANG_KEY);
    if (savedLang === "en" || savedLang === "zh") {
      state.lang = savedLang;
    }
  } catch (_) {}

  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(THEME_KEY, state.theme);
      } catch (_) {}
      updateThemeUI();
    });
  }

  const langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      state.lang = state.lang === "en" ? "zh" : "en";
      try {
        localStorage.setItem(LANG_KEY, state.lang);
      } catch (_) {}
      applyI18n();
    });
  }

  initMegaMenu();
  initMobileDrawer();
  initFilters();
  initCarryTabs();
  initContactForms();
  applyI18n();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
