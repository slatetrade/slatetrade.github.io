// SlateTrade official website — theme, i18n (EN / 中文), interactive showcase & TideSift SDK matrix

const SURFACES = ["glance", "peek", "research", "mine"];

const SDKS = [
  {
    name: "hypercurl",
    venue: "Hyperliquid",
    category: "perp",
    coverage: "98%",
    tags: ["REST", "WS", "EIP-712", "CLI"],
    desc: {
      en: "Hyperliquid Core /info, /exchange, /explorer, and WebSocket feeds with deterministic nonces, L2 book state, and pure-Rust EIP-712 signing.",
      zh: "覆盖 Hyperliquid Core 全量 /info、/exchange、/explorer 与 WebSocket，内置单调 Nonce、L2 盘口状态机与纯 Rust EIP-712 签名。"
    }
  },
  {
    name: "lightercurl",
    venue: "Lighter",
    category: "perp",
    coverage: "98%",
    tags: ["REST", "WS", "Testnet CI"],
    desc: {
      en: "Zero-knowledge orderbook perpetual client with strict-serde wire models, WebSocket session replay, and live testnet verification.",
      zh: "面向 Lighter ZK 永续订单簿的协议栈，支持 strict-serde 校验、WebSocket 断线重订阅与实盘测试网持续验证。"
    }
  },
  {
    name: "xtencurl",
    venue: "Extended",
    category: "perp",
    coverage: "96%",
    tags: ["REST", "WS v1/v2", "Starknet"],
    desc: {
      en: "Extended perpetual exchange family spanning REST, legacy WS v1, multiplexed JSON-RPC WS v2, and live testnet account wire coverage.",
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
      zh: "覆盖 Variational Omni RFQ 永续协议，支持 Ed25519 请求签名、时钟偏移自校准与限流响应头对账。"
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
    venue: "Shared Foundation",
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
    pageTitle: "SlateTrade — Slate Carry, TideSift SDKs & Zero-Alloc Trading Infrastructure",
    pageDesc: "Native Apple funding & carry radar, 11 open-source Sans-I/O Rust exchange SDKs, Fulmar protocol cores, and Karat exact financial numerics. Built by Slate Software Limited.",
    navCarry: "Slate Carry",
    navTideSift: "TideSift SDKs",
    navInfra: "Infrastructure",
    navRoadmap: "Roadmap",
    navCta: "Early Access",
    heroEyebrow: "Slate Carry · Native macOS, iOS, iPadOS & watchOS",
    heroTitleLead: "Perpetual carry & funding radar. ",
    heroTitleAccent: "Built for the notch.",
    heroSub: "Track cross-venue perpetual funding spreads, net break-even costs, and single-leg margin buffers directly from your MacBook notch—backed by a pure Rust core, native Apple Liquid Glass, and zero custody.",
    heroCtaPrimary: "Request Early Access",
    heroCtaSecondary: "Explore 11 Open-Source SDKs",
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
    stageDisclaimer: "Native macOS preview · illustrative sample data · read-only & non-custodial",
    spec1Title: "Apple Universal",
    spec1Sub: "macOS · iOS · iPadOS · watchOS",
    spec2Title: "Glance → Peek → Research",
    spec2Sub: "Notch, menu bar & floating pills",
    spec3Title: "Zero Custody",
    spec3Sub: "Read-only · keys stay on device",
    spec4Title: "Pure Rust Core",
    spec4Sub: "Powered by TideSift, Fulmar & Karat",

    carryKicker: "FLAGSHIP APPLICATION · SLATE CARRY",
    carryTitle: "Designed for traders who live across venues, not browser tabs.",
    carrySub: "Every surface shares one strict numeric and freshness contract—same spread, same legs, same timestamp from a 34 pt notch wing to a full research sheet.",
    feat1Title: "Hardware Notch, Menu Bar & Pills",
    feat1Body: "Keep live spreads pinned to your MacBook notch or tear off individual pairs into horizontal pills and vertical side rails. Automatically yields when you traverse system menus.",
    feat2Title: "Real Cost & Depth-Aware Carry",
    feat2Body: "Headline APR is only half the story. Size each leg from $10k to $100k to inspect 7D/30D averages, estimated round-trip fees, top-of-book slippage, and break-even hours.",
    feat3Title: "Isolated Margin Buffer Guards",
    feat3Body: "Monitor active hedges in Mine with single-leg margin warnings and stale-data flags—surfaced calmly across macOS, iPhone Live Activities, and Apple Watch haptics.",
    feat4Title: "Local-First & Strictly Non-Custodial",
    feat4Body: "No custody, no withdrawal scopes, no dark-pattern execution prompts. Read-only monitoring keeps private keys off-server with native Apple Keychain protection.",

    tideKicker: "OPEN-SOURCE PROTOCOL FAMILY · TIDESIFT",
    tideTitle: "11 native exchange SDKs. One Sans-I/O Rust standard.",
    tideSub: "Instead of leaky lowest-common-denominator wrappers, every venue gets its own three-crate Rust workspace (types, proto, client) with pluggable sync/async transports and 96%–99.95% verified offline test coverage.",
    filterAll: "All (12)",
    filterPerp: "Perp DEX (10)",
    filterSpot: "Spot CLOB (1)",
    filterCore: "Shared Core (1)",
    dataTitle: "TideSift Historical Market Data & Normalized Feed",
    dataBadge: "UPCOMING",
    dataBody: "Gap-audited L2 orderbook snapshots, trades, funding rate ticks, and open interest in Parquet format across next-generation Perp DEXs—built on our zero-allocation Rust ingestion stack.",
    dataCta: "Join Data Waitlist",

    infraKicker: "FOUNDATIONAL RUST INFRASTRUCTURE · SLATETRADE",
    infraTitle: "Built from the metal up for deterministic financial systems.",
    infraSub: "Slate Carry and TideSift sit on open-source Rust primitives engineered for zero hidden allocations, compile-time checked arithmetic, and strict RFC conformance.",
    fulmarSubtitle: "Sans-I/O HTTP/1.1, HTTP/2, HTTP/3 & WebSocket Protocol Family",
    fulmarBody: "Pure state machines with no sockets, no clocks, no threads, and no async runtime coupling. Drives the exact same core across tokio, smol, compio, bare-metal no_std, WebAssembly, and deterministic simulation harnesses.",
    fulmarB1: "Version-independent http-semantics, uri-proto, formdata-proto, h1/h2/h3-proto & websocket-proto",
    fulmarB2: "no_std, no-alloc capable, panic-free protocol cores with RFC 7692 permessage-deflate",
    fulmarB3: "Pluggable async drivers (fulmar-reactor & fulmar-compio) behind thin feature flags",
    karatSubtitle: "Compile-Time-Checked Exact Financial Numerics",
    karatBody: "A zero-allocation no_std numeric foundation for financial engines, settlement pipelines, and protocol codecs where silent float rounding and hidden heap allocations are unacceptable.",
    karatB1: "Exact fixed-point Decimal<I, F, Repr> up to 308 digits & Scaled<D> preserving wire precision",
    karatB2: "Arbitrary-width Uint / Int & NonZero types with inline native/limb or off-stack storage",
    karatB3: "const fn inline arithmetic, explicit RoundingMode, and strictly independent std / alloc tiers",
    viewGithub: "View on GitHub",
    viewCrates: "crates.io",

    roadKicker: "ROADMAP & EARLY ACCESS",
    roadTitle: "Shipping in the open, layer by layer.",
    roadSub: "Protocol foundations first, native client experience second, institutional data and multi-asset expansion next.",
    road1Tag: "SHIPPED",
    road1Title: "Open-Source Foundation",
    road1I1: "11 Perp & Spot CLOB Rust SDKs (Layer 0–2)",
    road1I2: "tidecurl shared utils & transport layer",
    road1I3: "96%–99.95% coverage, Miri & 15 cross targets",
    road1I4: "Public Fulmar & Karat Rust workspaces",
    road2Tag: "IN PROGRESS",
    road2Title: "Beta & Indexing",
    road2I1: "Slate Carry macOS TestFlight & direct beta",
    road2I2: "24/7 Parquet L2, funding & OI archival pipeline",
    road2I3: "Zero-alloc selective JSON codec pipeline",
    road2I4: "Expanded CEX & official US equities adapters",
    road3Tag: "NEXT",
    road3Title: "Universal & Institutional",
    road3I1: "Universal Apple release (Mac, iPhone, iPad, Watch)",
    road3I2: "TideSift Historical Parquet & Replay API",
    road3I3: "Self-hostable zero-alloc feed node licensing",
    road3I4: "Cross-language Python, WASM & Swift bindings",

    ctaTitle: "Get early access to Slate Carry & TideSift Data.",
    ctaBody: "Leave your email for macOS beta invites, release notes, and early access to Perp DEX Parquet datasets. No spam—only shipping milestones.",
    ctaPlaceholder: "you@desk.com",
    ctaBtn: "Request Access",
    ctaDirect: "Or email directly:",
    ctaCopy: "Copy email",
    ctaCopied: "Copied!",
    ctaErr: "Please enter a valid email address.",
    ctaOkPrefix: "Ready to send — click below to open your mail client pre-filled for",
    ctaMailLink: "Send early-access email",

    footerCopy: "© 2026 Slate Software Limited. All rights reserved.",
    footerDisclaimer: "Disclaimer: SlateTrade, Slate Carry, and the TideSift open-source SDKs are independent software tools provided \"as is\" and \"as available\" for informational, analytics, and software development purposes only. Nothing on this site constitutes financial, investment, trading, legal, or tax advice. Digital asset, perpetual futures, and derivatives trading involve substantial risk of loss. All third-party exchange names and trademarks belong to their respective owners and do not imply affiliation or endorsement."
  },
  zh: {
    pageTitle: "SlateTrade — Slate Carry 永续资金费率雷达、TideSift 开源 SDK 与零分配交易基建",
    pageDesc: "原生 Apple 生态永续资金费率与套利雷达、11 家开源 Sans-I/O Rust 交易所 SDK、Fulmar 网络协议核心与 Karat 精确金融数值库。由 Slate Software Limited 打造。",
    navCarry: "Slate Carry",
    navTideSift: "TideSift SDK",
    navInfra: "核心基建",
    navRoadmap: "路线图",
    navCta: "申请内测",
    heroEyebrow: "Slate Carry · 原生 macOS / iOS / iPadOS / watchOS",
    heroTitleLead: "原生驻留刘海的",
    heroTitleAccent: "永续资金费率与套利雷达。",
    heroSub: "无需切换成堆浏览器标签，直接在 MacBook 刘海与桌面胶囊实时对比跨所永续资金费差、往返滑点回本时长与单腿保证金缓冲——纯 Rust 核心、原生 Apple 液态玻璃、严格零托管。",
    heroCtaPrimary: "申请早期内测",
    heroCtaSecondary: "浏览 11 家开源 SDK",
    tabGlance: "Glance · 概览",
    tabPeek: "Peek · 展开列表",
    tabResearch: "Research · 深度研判",
    tabMine: "Mine · 持仓预警",
    surfaceCaptions: {
      glance: "Glance — 紧贴硬件刘海双翼的实时主值、可拆离浮动胶囊与纵向侧栏，不抢占其他应用焦点。",
      peek: "Peek — 展开的 By Asset / By Venue 机会矩阵，内置 7 日迷你趋势与一键固定桌面胶囊。",
      research: "Research — 跨所双腿资金规模测算（$10k–$100k）、费差/基差/双腿价历史曲线与盘口深度占比。",
      mine: "Mine — 追踪中的 Delta 中性套利持仓，优先突出单腿保证金缓冲预警与数据新鲜度状态。"
    },
    stageDisclaimer: "macOS 原生界面预览 · 本地示意样例数据 · 仅只读监控，不涉及托管或自动下单",
    spec1Title: "Apple 全生态通用",
    spec1Sub: "macOS · iOS · iPadOS · watchOS",
    spec2Title: "Glance → Peek → Research",
    spec2Sub: "刘海 · 菜单栏 · 可拆离浮动胶囊",
    spec3Title: "严格零托管",
    spec3Sub: "只读设计 · 凭证仅留本地 Keychain",
    spec4Title: "纯 Rust 业务核心",
    spec4Sub: "基于 TideSift、Fulmar 与 Karat",

    carryKicker: "旗舰应用 · SLATE CARRY",
    carryTitle: "为跨所交易者而生，告别浏览器标签页地狱。",
    carrySub: "从 34 pt 的刘海双翼到完整的深度研究面板，所有界面共享同一套严格数值与新鲜度口径——方向、费差与时间含义始终一致。",
    feat1Title: "硬件刘海、菜单栏与可拆离胶囊",
    feat1Body: "常驻 MacBook 刘海或菜单栏，一键将关注的交易对固定或拖出为横排胶囊与纵向侧栏；指针横向经过系统菜单栏时自动让位。",
    feat2Title: "计入费用与盘口深度的真实套利",
    feat2Body: "名义年化只是起点。按每腿 $10k–$100k 档位实时测算 7D/30D 均值、双边手续费、盘口深度占比与预估回本时长（BE）。",
    feat3Title: "单腿保证金缓冲预警",
    feat3Body: "在 Mine 中集中追踪活跃对冲持仓，对单腿保证金逼近阈值与数据过期状态分级预警，同步覆盖 macOS、iPhone 灵动岛与 Apple Watch 触觉提示。",
    feat4Title: "本地优先与零托管边界",
    feat4Body: "绝不索取提币权限，绝不上传私钥，不做诱导下单。坚持只读分析与本机 Keychain 隔离存储。",

    tideKicker: "开源协议家族 · TIDESIFT",
    tideTitle: "11 家原生交易所 SDK，一套 Sans-I/O Rust 标准。",
    tideSub: "我们拒绝牺牲协议细节的“最大公约数封装”。每家交易所独立维护三层 Rust 工作区（types · proto · client），统一接入可插拔同步/异步传输层，全员离线行覆盖率 96%–99.95%。",
    filterAll: "全部 (12)",
    filterPerp: "永续 DEX (10)",
    filterSpot: "现货 CLOB (1)",
    filterCore: "共享底座 (1)",
    dataTitle: "TideSift 历史盘口索引与规范化行情流",
    dataBadge: "即将推出",
    dataBody: "基于零分配 Rust 采集引擎构建，面向新一代 Perp DEX 提供带丢包审计标记的 L2 盘口快照、逐笔成交、资金费率与 OI 历史 Parquet 数据集。",
    dataCta: "预约历史数据内测",

    infraKicker: "底层 RUST 基础设施 · SLATETRADE",
    infraTitle: "为确定性金融系统从底层重新锻造。",
    infraSub: "Slate Carry 与 TideSift 构建于开源 Rust 核心原语之上——拒绝隐式堆分配、杜绝静默浮点舍入、严格遵守协议 RFC 规范。",
    fulmarSubtitle: "Sans-I/O HTTP/1.1、HTTP/2、HTTP/3 与 WebSocket 协议家族",
    fulmarBody: "纯状态机协议核心，不持有 Socket、时钟、线程或任何异步运行时绑定。同一份核心代码可无缝运行在 tokio、smol、compio、裸机 no_std、WebAssembly 与确定性仿真测试中。",
    fulmarB1: "版本无关的 http-semantics、uri-proto、formdata-proto、h1/h2/h3-proto 与 websocket-proto",
    fulmarB2: "支持 no_std 与无 alloc、零 panic 协议核心，内置 RFC 7692 permessage-deflate",
    fulmarB3: "通过轻量 feature flag 自由切换异步驱动（fulmar-reactor 与 fulmar-compio）",
    karatSubtitle: "编译期校验的精确金融数值原语套件",
    karatBody: "面向金融撮合引擎、清结算管道与协议编解码器的零分配 no_std 数值底座，彻底消除静默精度丢失与运行时位宽错配。",
    karatB1: "最高 308 位十进制精确点小数 Decimal<I, F, Repr> 与保留原始标度的 Scaled<D>",
    karatB2: "任意位宽 Uint / Int 与 NonZero 类型，可选栈上内联或堆存储布局",
    karatB3: "内联 const fn 算术、显式 RoundingMode 舍入，严格独立的 std 与 alloc feature 分层",
    viewGithub: "前往 GitHub",
    viewCrates: "crates.io",

    roadKicker: "路线图与早期内测",
    roadTitle: "分层交付，持续公开演进。",
    roadSub: "先打牢开源协议底座，再交付原生多端体验，随后推进历史数据索引与全市场扩展。",
    road1Tag: "已交付",
    road1Title: "开源协议底座",
    road1I1: "11 家永续与现货 CLOB Rust SDK（Layer 0–2 完备）",
    road1I2: "tidecurl 共享无 I/O 工具库与统一传输层",
    road1I3: "全员 96%–99.95% 覆盖率，通过 Miri 与 15 交叉编译目标",
    road1I4: "公开开源 Fulmar 与 Karat Rust 工作区",
    road2Tag: "进行中",
    road2Title: "内测与历史归档",
    road2I1: "Slate Carry macOS TestFlight 与直装内测版",
    road2I2: "11 家 Perp DEX 7×24h Parquet 盘口/费率/OI 归档管道",
    road2I3: "零分配按需 JSON 编解码管线落地",
    road2I4: "主流 CEX 与美股官方券商 API 扩展",
    road3Tag: "下一阶段",
    road3Title: "全生态与机构服务",
    road3I1: "Apple 全端通用发布（Mac / iPhone / iPad / Watch）",
    road3I2: "TideSift 历史 Parquet 数据集与回放 API",
    road3I3: "可自部署零分配行情分发节点商业授权",
    road3I4: "Python、WASM 与 Swift 跨语言原生绑定",

    ctaTitle: "预约 Slate Carry 内测与 TideSift 数据服务。",
    ctaBody: "留下邮箱即可获取 macOS 首批内测资格、重要发版通知与 Perp DEX 历史 Parquet 数据早鸟名额。无营销打扰，仅发里程碑进展。",
    ctaPlaceholder: "you@desk.com",
    ctaBtn: "申请加入",
    ctaDirect: "或直接发邮件至：",
    ctaCopy: "复制邮箱",
    ctaCopied: "已复制",
    ctaErr: "请输入有效的邮箱地址。",
    ctaOkPrefix: "已为你生成预填申请邮件，请点击下方按钮打开邮件客户端发送，预约邮箱：",
    ctaMailLink: "发送内测申请邮件",

    footerCopy: "© 2026 Slate Software Limited. 保留所有权利。",
    footerDisclaimer: "免责声明：SlateTrade、Slate Carry 及 TideSift 系列开源 SDK 均为独立软件工具，按“现状（AS IS）”与“可用（AS AVAILABLE）”提供，仅供信息展示、数据分析与软件开发用途。本网站及软件不构成任何金融、投资、交易、法律或税务建议。数字资产、永续合约与衍生品交易具有极高亏损风险，请审慎评估自身风险承受能力。文中提及的第三方交易所名称与商标归其各自所有者所有，不代表存在隶属、赞助或官方背书关系。"
  }
};

let currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
let currentLang = localStorage.getItem("st_lang") || "en";
let currentSurface = "peek";
let currentFilter = "all";

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || "";
}

function preloadCounterpartImages(theme) {
  const other = theme === "dark" ? "light" : "dark";
  SURFACES.forEach((s) => {
    const img = new Image();
    img.src = `./assets/carry-${s}-${other}.webp`;
  });
}

function updateThemeUI() {
  document.documentElement.setAttribute("data-theme", currentTheme);
  localStorage.setItem("st_theme", currentTheme);

  const btn = document.getElementById("theme-toggle");
  if (btn) {
    btn.setAttribute("aria-label", currentTheme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    btn.querySelector(".icon-sun").style.display = currentTheme === "dark" ? "block" : "none";
    btn.querySelector(".icon-moon").style.display = currentTheme === "light" ? "block" : "none";
  }

  document.querySelectorAll(".stage-img").forEach((img) => {
    const surface = img.dataset.surface;
    const expected = `./assets/carry-${surface}-${currentTheme}.webp`;
    if (img.getAttribute("src") !== expected) {
      img.setAttribute("src", expected);
    }
  });
}

function updateSurfaceUI(surface) {
  currentSurface = surface;
  document.querySelectorAll(".surface-tab").forEach((tab) => {
    const active = tab.dataset.surface === surface;
    tab.setAttribute("aria-selected", active ? "true" : "false");
    tab.setAttribute("tabindex", active ? "0" : "-1");
  });
  document.querySelectorAll(".stage-img").forEach((img) => {
    img.classList.toggle("is-active", img.dataset.surface === surface);
  });
  const captionEl = document.getElementById("stage-caption-text");
  if (captionEl) {
    captionEl.textContent = I18N[currentLang].surfaceCaptions[surface];
  }
}

function renderSdkGrid() {
  const grid = document.getElementById("sdk-grid");
  if (!grid) return;
  const items = currentFilter === "all" ? SDKS : SDKS.filter((s) => s.category === currentFilter);
  const ghLabel = t("viewGithub");
  const cratesLabel = t("viewCrates");

  grid.innerHTML = items
    .map((sdk) => {
      const desc = sdk.desc[currentLang] || sdk.desc.en;
      const tagsHtml = sdk.tags.map((tag) => `<span class="sdk-tag">${tag}</span>`).join("");
      return `
        <article class="sdk-card">
          <div class="sdk-top">
            <span class="sdk-name">${sdk.name}</span>
            <span class="cov-badge" title="Codecov offline line coverage">${sdk.coverage}</span>
          </div>
          <div class="sdk-venue">${sdk.venue}</div>
          <p class="sdk-desc">${desc}</p>
          <div class="sdk-tags">${tagsHtml}</div>
          <div class="sdk-links">
            <a href="https://github.com/tidesift/${sdk.name}" target="_blank" rel="noopener noreferrer">
              <span>GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a href="https://crates.io/crates/${sdk.name}" target="_blank" rel="noopener noreferrer">
              <span>${cratesLabel}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      `;
    })
    .join("");
}

function updateLangUI() {
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
  localStorage.setItem("st_lang", currentLang);
  document.title = t("pageTitle");
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", t("pageDesc"));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (val) el.textContent = val;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    const val = t(key);
    if (val) el.setAttribute("placeholder", val);
  });

  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.textContent = currentLang === "en" ? "中文" : "EN";
    langBtn.setAttribute("aria-label", currentLang === "en" ? "切换到中文" : "Switch to English");
  }

  updateSurfaceUI(currentSurface);
  renderSdkGrid();
}

function init() {
  // Theme toggle
  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      currentTheme = currentTheme === "dark" ? "light" : "dark";
      updateThemeUI();
    });
  }

  // Language toggle
  const langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "zh" : "en";
      updateLangUI();
    });
  }

  // Showcase surface tabs + keyboard arrow support
  const tabList = document.querySelector(".showcase-tabs");
  if (tabList) {
    tabList.addEventListener("click", (e) => {
      const btn = e.target.closest(".surface-tab");
      if (!btn) return;
      updateSurfaceUI(btn.dataset.surface);
    });

    tabList.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const idx = SURFACES.indexOf(currentSurface);
      const next = e.key === "ArrowRight" ? (idx + 1) % SURFACES.length : (idx - 1 + SURFACES.length) % SURFACES.length;
      updateSurfaceUI(SURFACES[next]);
      const nextBtn = tabList.querySelector(`[data-surface="${SURFACES[next]}"]`);
      if (nextBtn) nextBtn.focus();
    });
  }

  // TideSift SDK category filters
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      currentFilter = pill.dataset.filter;
      document.querySelectorAll(".filter-pill").forEach((p) => {
        p.setAttribute("aria-pressed", p === pill ? "true" : "false");
      });
      renderSdkGrid();
    });
  });

  // Early Access form (static-safe validation + pre-filled mailto)
  const form = document.getElementById("waitlist-form");
  const emailInput = document.getElementById("waitlist-email");
  const statusBox = document.getElementById("waitlist-status");
  if (form && emailInput && statusBox) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      statusBox.classList.remove("is-ok", "is-err");
      if (!valid) {
        statusBox.textContent = t("ctaErr");
        statusBox.classList.add("is-visible", "is-err");
        emailInput.focus();
        return;
      }
      const subject = encodeURIComponent("Slate Carry & TideSift Early Access Request");
      const body = encodeURIComponent(`Hi Slate Software team,\n\nPlease add ${email} to the Slate Carry & TideSift early access list.\n`);
      const mailto = `mailto:hello@slatetrade.xyz?subject=${subject}&body=${body}`;
      statusBox.innerHTML = `${t("ctaOkPrefix")} <strong>${email.replace(/[<>&"]/g, "")}</strong>. <a class="copy-link" href="${mailto}">${t("ctaMailLink")} ↗</a>`;
      statusBox.classList.add("is-visible", "is-ok");
    });
  }

  // Copy email helper
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("hello@slatetrade.xyz");
        copyBtn.textContent = t("ctaCopied");
        setTimeout(() => {
          copyBtn.textContent = t("ctaCopy");
        }, 2000);
      } catch {
        window.location.href = "mailto:hello@slatetrade.xyz";
      }
    });
  }

  updateThemeUI();
  updateLangUI();
  preloadCounterpartImages(currentTheme);
}

document.addEventListener("DOMContentLoaded", init);
