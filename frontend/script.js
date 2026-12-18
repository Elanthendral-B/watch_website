const API_BASE_URL = "https://watch-website-3.onrender.com";

// Set to true only after adding your watch photos inside frontend/images/
const USE_LOCAL_IMAGES = false;

const CATEGORIES = [
  { name: "Men's Watches", key: "titan-chronograph", file: "images/titan-chronograph.jpg" },
  { name: "Women's Watches", key: "fossil-minimalist", file: "images/fossil-minimalist.jpg" },
  { name: "Sports Watches", key: "seiko-5-sports", file: "images/seiko-5-sports.jpg" },
  { name: "Luxury Watches", key: "tissot-prx", file: "images/tissot-prx.jpg" },
  { name: "Smart Watches", key: "amazfit-active", file: "images/amazfit-active.jpg" },
  { name: "Accessories", key: "watch-box", file: "images/watch-box.jpg" },
];

// Offline fallback mirrors backend/database.py so the storefront still renders
// while Render wakes up or if the API is temporarily unreachable.
const FALLBACK_WATCHES = [
  {
    id: 1,
    name: "Tissot PRX Powermatic 80",
    category: "Luxury Watches",
    price: 68500,
    description:
      "Integrated stainless-steel bracelet with a textured navy waffle dial and automatic movement. Versatile enough for boardrooms, weddings, and elevated everyday wear.",
    image: "images/tissot-prx.jpg",
  },
  {
    id: 2,
    name: "Titan Chronograph",
    category: "Men's Watches",
    price: 14995,
    description:
      "Emerald green sunburst dial framed by a warm gold-tone bezel and dark leather strap. Built with multi-function chronograph subdials for formal and semi-formal occasions.",
    image: "images/titan-chronograph.jpg",
  },
  {
    id: 3,
    name: "Seiko 5 Sports Automatic",
    category: "Sports Watches",
    price: 28990,
    description:
      "Rugged automatic diver-inspired timepiece featuring a rotating black bezel, luminous baton markers, day-date display, and brushed steel bracelet.",
    image: "images/seiko-5-sports.jpg",
  },
  {
    id: 4,
    name: "Fossil Minimalist",
    category: "Women's Watches",
    price: 9995,
    description:
      "Slim rose-gold case paired with a clean blush-ivory dial and soft leather strap. An understated choice for daily office attire or thoughtful gifting.",
    image: "images/fossil-minimalist.jpg",
  },
  {
    id: 5,
    name: "Casio G-Shock",
    category: "Sports Watches",
    price: 11995,
    description:
      "Shock-resistant matte black resin build with analog-digital timekeeping, stopwatch, countdown timer, and rugged outdoor durability.",
    image: "images/casio-gshock.jpg",
  },
  {
    id: 6,
    name: "Daniel Wellington Classic",
    category: "Women's Watches",
    price: 17999,
    description:
      "Minimalist eggshell-white dial accented by thin gold hands and a supple black leather strap. Timeless Scandinavian styling suited for formal gifting.",
    image: "images/dw-classic.jpg",
  },
  {
    id: 7,
    name: "Citizen Tsuyosa Automatic",
    category: "Luxury Watches",
    price: 39900,
    description:
      "Brushed integrated-lug case housing an automatic movement with a vibrant ice-blue sunray dial and magnified date window.",
    image: "images/citizen-tsuyosa.jpg",
  },
  {
    id: 8,
    name: "Titan Karishma Classic",
    category: "Men's Watches",
    price: 3495,
    description:
      "Budget-friendly office wear watch with a champagne dial, gold-tone hour markers, and stitched dark brown strap. Classic analog reliability under ₹5,000.",
    image: "images/titan-karishma.jpg",
  },
  {
    id: 9,
    name: "Sonata Elegance Gold",
    category: "Women's Watches",
    price: 2495,
    description:
      "Refined petite analog dial paired with a gold-tone mesh bracelet. A popular affordable gift option under ₹5,000 for festive and birthday occasions.",
    image: "images/sonata-elegance.jpg",
  },
  {
    id: 10,
    name: "Amazfit Active AMOLED",
    category: "Smart Watches",
    price: 4799,
    description:
      "Vibrant curved AMOLED display with heart-rate tracking, step counter, sleep insights, and call notifications in a lightweight aluminum frame under ₹5,000.",
    image: "images/amazfit-active.jpg",
  },
  {
    id: 11,
    name: "Fastrack Limitless Pulse",
    category: "Smart Watches",
    price: 2995,
    description:
      "Everyday fitness smartwatch featuring bold digital readouts, multi-sport tracking modes, Bluetooth alerts, and a sweat-resistant silicone strap.",
    image: "images/fastrack-pulse.jpg",
  },
  {
    id: 12,
    name: "Royal Leather Watch Box",
    category: "Accessories",
    price: 1995,
    description:
      "Six-slot matte black faux-leather collector case lined with soft velvet cushions and a clear glass display lid to protect automatic and quartz pieces.",
    image: "images/watch-box.jpg",
  },
];

const STORIES = [
  {
    title: "How to Choose the Right Watch for Your Lifestyle",
    key: "titan-karishma",
    readTime: "4 min guide",
    paragraphs: [
      "Start with where you wear your watch most often. For daily office wear, a slim 38–40 mm analog watch on a leather strap or steel bracelet slips cleanly under shirt cuffs.",
      "If weekends mean workouts, rain, or travel, pick a sports or G-Shock style piece with shock resistance and higher water resistance ratings.",
      "Want health stats and notifications on your wrist? A lightweight AMOLED smartwatch offers step tracking and alerts while keeping your budget under ₹5,000.",
    ],
  },
  {
    title: "Analog vs Digital vs Automatic: What's the Difference?",
    key: "tissot-prx",
    readTime: "3 min guide",
    paragraphs: [
      "Analog quartz watches run on a battery and use classic hands—low maintenance, accurate, and refined for formal events and gifting.",
      "Automatic mechanical watches wind themselves from the natural motion of your wrist with no battery required, admired by enthusiasts for smooth sweeping seconds hands and craftsmanship.",
      "Digital and smart watches focus on legibility, timers, fitness metrics, and quick notifications—ideal for sporty routines and students.",
    ],
  },
  {
    title: "5 Smart Tips When Gifting a Watch Under ₹5,000",
    key: "sonata-elegance",
    readTime: "3 min guide",
    paragraphs: [
      "Classic neutral colors—black, silver, champagne gold, and dark brown leather—pair effortlessly with almost every outfit.",
      "Check wrist comfort: slender straps and petite cases flatter smaller wrists, while structured 40 mm dials suit bolder preferences.",
      "Pairing an affordable timepiece like the Titan Karishma Classic or Sonata Elegance Gold with a collector box makes the unboxing feel truly luxury.",
    ],
  },
];

function loadSavedWishlist() {
  try {
    const parsed = JSON.parse(localStorage.getItem("rt_wishlist") || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const state = {
  watches: [],
  activeCategory: "all",
  activeBrand: "all",
  searchTerm: "",
  sortBy: "featured",
  backendOnline: false,
  chatHistory: [],
  wishlist: loadSavedWishlist(),
};

let svgUid = 0;

function escapeHtml(text) {
  return String(text ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeKey(key) {
  return String(key || "").replace(/[^a-z0-9-]/gi, "");
}

function formatINR(value) {
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

function formatChatReply(text) {
  const safe = escapeHtml(text);
  return safe
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br>");
}

/* Custom Inline Horology Artwork Generator — keeps visuals crisp with zero external links */
function buildWatchSVG(key) {
  const id = `w${++svgUid}`;

  const presets = {
    "tissot-prx": {
      type: "analog",
      strap: "steel",
      caseA: "#e3e6ea",
      caseB: "#8f969f",
      dialA: "#162a47",
      dialB: "#0a1526",
      accent: "#d6dce3",
      seconds: "#c9a45c",
      label: "ROYAL",
      sub: "POWERMATIC",
      date: true,
    },
    "titan-chronograph": {
      type: "chrono",
      strap: "leather-brown",
      caseA: "#e4c27a",
      caseB: "#9b752f",
      dialA: "#124234",
      dialB: "#071f18",
      accent: "#e5c682",
      seconds: "#e5c682",
      label: "TITAN",
      sub: "CHRONO",
    },
    "seiko-5-sports": {
      type: "diver",
      strap: "steel",
      caseA: "#d8dce0",
      caseB: "#7d848d",
      dialA: "#1c1f24",
      dialB: "#0a0c0f",
      accent: "#f3efe6",
      seconds: "#c9a45c",
      label: "SEIKO",
      sub: "SPORTS 5",
      date: true,
    },
    "fossil-minimalist": {
      type: "analog",
      strap: "leather-tan",
      caseA: "#efc4b3",
      caseB: "#b37c66",
      dialA: "#fbf4ee",
      dialB: "#e6d8cc",
      accent: "#b37c66",
      seconds: "#8f5f4c",
      label: "FOSSIL",
      sub: "MINIMAL",
    },
    "casio-gshock": {
      type: "rugged",
      strap: "resin",
      caseA: "#36383d",
      caseB: "#111214",
      dialA: "#17191c",
      dialB: "#0b0c0d",
      accent: "#d9b76e",
      seconds: "#e67e22",
      label: "G-SHOCK",
      sub: "WR 20BAR",
    },
    "dw-classic": {
      type: "analog",
      strap: "leather-black",
      caseA: "#f0d49a",
      caseB: "#ab8438",
      dialA: "#fdfaf4",
      dialB: "#ece4d5",
      accent: "#2e2820",
      seconds: "#ab8438",
      label: "DW",
      sub: "CLASSIC",
    },
    "citizen-tsuyosa": {
      type: "analog",
      strap: "steel",
      caseA: "#e4e7eb",
      caseB: "#939aa3",
      dialA: "#4c9ac2",
      dialB: "#174863",
      accent: "#f5f7f9",
      seconds: "#e2c37c",
      label: "CITIZEN",
      sub: "AUTOMATIC",
      date: true,
    },
    "titan-karishma": {
      type: "analog",
      strap: "leather-brown",
      caseA: "#ecd092",
      caseB: "#a67e34",
      dialA: "#f7eedb",
      dialB: "#dcc79f",
      accent: "#8b6723",
      seconds: "#2a241b",
      label: "TITAN",
      sub: "CLASSIC",
    },
    "sonata-elegance": {
      type: "analog",
      strap: "gold-mesh",
      caseA: "#f5daa0",
      caseB: "#a87e2d",
      dialA: "#1a1714",
      dialB: "#0d0c0a",
      accent: "#e8c474",
      seconds: "#e8c474",
      label: "SONATA",
      sub: "ELEGANCE",
    },
    "amazfit-active": {
      type: "smart",
      time: "10:09",
      sub: "72 BPM • 8,420",
      caseA: "#e0c080",
      caseB: "#7d6028",
    },
    "fastrack-pulse": {
      type: "smart",
      time: "10:09",
      sub: "SPORT • 6,150",
      caseA: "#7d8490",
      caseB: "#2c313a",
    },
    "watch-box": {
      type: "box",
    },
  };

  const p = presets[key] || presets["tissot-prx"];

  if (p.type === "box") {
    return `
    <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Royal Leather Watch Box">
      <defs>
        <linearGradient id="bg_${id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#2c251c"/>
          <stop offset="100%" stop-color="#11100e"/>
        </linearGradient>
        <linearGradient id="lid_${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#3c3226"/>
          <stop offset="100%" stop-color="#1c1712"/>
        </linearGradient>
      </defs>
      <rect width="320" height="260" rx="16" fill="url(#bg_${id})"/>
      <rect x="42" y="88" width="236" height="122" rx="12" fill="#181512" stroke="#c9a45c" stroke-width="2.2"/>
      <rect x="54" y="100" width="66" height="44" rx="6" fill="#2d2620" stroke="#7d6639" stroke-width="1"/>
      <rect x="127" y="100" width="66" height="44" rx="6" fill="#2d2620" stroke="#7d6639" stroke-width="1"/>
      <rect x="200" y="100" width="66" height="44" rx="6" fill="#2d2620" stroke="#7d6639" stroke-width="1"/>
      <rect x="54" y="152" width="66" height="44" rx="6" fill="#2d2620" stroke="#7d6639" stroke-width="1"/>
      <rect x="127" y="152" width="66" height="44" rx="6" fill="#2d2620" stroke="#7d6639" stroke-width="1"/>
      <rect x="200" y="152" width="66" height="44" rx="6" fill="#2d2620" stroke="#7d6639" stroke-width="1"/>
      <circle cx="87" cy="122" r="14" fill="#111" stroke="#c9a45c" stroke-width="2"/>
      <circle cx="160" cy="122" r="14" fill="#162a47" stroke="#d5dbe0" stroke-width="2"/>
      <circle cx="233" cy="122" r="14" fill="#124234" stroke="#e4c27a" stroke-width="2"/>
      <circle cx="87" cy="174" r="14" fill="#f7eedb" stroke="#b37c66" stroke-width="2"/>
      <path d="M44 88 L64 46 H256 L276 88 Z" fill="url(#lid_${id})" stroke="#c9a45c" stroke-width="1.5" opacity="0.88"/>
      <rect x="148" y="198" width="24" height="10" rx="3" fill="#c9a45c"/>
      <text x="160" y="238" text-anchor="middle" fill="#c9a45c" font-size="11" letter-spacing="3" font-family="Georgia, serif">COLLECTOR EDITION</text>
    </svg>`;
  }

  if (p.type === "smart") {
    return `
    <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Smart Watch">
      <defs>
        <linearGradient id="bg_${id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#22201d"/>
          <stop offset="100%" stop-color="#0d0d0f"/>
        </linearGradient>
        <linearGradient id="case_${id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${p.caseA}"/>
          <stop offset="100%" stop-color="${p.caseB}"/>
        </linearGradient>
      </defs>
      <rect width="320" height="260" rx="16" fill="url(#bg_${id})"/>
      <rect x="128" y="12" width="64" height="62" rx="10" fill="#1d1e22"/>
      <rect x="128" y="186" width="64" height="62" rx="10" fill="#1d1e22"/>
      <rect x="220" y="106" width="12" height="24" rx="4" fill="url(#case_${id})"/>
      <rect x="102" y="64" width="116" height="132" rx="28" fill="url(#case_${id})"/>
      <rect x="110" y="72" width="100" height="116" rx="22" fill="#06080b"/>
      <circle cx="160" cy="130" r="38" fill="none" stroke="rgba(201,164,92,0.22)" stroke-width="5"/>
      <circle cx="160" cy="130" r="38" fill="none" stroke="#c9a45c" stroke-width="5" stroke-dasharray="170 240" stroke-linecap="round" transform="rotate(-90 160 130)"/>
      <text x="160" y="126" text-anchor="middle" fill="#ffffff" font-size="25" font-weight="700" font-family="Inter, sans-serif">${p.time}</text>
      <text x="160" y="148" text-anchor="middle" fill="#c9a45c" font-size="9" letter-spacing="1.2" font-family="Inter, sans-serif">${p.sub}</text>
    </svg>`;
  }

  let strapMarkup = "";
  if (p.strap === "steel") {
    strapMarkup = `
      <rect x="124" y="6" width="72" height="68" rx="6" fill="url(#case_${id})"/>
      <rect x="124" y="186" width="72" height="68" rx="6" fill="url(#case_${id})"/>
      <rect x="142" y="6" width="36" height="68" fill="rgba(255,255,255,0.22)"/>
      <rect x="142" y="186" width="36" height="68" fill="rgba(255,255,255,0.22)"/>
      <path d="M124 24h72M124 44h72M124 206h72M124 226h72" stroke="rgba(0,0,0,0.22)" stroke-width="1.5"/>`;
  } else if (p.strap === "gold-mesh") {
    strapMarkup = `
      <rect x="132" y="8" width="56" height="66" rx="4" fill="url(#case_${id})"/>
      <rect x="132" y="186" width="56" height="66" rx="4" fill="url(#case_${id})"/>
      <path d="M132 22h56M132 34h56M132 46h56M132 58h56M132 200h56M132 212h56M132 224h56M132 236h56" stroke="rgba(60,42,10,0.28)" stroke-width="1.2"/>`;
  } else if (p.strap === "resin") {
    strapMarkup = `
      <rect x="118" y="4" width="84" height="68" rx="10" fill="#181a1d" stroke="#36393f" stroke-width="2"/>
      <rect x="118" y="188" width="84" height="68" rx="10" fill="#181a1d" stroke="#36393f" stroke-width="2"/>`;
  } else {
    const sc = p.strap === "leather-tan" ? "#a66c49" : p.strap === "leather-black" ? "#1d1d1d" : "#4b2e1e";
    strapMarkup = `
      <rect x="128" y="8" width="64" height="66" rx="8" fill="${sc}"/>
      <rect x="128" y="186" width="64" height="66" rx="8" fill="${sc}"/>
      <path d="M135 16v52M185 16v52M135 194v52M185 194v52" stroke="rgba(255,220,170,0.22)" stroke-width="1.2" stroke-dasharray="4 3"/>`;
  }

  let markers = "";
  for (let i = 0; i < 12; i++) {
    const angle = (i * 30 * Math.PI) / 180;
    const x1 = 160 + Math.sin(angle) * 51;
    const y1 = 130 - Math.cos(angle) * 51;
    const x2 = 160 + Math.sin(angle) * (i % 3 === 0 ? 41 : 45);
    const y2 = 130 - Math.cos(angle) * (i % 3 === 0 ? 41 : 45);
    markers += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${p.accent}" stroke-width="${i % 3 === 0 ? 2.6 : 1.5}" stroke-linecap="round"/>`;
  }

  const extra = p.type === "chrono"
    ? `<circle cx="138" cy="130" r="13" fill="rgba(0,0,0,0.28)" stroke="${p.accent}" stroke-width="0.9"/>
       <circle cx="182" cy="130" r="13" fill="rgba(0,0,0,0.28)" stroke="${p.accent}" stroke-width="0.9"/>
       <circle cx="160" cy="153" r="13" fill="rgba(0,0,0,0.28)" stroke="${p.accent}" stroke-width="0.9"/>
       <rect x="229" y="102" width="10" height="10" rx="3" fill="url(#case_${id})"/>
       <rect x="229" y="148" width="10" height="10" rx="3" fill="url(#case_${id})"/>`
    : p.type === "diver"
    ? `<circle cx="160" cy="130" r="68" fill="none" stroke="#181b20" stroke-width="11"/>
       <circle cx="160" cy="130" r="68" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-dasharray="2 12"/>`
    : p.type === "rugged"
    ? `<rect x="132" y="146" width="56" height="18" rx="3" fill="#2c332d" stroke="${p.accent}" stroke-width="0.8"/>
       <text x="160" y="158" text-anchor="middle" fill="#a8e6a1" font-size="8.5" font-family="monospace">10:09:42</text>`
    : "";

  const dateBox = p.date
    ? `<rect x="188" y="123" width="15" height="14" rx="2" fill="#f5f3ef"/><text x="195.5" y="133.5" text-anchor="middle" fill="#111" font-size="8.5" font-weight="700" font-family="Inter, sans-serif">18</text>`
    : "";

  return `
  <svg viewBox="0 0 320 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(p.label)} Watch">
    <defs>
      <linearGradient id="bg_${id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#27231d"/>
        <stop offset="100%" stop-color="#101012"/>
      </linearGradient>
      <linearGradient id="case_${id}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${p.caseA}"/>
        <stop offset="100%" stop-color="${p.caseB}"/>
      </linearGradient>
      <radialGradient id="dial_${id}" cx="45%" cy="40%" r="65%">
        <stop offset="0%" stop-color="${p.dialA}"/>
        <stop offset="100%" stop-color="${p.dialB}"/>
      </radialGradient>
    </defs>
    <rect width="320" height="260" rx="16" fill="url(#bg_${id})"/>
    <ellipse cx="160" cy="236" rx="70" ry="12" fill="rgba(0,0,0,0.42)"/>
    ${strapMarkup}
    <rect x="228" y="121" width="11" height="18" rx="3" fill="url(#case_${id})"/>
    <circle cx="160" cy="130" r="74" fill="url(#case_${id})"/>
    <circle cx="160" cy="130" r="61" fill="url(#dial_${id})"/>
    ${extra}
    ${markers}
    ${dateBox}
    <text x="160" y="106" text-anchor="middle" fill="${p.accent}" font-size="9" font-weight="700" letter-spacing="1.6" font-family="Georgia, serif">${p.label}</text>
    <text x="160" y="116" text-anchor="middle" fill="${p.accent}" opacity="0.72" font-size="5.6" letter-spacing="1.4" font-family="Inter, sans-serif">${p.sub}</text>
    <!-- Classic 10:10 photography hands -->
    <line x1="160" y1="130" x2="132" y2="112" stroke="${p.accent}" stroke-width="3.6" stroke-linecap="round"/>
    <line x1="160" y1="130" x2="195" y2="104" stroke="${p.accent}" stroke-width="2.6" stroke-linecap="round"/>
    <line x1="160" y1="139" x2="160" y2="80" stroke="${p.seconds}" stroke-width="1.2" stroke-linecap="round"/>
    <circle cx="160" cy="130" r="4" fill="${p.seconds}"/>
    <!-- Subtle crystal reflection -->
    <path d="M114 102 A56 56 0 0 1 196 86 L154 166 A56 56 0 0 1 114 102 Z" fill="rgba(255,255,255,0.06)"/>
  </svg>`;
}

function getWatchKeyFromImage(imagePath = "") {
  const filename = imagePath.split("/").pop() || "";
  return filename.replace(/\.(jpg|jpeg|png|webp)$/i, "");
}

function fallbackToSvg(imgEl, key) {
  if (!imgEl || !imgEl.parentNode) return;
  imgEl.outerHTML = buildWatchSVG(key);
}

function renderWatchMedia(imagePath, altText) {
  const key = sanitizeKey(getWatchKeyFromImage(imagePath));
  if (USE_LOCAL_IMAGES && imagePath) {
    return `<img src="${escapeHtml(imagePath)}" alt="${escapeHtml(altText)}" loading="lazy" onerror="fallbackToSvg(this, '${key}')" />`;
  }
  return buildWatchSVG(key);
}

/* Backend Connection & Catalog Loading */
async function loadCatalog() {
  const statusDot = document.getElementById("backendStatusDot");
  const statusText = document.getElementById("backendStatusText");

  statusDot.className = "status-dot";
  statusText.textContent = "Connecting to Render API (first load may take ~30–60s)…";

  try {
    const res = await fetch(`${API_BASE_URL}/watches`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.watches = Array.isArray(data) && data.length ? data : FALLBACK_WATCHES;
    state.backendOnline = true;
    statusDot.className = "status-dot online";
    statusText.textContent = "Live SQLite API connected • Groq AI ready";
  } catch {
    state.watches = FALLBACK_WATCHES;
    state.backendOnline = false;
    statusDot.className = "status-dot offline";
    statusText.textContent = "Offline Preview Mode — backend unreachable right now";
  }

  renderCategories();
  renderFilterPills();
  renderProducts();
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  grid.innerHTML = CATEGORIES.map(
    (cat) => `
      <button type="button" class="category-card ${state.activeCategory === cat.name ? "active" : ""}" data-category="${escapeHtml(cat.name)}">
        <div class="category-thumb">${renderWatchMedia(cat.file, cat.name)}</div>
        <div class="category-meta">
          <strong>${escapeHtml(cat.name)}</strong>
          <span>Explore →</span>
        </div>
      </button>
    `
  ).join("");

  grid.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", () => {
      const cat = card.getAttribute("data-category");
      setCategory(cat, true);
    });
  });
}

function renderFilterPills() {
  const container = document.getElementById("filterPills");
  const names = ["all", ...CATEGORIES.map((c) => c.name)];
  container.innerHTML = names
    .map(
      (name) => `
      <button type="button" class="filter-pill ${state.activeCategory === name ? "active" : ""}" data-pill="${escapeHtml(name)}">
        ${name === "all" ? "All Watches" : escapeHtml(name)}
      </button>`
    )
    .join("");

  container.querySelectorAll(".filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      setCategory(btn.getAttribute("data-pill"), false);
    });
  });
}

function getFilteredWatches() {
  let list = [...state.watches];

  if (state.activeCategory !== "all") {
    list = list.filter((w) => w.category === state.activeCategory);
  }
  if (state.activeBrand !== "all") {
    const b = state.activeBrand.toLowerCase();
    list = list.filter((w) => w.name.toLowerCase().includes(b));
  }
  if (state.searchTerm.trim()) {
    const q = state.searchTerm.toLowerCase();
    list = list.filter(
      (w) =>
        w.name.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q) ||
        w.description.toLowerCase().includes(q)
    );
  }

  if (state.sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
  if (state.sortBy === "price-desc") list.sort((a, b) => b.price - a.price);

  return list;
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const empty = document.getElementById("emptyState");
  const heading = document.getElementById("catalogHeading");

  if (state.activeCategory !== "all") {
    heading.textContent = state.activeCategory;
  } else if (state.activeBrand !== "all") {
    heading.textContent = `${state.activeBrand} Collection`;
  } else {
    heading.textContent = "Our Bestsellers";
  }

  const items = getFilteredWatches();
  if (!items.length) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  grid.innerHTML = items
    .map((watch) => {
      const isSaved = state.wishlist.includes(watch.id);
      return `
      <article class="product-card">
        <div class="product-media" data-open-id="${watch.id}">
          <span class="category-badge">${escapeHtml(watch.category)}</span>
          <button
            type="button"
            class="wishlist-card-btn ${isSaved ? "saved" : ""}"
            data-wish-id="${watch.id}"
            aria-label="Toggle wishlist"
          >${isSaved ? "♥" : "♡"}</button>
          ${renderWatchMedia(watch.image, watch.name)}
        </div>
        <div class="product-body">
          <h3 class="product-title">${escapeHtml(watch.name)}</h3>
          <p class="product-desc">${escapeHtml(watch.description)}</p>
          <div class="product-footer">
            <span class="product-price">${formatINR(watch.price)}</span>
            <div class="card-btn-row">
              <button type="button" class="btn btn-outline btn-sm" data-open-id="${watch.id}">Details</button>
              <button type="button" class="btn btn-gold btn-sm" data-ask-name="${escapeHtml(watch.name)}">Ask AI</button>
            </div>
          </div>
        </div>
      </article>`;
    })
    .join("");

  grid.querySelectorAll("[data-open-id]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest("[data-wish-id]")) return;
      openProductModal(Number(el.getAttribute("data-open-id")));
    });
  });

  grid.querySelectorAll("[data-wish-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleWishlist(Number(btn.getAttribute("data-wish-id")));
    });
  });

  grid.querySelectorAll("[data-ask-name]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-ask-name");
      openChatWithPrompt(`Tell me if the ${name} is right for me and suggest a similar option.`);
    });
  });
}

function setCategory(category, scroll) {
  state.activeCategory = category;
  state.activeBrand = "all";
  updateBrandChips();
  renderCategories();
  renderFilterPills();
  renderProducts();
  if (scroll) {
    document.getElementById("bestsellers").scrollIntoView({ behavior: "smooth" });
  }
}

function updateBrandChips() {
  document.querySelectorAll(".brand-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.getAttribute("data-brand") === state.activeBrand);
  });
}

function updateWishlistCount() {
  document.getElementById("wishlistCount").textContent = String(state.wishlist.length);
}

function toggleWishlist(id) {
  if (state.wishlist.includes(id)) {
    state.wishlist = state.wishlist.filter((item) => item !== id);
  } else {
    state.wishlist.push(id);
  }
  localStorage.setItem("rt_wishlist", JSON.stringify(state.wishlist));
  updateWishlistCount();
  renderProducts();
}

/* Product Modal */
async function openProductModal(watchId) {
  let watch = state.watches.find((w) => w.id === watchId);
  if (state.backendOnline) {
    try {
      const res = await fetch(`${API_BASE_URL}/watches/${watchId}`);
      if (res.ok) watch = await res.json();
    } catch {
      // Keep cached watch if detail fetch fails
    }
  }
  if (!watch) return;

  document.getElementById("modalImage").innerHTML = renderWatchMedia(watch.image, watch.name);
  document.getElementById("modalCategory").textContent = watch.category;
  document.getElementById("modalTitle").textContent = watch.name;
  document.getElementById("modalPrice").textContent = formatINR(watch.price);
  document.getElementById("modalDescription").textContent = watch.description;
  document.getElementById("modalImageHint").textContent = USE_LOCAL_IMAGES
    ? `Image source: frontend/${watch.image}`
    : `Built-in preview artwork active. Save your photo at frontend/${watch.image} and set USE_LOCAL_IMAGES = true to display it.`;

  const wishBtn = document.getElementById("modalWishlistBtn");
  const syncWishText = () => {
    wishBtn.textContent = state.wishlist.includes(watch.id) ? "Saved in Wishlist ♥" : "Save to Wishlist";
  };
  syncWishText();
  wishBtn.onclick = () => {
    toggleWishlist(watch.id);
    syncWishText();
  };

  document.getElementById("modalAskAiBtn").onclick = () => {
    document.getElementById("productModal").classList.add("hidden");
    openChatWithPrompt(`Why should I buy the ${watch.name} (${formatINR(watch.price)})?`);
  };

  document.getElementById("productModal").classList.remove("hidden");
}

/* Watch Stories */
function renderStories() {
  const grid = document.getElementById("storiesGrid");
  grid.innerHTML = STORIES.map(
    (story, idx) => `
      <button type="button" class="story-card" data-story-idx="${idx}">
        <div class="story-thumb">${buildWatchSVG(story.key)}</div>
        <div class="story-meta">
          <strong>${escapeHtml(story.title)}</strong>
          <span>${escapeHtml(story.readTime)} →</span>
        </div>
      </button>`
  ).join("");

  grid.querySelectorAll(".story-card").forEach((card) => {
    card.addEventListener("click", () => {
      const s = STORIES[Number(card.getAttribute("data-story-idx"))];
      document.getElementById("storyModalTitle").textContent = s.title;
      document.getElementById("storyModalBody").innerHTML = s.paragraphs
        .map((p) => `<p>${escapeHtml(p)}</p>`)
        .join("");
      document.getElementById("storyModal").classList.remove("hidden");
    });
  });
}

/* AI Chatbot Logic */
function toggleChat(forceOpen) {
  const win = document.getElementById("chatWindow");
  if (typeof forceOpen === "boolean") {
    win.classList.toggle("hidden", !forceOpen);
  } else {
    win.classList.toggle("hidden");
  }
  if (!win.classList.contains("hidden")) {
    document.getElementById("chatInput").focus();
  }
}

function appendChatBubble(role, text, isError = false) {
  const box = document.getElementById("chatMessages");
  const bubble = document.createElement("div");
  bubble.className = `chat-bubble ${role}${isError ? " error" : ""}`;
  bubble.innerHTML = role === "bot" ? formatChatReply(text) : escapeHtml(text);
  box.appendChild(bubble);
  box.scrollTop = box.scrollHeight;
  return bubble;
}

async function sendChatMessage(rawMessage) {
  const message = rawMessage.trim();
  if (!message) return;

  const sendBtn = document.getElementById("chatSendBtn");
  const input = document.getElementById("chatInput");
  input.value = "";

  appendChatBubble("user", message);
  const thinkingBubble = appendChatBubble("bot", "Thinking…");
  sendBtn.disabled = true;

  try {
    const res = await fetch(`${API_BASE_URL}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        history: state.chatHistory,
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.detail || `Server returned HTTP ${res.status}`);
    }

    thinkingBubble.innerHTML = formatChatReply(data.reply);
    state.chatHistory.push({ role: "user", content: message });
    state.chatHistory.push({ role: "assistant", content: data.reply });
  } catch (err) {
    thinkingBubble.classList.add("error");
    const isNetworkError =
      err instanceof TypeError || /failed to fetch|networkerror|load failed/i.test(err.message);
    thinkingBubble.innerHTML = formatChatReply(
      isNetworkError
        ? `Cannot reach the backend at ${API_BASE_URL}. Wait ~30–60s if the free Render server is waking up, then try again.`
        : err.message
    );
  } finally {
    sendBtn.disabled = false;
  }
}

function openChatWithPrompt(prompt) {
  toggleChat(true);
  sendChatMessage(prompt);
}

/* Theme Handling */
function initTheme() {
  const saved = localStorage.getItem("rt_theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
  document.getElementById("themeIcon").textContent = saved === "dark" ? "☀" : "☾";
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("rt_theme", next);
  document.getElementById("themeIcon").textContent = next === "dark" ? "☀" : "☾";
}

/* Init Event Listeners */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  updateWishlistCount();

  // Render hero & split editorial artwork
  document.getElementById("heroWatchArt").innerHTML = renderWatchMedia(
    "images/tissot-prx.jpg",
    "Tissot PRX Powermatic 80"
  );
  document.getElementById("editorialMenArt").innerHTML = renderWatchMedia(
    "images/titan-chronograph.jpg",
    "Men's Watches"
  );
  document.getElementById("editorialWomenArt").innerHTML = renderWatchMedia(
    "images/fossil-minimalist.jpg",
    "Women's Watches"
  );

  renderStories();
  loadCatalog();

  // Theme toggle
  document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);

  // Mobile nav toggle & auto-close on link click
  const navLinks = document.getElementById("navLinks");
  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Search
  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", () => {
    state.searchTerm = searchInput.value;
    renderProducts();
  });
  document.getElementById("searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("bestsellers").scrollIntoView({ behavior: "smooth" });
  });

  // Sort
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  // Reset buttons
  document.getElementById("viewAllCategoriesBtn").addEventListener("click", () => setCategory("all", true));
  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    state.searchTerm = "";
    searchInput.value = "";
    setCategory("all", false);
  });

  // Brand filter row
  document.querySelectorAll(".brand-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.activeBrand = chip.getAttribute("data-brand");
      state.activeCategory = "all";
      updateBrandChips();
      renderCategories();
      renderFilterPills();
      renderProducts();
      document.getElementById("bestsellers").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Jump category buttons (banners & footer)
  document.querySelectorAll("[data-jump-category]").forEach((btn) => {
    btn.addEventListener("click", () => setCategory(btn.getAttribute("data-jump-category"), true));
  });

  // Quick wishlist feedback
  document.getElementById("wishlistHeaderBtn").addEventListener("click", () => {
    const savedNames = state.watches
      .filter((w) => state.wishlist.includes(w.id))
      .map((w) => `${w.name} (${formatINR(w.price)})`);
    if (!savedNames.length) {
      openChatWithPrompt("Recommend a watch as a gift");
      return;
    }
    toggleChat(true);
    appendChatBubble("bot", `Your saved wishlist: ${savedNames.join(", ")}`);
  });

  // Chat triggers
  document.getElementById("chatFab").addEventListener("click", () => toggleChat());
  document.getElementById("closeChatBtn").addEventListener("click", () => toggleChat(false));
  document.getElementById("heroAiBtn").addEventListener("click", () => toggleChat(true));
  document.getElementById("announcementChatBtn").addEventListener("click", () => toggleChat(true));
  document.getElementById("askGuideAiBtn").addEventListener("click", () => toggleChat(true));
  document.getElementById("clearChatBtn").addEventListener("click", () => {
    state.chatHistory = [];
    document.getElementById("chatMessages").innerHTML =
      '<div class="chat-bubble bot">Chat cleared. How can I help you pick a watch today?</div>';
  });

  document.getElementById("chatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    sendChatMessage(document.getElementById("chatInput").value);
  });

  document.querySelectorAll("#chatSuggestions button, [data-quick-prompt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openChatWithPrompt(btn.getAttribute("data-prompt") || btn.getAttribute("data-quick-prompt"));
    });
  });

  // Modals
  document.getElementById("closeProductModal").addEventListener("click", () => {
    document.getElementById("productModal").classList.add("hidden");
  });
  document.getElementById("closeStoryModal").addEventListener("click", () => {
    document.getElementById("storyModal").classList.add("hidden");
  });
  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.classList.add("hidden");
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.getElementById("productModal").classList.add("hidden");
      document.getElementById("storyModal").classList.add("hidden");
      toggleChat(false);
    }
  });

  // Newsletter
  document.getElementById("newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("newsletterEmail").value.trim();
    const fb = document.getElementById("newsletterFeedback");
    fb.textContent = `Thanks for subscribing, ${email}! (Demo confirmation — no emails are sent.)`;
    fb.classList.remove("hidden");
    e.target.reset();
  });
});