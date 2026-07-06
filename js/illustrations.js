/* ------------------------------------------------------------------ */
/* PRODUCT ILLUSTRATIONS                                                */
/* Original flat-line vector art, one per product. Each uses            */
/* fill/stroke="currentColor" so a single CSS `color` change (driven    */
/* by the selected variant's hex) recolors the whole illustration —     */
/* no need to regenerate markup when a swatch is clicked.               */
/* ------------------------------------------------------------------ */
const ILLUSTRATIONS = {
  /* 1 — Rosetta Wrap Dress */
  1: `<path d="M75,35 L125,35 L117,60 L138,74 L156,176 L44,176 L62,74 L83,60 Z"/>
      <path d="M84,60 L100,98 L116,60 L118,61 L100,108 L82,61 Z" fill-opacity=".3"/>
      <rect x="66" y="92" width="62" height="7" rx="3.5" fill-opacity=".5" transform="rotate(-5 97 95)"/>`,
  /* 2 — Aria Satin Blouse */
  2: `<path d="M70,42 L130,42 L151,66 L136,80 L136,174 L64,174 L64,80 L49,66 Z"/>
      <path d="M89,42 L100,72 L111,42" fill="none" stroke="currentColor" stroke-width="4" stroke-opacity=".55"/>
      <circle cx="100" cy="98" r="3" fill-opacity=".65"/><circle cx="100" cy="118" r="3" fill-opacity=".65"/><circle cx="100" cy="138" r="3" fill-opacity=".65"/>`,
  /* 3 — Meadow Pleated Skirt */
  3: `<path d="M72,40 L128,40 L161,174 L39,174 Z"/>
      <line x1="86" y1="46" x2="70" y2="174" stroke="currentColor" stroke-width="3" stroke-opacity=".4"/>
      <line x1="100" y1="44" x2="100" y2="174" stroke="currentColor" stroke-width="3" stroke-opacity=".4"/>
      <line x1="114" y1="46" x2="130" y2="174" stroke="currentColor" stroke-width="3" stroke-opacity=".4"/>`,
  /* 4 — Coraline Block Heels */
  4: `<path d="M32,150 Q32,120 78,115 L142,99 Q153,98 155,111 L152,121 Q120,130 108,141 L152,144 L152,160 L32,160 Z"/>
      <rect x="140" y="144" width="13" height="22" rx="1"/>`,
  /* 5 — Willow Ballet Flats */
  5: `<path d="M28,150 Q28,128 70,126 L150,118 Q160,118 160,131 Q160,145 141,148 L58,159 L28,159 Z"/>
      <path d="M58,126 Q75,111 97,118" fill="none" stroke="currentColor" stroke-width="4" stroke-opacity=".55"/>`,
  /* 6 — Sundrop Platform Sandals */
  6: `<rect x="28" y="154" width="140" height="15" rx="4"/>
      <path d="M50,154 L60,116" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M84,154 L74,110" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M118,154 L108,116" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  /* 7 — Camille Quilted Crossbody */
  7: `<rect x="52" y="72" width="96" height="82" rx="14"/>
      <path d="M64,72 L100,50 L136,72" fill="none" stroke="currentColor" stroke-width="4" stroke-opacity=".6"/>
      <g stroke="currentColor" stroke-width="2" stroke-opacity=".3" fill="none">
        <line x1="72" y1="92" x2="100" y2="120"/><line x1="100" y1="92" x2="72" y2="120"/>
        <line x1="100" y1="92" x2="128" y2="120"/><line x1="128" y1="92" x2="100" y2="120"/>
        <line x1="72" y1="120" x2="100" y2="145"/><line x1="100" y1="120" x2="72" y2="145"/>
        <line x1="100" y1="120" x2="128" y2="145"/><line x1="128" y1="120" x2="100" y2="145"/>
      </g>`,
  /* 8 — Odette Structured Tote */
  8: `<path d="M50,82 L150,82 L144,166 L56,166 Z"/>
      <path d="M76,82 Q76,52 100,52 Q124,52 124,82" fill="none" stroke="currentColor" stroke-width="6"/>
      <rect x="90" y="105" width="20" height="14" rx="3" fill-opacity=".35"/>`,
  /* 9 — Pixie Mini Backpack */
  9: `<rect x="56" y="76" width="88" height="88" rx="18"/>
      <path d="M66,76 Q100,56 134,76" fill="none" stroke="currentColor" stroke-width="5" stroke-opacity=".6"/>
      <rect x="85" y="100" width="30" height="34" rx="6" fill-opacity=".3"/>
      <line x1="70" y1="76" x2="65" y2="158" stroke="currentColor" stroke-width="5" stroke-opacity=".5" stroke-linecap="round"/>
      <line x1="130" y1="76" x2="135" y2="158" stroke="currentColor" stroke-width="5" stroke-opacity=".5" stroke-linecap="round"/>`,
  /* 10 — Lumen Hoop Earrings */
  10: `<circle cx="75" cy="100" r="34" fill="none" stroke="currentColor" stroke-width="9"/>
       <circle cx="125" cy="100" r="34" fill="none" stroke="currentColor" stroke-width="9" stroke-opacity=".7"/>`,
  /* 11 — Marlowe Silk Scarf */
  11: `<path d="M100,38 L162,100 L100,162 L38,100 Z"/>
       <path d="M100,100 L132,132 L148,148" fill="none" stroke="currentColor" stroke-width="5" stroke-opacity=".6" stroke-linecap="round"/>
       <circle cx="148" cy="148" r="6" fill-opacity=".5"/>`,
  /* 12 — Estelle Layered Necklace */
  12: `<path d="M58,58 Q100,112 142,58" fill="none" stroke="currentColor" stroke-width="5"/>
       <path d="M53,68 Q100,138 147,68" fill="none" stroke="currentColor" stroke-width="5" stroke-opacity=".7"/>
       <path d="M48,78 Q100,164 152,78" fill="none" stroke="currentColor" stroke-width="5" stroke-opacity=".45"/>`,
  /* 13 — Bloom Tinted Lip Oil */
  13: `<path d="M85,88 Q100,58 115,88 Z"/>
       <rect x="85" y="88" width="30" height="66" rx="5"/>
       <rect x="88" y="146" width="24" height="16" rx="2" fill-opacity=".5"/>`,
  /* 14 — Velvet Blush Duo */
  14: `<circle cx="80" cy="112" r="35"/>
       <circle cx="130" cy="90" r="27" fill-opacity=".65"/>
       <rect x="58" y="152" width="94" height="10" rx="5" fill-opacity=".3"/>`,
  /* 15 — Dew Glow Highlighter */
  15: `<circle cx="100" cy="106" r="46"/>
       <path d="M100,76 L106,96 L127,101 L106,106 L100,127 L94,106 L73,101 L94,96 Z" fill-opacity=".65"/>`,
};

/* Fallback shape (used for admin-added products with no illustration) */
const FALLBACK_ILLUSTRATION = `<circle cx="100" cy="100" r="55" fill-opacity=".55"/><circle cx="100" cy="100" r="30"/>`;

function illustrationSVG(productId) {
  const inner = ILLUSTRATIONS[productId] || FALLBACK_ILLUSTRATION;
  return `<svg class="product-illustration" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}
