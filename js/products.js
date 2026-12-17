// SAURA — product catalogue, carousels, the products page and the product page.
// To add a product, copy an entry and give it a unique id (used in product.html?id=…).
// gender: "men", "women" or "unisex" (unisex shows under both Men and Women).
// design: one of DESIGNS below; its slogan is shown on the product page.
// image: the main photo. image2 (optional): shown when the card is hovered;
// without it, the hover shows the garment outline marked with a "2".
// No image at all: the garment outline is drawn from "type".
// variants (optional): { colour: photo }. The colour picker then offers only
// these colours and swaps the photo; "colour" is the one shown first.
// Card text (gender, colour, type names, descriptions) is translated in js/i18n.js.

// The slogan shown under each design's name on the product page (kept in English, like
// "Built to move"). Wordmark and Peak come from the brand sheet; Monogram and Orbit were
// written 2026-12-14 in the same two-word style (Orbit's star and swoosh = reaching higher).
const DESIGNS = {
  wordmark: "Sportswear",
  peak:     "Beyond Limits",
  monogram: "Stay Driven",
  stripes:  "Built to move",   // not on the site at the moment
  orbit:    "Reach Higher",
};

// Swatch look for every colour (the brand palette: Carbon Black, Foundation Olive,
// Technical Grey, Electric Blue, Volcanic Red, Performance Green; since 2026-12-17 also the
// light colours that carry the black Peak logo: Chalk White, Desert Sand, Dusty Rose, Ice Blue)
const COLOURS = {
  black: "#111111",
  olive: "#4b4f2e",
  grey:  "#8e9093",
  blue:  "#1f5fd1",
  red:   "#b5261b",
  green: "#1f7a46",
  white: "#edebe6",
  sand:  "#c8b79a",
  rose:  "#c99a9e",
  ice:   "#a9c6d8",
};

// Design names as written on the products (Spanish), and in English for the English site
// Named after the logo on the garment (brand sheet). For now the same in both languages;
// give DESIGN_NAMES Spanish names in the Spanish pass if wanted.
const DESIGN_NAMES = { wordmark: "Wordmark", peak: "Peak", monogram: "Monogram", stripes: "Stripes", orbit: "Orbit" };
const DESIGN_NAMES_EN = { ...DESIGN_NAMES };
// Photo file names follow the brand sheet (docs/brand-system-v1.webp): logo number + colour.
// Logos: 01 Core Wordmark ("SAURA SPORTSWEAR"), 02 Peak Icon ("SAURA BEYOND LIMITS"),
// 03 S Monogram, 04 Motion Stripes, 05 Orbit Peak.
const LOGO_NUMBERS = { wordmark: "01", peak: "02", monogram: "03", stripes: "04", orbit: "05" };
// assets/products/<gender>-<type>-<logo nn>-<colour>-<front|back>.webp,
// e.g. men-tee-02-black-front.webp.
const photoPath = (gender, type, design, colour, view = "front") =>
  `assets/products/${gender}-${type}-${LOGO_NUMBERS[design]}-${colour}-${view}.webp`;

// Product name in the current language: the name as written in PRODUCTS (DESIGN_NAMES),
// with the design word swapped for its English version on the English site
const displayName = (p) =>
  SauraI18n.lang === "en" && DESIGN_NAMES_EN[p.design]
    ? p.name.replace(DESIGN_NAMES[p.design], DESIGN_NAMES_EN[p.design])
    : p.name;

// The garment word in product names ("Peak" + "Quarter-Zip"), kept in English
const TYPE_LABELS = {
  tee: "Tee", tank: "Tank", hoodie: "Hoodie", quarterzip: "Quarter-Zip", jacket: "Training Jacket",
  longsleeve: "Long Sleeve", compression: "Compression Top", joggers: "Joggers", shorts: "Shorts",
  bra: "Sports Bra", croptop: "Crop Top", croppedhoodie: "Cropped Hoodie", leggings: "Leggings",
  bikershorts: "Biker Shorts",
};

// One product per garment + design, sold in four colours. Each colour has a front photo
// (variants: the main image, swapped by the colour picker) and a back photo (backs: shown
// on card hover and with the product page's Front/Back buttons).
// colours: a space-separated list; the first one is the colour shown on the card.
const line = (gender, type, design, price, colours) => {
  const list = colours.split(" ");
  const photos = (view) => Object.fromEntries(list.map((c) => [c, photoPath(gender, type, design, c, view)]));
  return {
    id: `${design}-${type}-${gender}`, name: `${DESIGN_NAMES[design]} ${TYPE_LABELS[type]}`,
    design, type, gender, price, colour: list[0],
    variants: photos("front"), backs: photos("back"),
  };
};

// Only the Peak (logo 02) products are on the site since 2026-12-17; the other designs stay
// defined above (their photos were deleted). Stripes (logo 04) was taken off on 2026-11-30;
// its photos were deleted too.
// Prices researched 2026-12-14: just under comparable gym brands (Gymshark EU: joggers €50,
// bra €38, hoodie €60), and about 3–4× a typical small-batch production cost, so there is room
// for a supplier quote, shipping and discounts.
const PRODUCTS = [
  // Men
  line("men", "tee",         "peak",     30, "olive black red grey white sand"),
  line("men", "tank",        "peak",     25, "olive black blue green white ice"),
  line("men", "hoodie",      "peak",     60, "olive black grey red sand ice"),
  line("men", "shorts",      "peak",     35, "black olive grey blue white sand"),

  // Women
  line("women", "croptop",       "peak",     28, "olive black red green white rose"),
  line("women", "bra",           "peak",     35, "olive black grey red rose ice"),
  line("women", "leggings",      "peak",     50, "black olive grey blue rose ice"),
  line("women", "joggers",       "peak",     50, "olive black grey blue sand rose"),
];

// Sports each garment type is made for (a product can have several). Order = filter order.
// "accessories" is a catalogue filter only (no front-page card). It has no products yet:
// give a future product sports: ["accessories"] and it will appear under this filter.
const SPORTS = ["gym", "crossfit", "running", "accessories"];
const SPORTS_BY_TYPE = {
  tee:           ["gym", "running"],
  tank:          ["gym", "running"],
  hoodie:        ["gym", "running"],
  longsleeve:    ["gym", "running"],
  compression:   ["gym", "crossfit"],
  quarterzip:    ["running"],
  jacket:        ["running"],
  croptop:       ["gym", "crossfit"],
  croppedhoodie: ["gym"],
  bra:           ["gym", "crossfit", "running"],
  leggings:      ["crossfit", "running"],
  shorts:        ["crossfit", "running"],
  bikershorts:   ["crossfit", "running"],
  joggers:       ["running"],
};
// A product's sports: its own "sports" list if it has one, otherwise its type's
const sportsOf = (p) => p.sports || SPORTS_BY_TYPE[p.type] || [];

const findProduct = (id) => PRODUCTS.find((p) => p.id === id);

// Colours a product can be picked in, and the photo for a given colour
const coloursOf = (p) => (p.variants ? Object.keys(p.variants) : Object.keys(COLOURS));
const imageFor = (p, colour) => (p.variants && p.variants[colour]) || p.image || (p.variants && p.variants[p.colour]);
const backFor = (p, colour) => (p.backs && (p.backs[colour] || p.backs[p.colour])) || p.image2;

// Does a product belong in the Men / Women collection?
const inCollection = (p, gender) => p.gender === gender || p.gender === "unisex";

const { t } = SauraI18n;
const formatPrice = (amount) =>
  new Intl.NumberFormat(SauraI18n.locale, { style: "currency", currency: "EUR" }).format(amount);

// Simple line drawings, viewBox 0 0 100 100
const GARMENTS = {
  tee: '<path d="M30 18L42 14Q50 21 58 14L70 18L86 32L77 42L70 37V86H30V37L23 42L14 32Z"/>',
  tank: '<path d="M37 12H42Q50 26 58 12H63Q61 30 70 38V86H30V38Q39 30 37 12Z"/>',
  hoodie: '<path d="M34 22Q36 8 50 8T66 22L80 30L90 74L80 76L72 46V88H28V46L20 76L10 74L20 30Z"/><path d="M41 22Q50 32 59 22M38 66H62L58 78H42Z"/>',
  jacket: '<path d="M38 14L50 20L62 14L80 24L90 74L80 76L72 46V88H28V46L20 76L10 74L20 24Z"/><path d="M50 20V88M38 14L44 28L50 20L56 28L62 14"/>',
  shorts: '<path d="M26 22H74L80 70L56 74L50 46L44 74L20 70Z"/><path d="M26 30H74"/>',
  joggers: '<path d="M32 10H68L70 82L72 90H56L50 34L44 90H28L30 82Z"/><path d="M32 18H68M30 82H44M56 82H70"/>',
  leggings: '<path d="M36 10H64L63 90H54L50 34L46 90H37Z"/><path d="M36 18H64"/>',
  bra: '<path d="M24 74V56Q24 44 36 38V14H42Q50 66 58 14H64V38Q76 44 76 56V74Z"/><path d="M24 63H76"/>',
};
// Newer garment types borrow the closest outline (only seen if a photo is missing)
Object.assign(GARMENTS, {
  longsleeve: GARMENTS.tee, compression: GARMENTS.tee, croptop: GARMENTS.tee,
  quarterzip: GARMENTS.jacket, croppedhoodie: GARMENTS.hoodie, bikershorts: GARMENTS.shorts,
});

const garment = (type) => `<svg viewBox="0 0 100 100" aria-hidden="true">${GARMENTS[type]}</svg>`;

// Main image plus the hover image: the photos if given, otherwise the
// garment outline (main) and the outline marked "2" (hover).
function productMedia(p) {
  const photo = imageFor(p, p.colour);
  const main = photo ? `<img src="${photo}" alt="${displayName(p)}" loading="lazy">` : garment(p.type);
  const back = backFor(p, p.colour);
  const alt = back
    ? `<img src="${back}" alt="" loading="lazy">`
    : `${garment(p.type)}<span class="media-alt-mark">2</span>`;

  return `
        <div class="media-layer media-main">${main}</div>
        <div class="media-layer media-alt" aria-hidden="true">${alt}</div>`;
}

// ---------- Sizes ----------
// Size charts (researched 2026-12-14 from common EU sportswear charts; adjust once the
// supplier's pattern sizes are known). Every product has the same six sizes; the scale
// dropdown only changes how they're labelled. The cart always stores the letter size ("M"),
// so changing the scale never changes what was picked.
const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const SIZE_SCALES = {   // one label per entry in SIZES, men's and women's charts differ
  int: { men: SIZES, women: SIZES },
  // Men: EU = chest in inches + 10; US/UK = chest in inches (athletic fit, M ≈ 104 cm chest)
  eu:  { men: ["46", "48", "50", "52", "54", "56"], women: ["34", "36", "38", "40", "42", "44"] },
  us:  { men: ["36", "38", "40", "42", "44", "46"], women: ["2", "4", "6", "8", "10", "12"] },
  uk:  { men: ["36", "38", "40", "42", "44", "46"], women: ["6", "8", "10", "12", "14", "16"] },
};
// Body measurements in cm for the size guide on the product page, one per entry in SIZES.
// Men's from a typical athletic-fit chart; women's waist/hips from Gymshark's published chart.
const SIZE_GUIDE = {
  men:   { chest: [94, 99, 104, 109, 114, 119], waist: [75, 80, 85, 90, 95, 100], hips: [93, 98, 103, 108, 113, 118] },
  women: { bust:  [82, 87, 92, 97, 102, 107],   waist: [66, 71, 76, 81, 86, 91],  hips: [95, 100, 105, 110, 115, 120] },
};
const SCALE_KEY = "saura-size-scale";   // the visitor's chosen scale is remembered between pages
const savedScale = () => { try { return localStorage.getItem(SCALE_KEY); } catch (e) { return null; } };
// "M" → "M" on INT, "EU 48" on EU, etc.
const sizeLabel = (size, gender, scale) => {
  const value = SIZE_SCALES[scale][gender][SIZES.indexOf(size)];
  return scale === "int" ? value : `${scale.toUpperCase()} ${value}`;
};
// The visitor's current scale (falls back to INT if nothing valid is saved)
const currentScale = () => (SIZE_SCALES[savedScale()] ? savedScale() : "int");

// Last size picked for each kind of garment, saved in the browser (localStorage, no account
// needed), e.g. { "men-tee": "M", "women-leggings": "S" }. Kept per collection as well as type
// because men's and women's sizes run differently. Used to pre-select the size next time.
const SIZES_KEY = "saura-sizes";
const sizeKey = (p) => `${p.gender}-${p.type}`;
const savedSizes = () => {
  try { return JSON.parse(localStorage.getItem(SIZES_KEY)) || {}; } catch (e) { return {}; }
};
const savedSize = (p) => (SIZES.includes(savedSizes()[sizeKey(p)]) ? savedSizes()[sizeKey(p)] : null);
const saveSize = (p, size) => {
  const all = savedSizes();
  all[sizeKey(p)] = size;
  try { localStorage.setItem(SIZES_KEY, JSON.stringify(all)); } catch (e) { /* storage blocked: just not remembered */ }
};

// The quick "add to cart" button sits outside the card's link on purpose: a button inside
// a link is invalid HTML, and the click would also open the product page. The wrapper
// lets the CSS place it over the photo's bottom-right corner.
// A card can stand for one colour of a product (front-page carousels, see inColour below):
// then it shows that colour's photos and name, opens the product page in that colour, and
// the quick-add button adds that colour.
function productCard(p) {
  const href = `product.html?id=${p.id}${p.cardColour ? `&colour=${p.cardColour}` : ""}`;
  const meta = p.cardColour || !p.variants
    ? t(`colour.${p.colour}`)
    : t("product.colours", { n: coloursOf(p).length });
  return `
    <div class="product-card-wrap">
    <a class="product-card" href="${href}">
      <div class="product-media">
        ${productMedia(p)}
        ${p.tag ? `<span class="product-tag">${t(`tag.${p.tag}`)}</span>` : ""}
      </div>
      <div class="product-info">
        <h3 class="product-name">${displayName(p)}</h3>
        <p class="product-meta">${t(`gender.${p.gender}`)} · ${meta}</p>
        <p class="product-price">${formatPrice(p.price)}</p>
      </div>
    </a>
    <button type="button" class="card-add" data-id="${p.id}" data-colour="${p.colour}" aria-expanded="false" aria-label="${t("card.add", { name: displayName(p) })}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M12 11v6M9 14h6"/></svg>
    </button>
    </div>`;
}

// Quick-add size picker: the button opens a small grid of sizes over the photo, with the
// last size picked for this kind of garment highlighted. Picking one adds the product in
// its default colour. The grid is only built when opened, so the cards stay light.
const closeCardSizes = () => document.querySelectorAll(".card-sizes").forEach((panel) => {
  const wrap = panel.closest(".product-card-wrap");
  wrap.classList.remove("is-picking");
  wrap.querySelector(".card-add").setAttribute("aria-expanded", "false");
  panel.remove();
});

function openCardSizes(btn) {
  const wrap = btn.closest(".product-card-wrap");
  const p = findProduct(btn.dataset.id);
  const scale = currentScale();
  const saved = savedSize(p);
  const panel = document.createElement("div");
  panel.className = "card-sizes";
  panel.setAttribute("role", "group");
  panel.setAttribute("aria-label", t("card.sizePick"));
  panel.innerHTML = SIZES.map((key, i) => `
    <button type="button" class="card-size" data-size="${key}" aria-pressed="${key === saved}"
      aria-label="${sizeLabel(key, p.gender, scale)}">${SIZE_SCALES[scale][p.gender][i]}</button>`).join("");
  wrap.append(panel);
  wrap.classList.add("is-picking");   // keeps the button and grid shown while picking
  btn.setAttribute("aria-expanded", "true");
}

// One listener for every card (cards are redrawn often, e.g. when filtering or switching
// language, so listening on the document saves re-attaching).
document.addEventListener("click", (e) => {
  // A size in an open grid: remember it, add to cart, close, play the button's animation
  const sizeBtn = e.target.closest(".card-size");
  if (sizeBtn) {
    const btn = sizeBtn.closest(".product-card-wrap").querySelector(".card-add");
    const p = findProduct(btn.dataset.id);
    saveSize(p, sizeBtn.dataset.size);
    SauraCart.add(p.id, btn.dataset.colour || p.colour, sizeBtn.dataset.size);
    closeCardSizes();
    SauraCart.playAnimation(btn, "is-added");
    return;
  }
  // Any other click closes an open grid; a click on a closed quick-add button opens its grid
  const btn = e.target.closest(".card-add");
  const wasOpen = btn?.getAttribute("aria-expanded") === "true";
  if (e.target.closest(".card-sizes")) return;   // clicks in the grid's gaps keep it open
  closeCardSizes();
  if (btn && !wasOpen) openCardSizes(btn);
});
// Moving the pointer off the card, or pressing Escape, closes the grid too
document.addEventListener("mouseout", (e) => {
  const wrap = e.target.closest(".product-card-wrap.is-picking");
  if (wrap && !wrap.contains(e.relatedTarget)) closeCardSizes();
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCardSizes(); });

// ---------- Carousels (front page, and "Related products" on the product page) ----------
// getItems returns the products to show; it's called again when the language changes.
function initCarousel(carousel, getItems) {
  const track = carousel.querySelector(".carousel-track");
  const prev = carousel.querySelector('[data-dir="-1"]');
  const next = carousel.querySelector('[data-dir="1"]');

  const updateButtons = () => {
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
  };

  const render = () => {
    if (!carousel.isConnected) return;   // the product page redraws itself; skip old copies
    track.innerHTML = getItems().map(productCard).join("");
    updateButtons();
  };

  // Scroll one "page" of cards at a time
  const scrollByPage = (dir) => track.scrollBy({ left: dir * track.clientWidth, behavior: "smooth" });
  prev.addEventListener("click", () => scrollByPage(-1));
  next.addEventListener("click", () => scrollByPage(1));

  track.addEventListener("scroll", updateButtons, { passive: true });
  window.addEventListener("resize", updateButtons);
  SauraI18n.onChange(render);
  render();
}

// Front-page picks: put a chosen product in a given carousel slot (1 = first card).
// The product that was in that slot swaps places with it, so nothing disappears.
// Only affects the front page; the catalogue keeps the PRODUCTS order.
const FRONT_PAGE_PICKS = {
  men: { 1: "peak-tee-men" },
  women: {},
};

// The rest of each carousel is shuffled on every visit, so it doesn't open on five tees in a row.
// Shuffled once per page load (not on every redraw), so switching language keeps the order.
const shuffled = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {   // Fisher–Yates: every order equally likely
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
const FRONT_PAGE_ORDER = {
  men: shuffled(PRODUCTS.filter((p) => inCollection(p, "men"))),
  women: shuffled(PRODUCTS.filter((p) => inCollection(p, "women"))),
};

// The front page shows every colour of every product as its own card (4 products × 6 colours
// = 24 cards per carousel), each product's colours in a random order (fixed per page load), so
// the first screen isn't all olive (most products' main colour).
const FRONT_PAGE_COLOURS = Object.fromEntries(PRODUCTS.map((p) => [p.id, shuffled(coloursOf(p))]));

// A copy of a product that stands for one of its colours (productCard reads cardColour)
const inColour = (p, colour) => ({ ...p, colour, cardColour: colour });

function frontPageItems(gender) {
  const items = [...FRONT_PAGE_ORDER[gender]];
  Object.entries(FRONT_PAGE_PICKS[gender] || {}).forEach(([slot, id]) => {
    const to = slot - 1;
    const from = items.findIndex((p) => p.id === id);
    if (from !== -1 && to < items.length) [items[to], items[from]] = [items[from], items[to]];
  });
  // Deal the colours out in rounds: first every product in one colour, then every
  // product in its next colour, and so on. That way the same garment never sits next to
  // itself, and the first screen shows each product once.
  const rounds = Math.max(...items.map((p) => FRONT_PAGE_COLOURS[p.id].length));
  const left = Object.fromEntries(items.map((p) => [p.id, [...FRONT_PAGE_COLOURS[p.id]]]));
  const cards = [];
  for (let r = 0; r < rounds; r++) {
    items.forEach((p) => {
      const colours = left[p.id];
      if (!colours.length) return;
      // Take this product's next colour, unless it matches the card before it: then the
      // next one that doesn't (two black cards side by side look like one product)
      const previous = cards.length ? cards[cards.length - 1].colour : null;
      const i = Math.max(0, colours.findIndex((c) => c !== previous));
      cards.push(inColour(p, colours.splice(i, 1)[0]));
    });
  }
  return cards;
}

document.querySelectorAll(".carousel[data-gender]").forEach((carousel) =>
  initCarousel(carousel, () => frontPageItems(carousel.dataset.gender)));

// ---------- Shop by sport (front page): rotating pieces on hover ----------
// Hovering a sport card swaps its text for a few pieces of that sport, one at a time:
// a small photo with the piece's name and price, changing every SHOWCASE_EVERY ms.
// Pick the pieces here (product ids):
const SPORT_SHOWCASE = {
  gym:      ["peak-tee-men", "peak-hoodie-men", "peak-bra-women"],
  crossfit: ["peak-croptop-women", "peak-leggings-women", "peak-shorts-men"],
  running:  ["peak-tank-men", "peak-joggers-women", "peak-shorts-men"],
};
const SHOWCASE_EVERY = 3000;

function initSportShowcase(card) {
  const pieces = (SPORT_SHOWCASE[card.dataset.sport] || []).map(findProduct).filter(Boolean);
  if (!pieces.length) return;

  // The card text and the piece share one spot (.sport-copy); hovering swaps them.
  // The photos are only downloaded on the first hover.
  const text = card.querySelector("p");
  const copy = document.createElement("div");
  copy.className = "sport-copy";
  text.replaceWith(copy);
  const piece = document.createElement("div");
  piece.className = "sport-piece";
  piece.setAttribute("aria-hidden", "true");
  piece.innerHTML = `
    <div class="sport-piece-photo">${pieces.map((p) => `<img data-src="${imageFor(p, p.colour)}" alt="">`).join("")}</div>
    <p class="sport-piece-name"></p>`;
  copy.append(text, piece);
  const photos = piece.querySelectorAll("img");
  const name = piece.querySelector(".sport-piece-name");

  let current = 0;
  let timer = null;
  const show = (i) => {
    current = i;
    photos.forEach((img, n) => img.classList.toggle("is-active", n === i));
    name.innerHTML = `${displayName(pieces[i])}<br>${formatPrice(pieces[i].price)}`;
  };
  const stop = () => { clearInterval(timer); timer = null; };

  const canHover = window.matchMedia("(hover: hover)").matches;
  const wideEnough = window.matchMedia("(min-width: 761px)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  card.addEventListener("mouseenter", () => {
    if (!canHover || !wideEnough.matches) return;   // phones: the still image only
    photos.forEach((img) => { if (!img.src) img.src = img.dataset.src; });
    stop();                                          // never two timers at once
    show(current);
    if (!reduceMotion && pieces.length > 1) {
      timer = setInterval(() => show((current + 1) % pieces.length), SHOWCASE_EVERY);
    }
  });
  card.addEventListener("mouseleave", () => {
    stop();
    current = (current + 1) % pieces.length;   // next hover starts with the following piece
  });
  SauraI18n.onChange(() => show(current));     // name and price in the new language
  show(current);
}
document.querySelectorAll(".sports .pillar[data-sport]").forEach(initSportShowcase);

// ---------- Catalogue (products page) ----------
function initCatalogue(grid) {
  const genderButtons = document.querySelectorAll("[data-filter-gender]");
  const sportButtons = document.querySelectorAll("[data-filter-sport]");
  const typeSelect = document.getElementById("filter-type");
  const params = new URLSearchParams(location.search);
  const types = [...new Set(PRODUCTS.map((p) => p.type))];

  const state = {
    gender: ["men", "women"].includes(params.get("gender")) ? params.get("gender") : "all",
    type: types.includes(params.get("type")) ? params.get("type") : "all",
    sport: SPORTS.includes(params.get("sport")) ? params.get("sport") : "all",
  };

  // Type dropdown: only the types that exist in the catalogue, in the current language
  const renderTypeOptions = () => {
    typeSelect.replaceChildren(
      new Option(t("filter.allTypes"), "all"),
      ...types.map((type) => new Option(t(`type.${type}`), type)),
    );
  };

  const render = () => {
    const items = PRODUCTS.filter((p) =>
      (state.gender === "all" || inCollection(p, state.gender)) &&
      (state.type === "all" || p.type === state.type) &&
      (state.sport === "all" || sportsOf(p).includes(state.sport)));

    grid.innerHTML = items.length
      ? items.map(productCard).join("")
      : `<p class="catalogue-empty">${t("catalogue.empty")}</p>`;

    genderButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filterGender === state.gender)));
    sportButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filterSport === state.sport)));
    typeSelect.value = state.type;

    // Keep the URL shareable, e.g. products.html?gender=women&sport=running&type=shorts
    const query = new URLSearchParams();
    if (state.gender !== "all") query.set("gender", state.gender);
    if (state.sport !== "all") query.set("sport", state.sport);
    if (state.type !== "all") query.set("type", state.type);
    history.replaceState(null, "", query.toString() ? `?${query}` : location.pathname);
  };

  genderButtons.forEach((b) => b.addEventListener("click", () => { state.gender = b.dataset.filterGender; render(); }));
  sportButtons.forEach((b) => b.addEventListener("click", () => { state.sport = b.dataset.filterSport; render(); }));
  typeSelect.addEventListener("change", () => { state.type = typeSelect.value; render(); });
  SauraI18n.onChange(() => { renderTypeOptions(); render(); });
  renderTypeOptions();
  render();
}

const catalogueGrid = document.getElementById("product-grid");
if (catalogueGrid) initCatalogue(catalogueGrid);

// ---------- Product page (product.html?id=…) ----------
function initProductPage(root) {
  const params = new URLSearchParams(location.search);
  const product = findProduct(params.get("id"));
  // Start on the colour in the URL (e.g. &colour=navy) if the product has it
  let colour = product && coloursOf(product).includes(params.get("colour")) ? params.get("colour") : product?.colour;
  let size = product ? savedSize(product) : null;   // last size picked for this kind of garment, if any
  let scale = currentScale();
  let note = "";   // message under the buttons: "Added to cart" / "Checkout coming soon"
  // The photos for the current colour: the front, then the back as a 2nd photo (if there is one)
  const photosFor = () => [
    { view: "front", src: imageFor(product, colour) },
    { view: "back", src: backFor(product, colour) },
  ].filter((ph) => ph.src);
  const photoAlt = (view) => `${displayName(product)} — ${t(`colour.${colour}`)}${view === "back" ? ` (${t("pd.backView")})` : ""}`;

  const notFound = () => `
    <div class="pd-missing">
      <h1 class="page-title">${t("pd.notFound")}</h1>
      <a href="products.html" class="btn">${t("pd.back")}</a>
    </div>`;

  const swatches = () => coloursOf(product).map((key) => `
          <button type="button" class="swatch" role="radio" data-colour="${key}"
            aria-checked="${key === colour}" aria-label="${t(`colour.${key}`)}" title="${t(`colour.${key}`)}"
            style="--swatch: ${COLOURS[key]}"></button>`).join("");

  // Same squares as the colours, with the size written inside (in the chosen scale)
  const sizeButtons = () => SIZES.map((key, i) => `
          <button type="button" class="swatch swatch--size" role="radio" data-size="${key}"
            aria-checked="${key === size}" aria-label="${sizeLabel(key, product.gender, scale)}">${SIZE_SCALES[scale][product.gender][i]}</button>`).join("");
  const sizeName = () => size ? sizeLabel(size, product.gender, scale) : t("pd.sizeNone");

  // Size guide: one row per size, labelled in the chosen scale, with body measurements in cm
  const sizeGuide = () => {
    const guide = SIZE_GUIDE[product.gender];
    const cols = Object.keys(guide);
    return `
            <table class="pd-guide-table">
              <thead><tr><th>${t("pd.size")}</th>${cols.map((c) => `<th>${t(`pd.measure.${c}`)}</th>`).join("")}</tr></thead>
              <tbody>${SIZES.map((key, i) => `<tr${key === size ? ' class="is-picked"' : ""}><td>${SIZE_SCALES[scale][product.gender][i]}</td>${cols.map((c) => `<td>${guide[c][i]}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>`;
  };

  const render = () => {
    if (!product) {
      document.title = `${t("pd.notFound")} — Saura`;
      root.innerHTML = notFound();
      return;
    }
    const p = product;
    document.title = `${displayName(p)} — Saura`;
    // Related products: for now, the other products of the same type in the same collection
    const related = PRODUCTS.filter((x) => x.type === p.type && x.gender === p.gender && x.id !== p.id);

    root.innerHTML = `
      <nav class="breadcrumb" aria-label="${t("pd.breadcrumb")}">
        <a href="products.html">${t("pd.crumb")}</a><span aria-hidden="true">/</span>
        <a href="products.html?type=${p.type}">${t(`type.${p.type}`)}</a><span aria-hidden="true">/</span>
        <span aria-current="page">${displayName(p)}</span>
      </nav>

      <div class="pd-layout">
        <!-- Front photo, then the back as a 2nd photo: stacked on desktop (the details stay
             in view beside them), swiped sideways on phones with two dots underneath -->
        <div class="pd-gallery">
          <div class="pd-photos" tabindex="0" aria-label="${t("pd.view")}">
            ${photosFor().length
              ? photosFor().map((ph) => `<div class="pd-photo" data-view="${ph.view}"><img src="${ph.src}" alt="${photoAlt(ph.view)}"></div>`).join("")
              : `<div class="pd-photo">${garment(p.type)}</div>`}
          </div>
          ${photosFor().length > 1 ? `<div class="pd-dots" aria-hidden="true">${photosFor().map((_, i) => `<span${i ? "" : ' class="is-active"'}></span>`).join("")}</div>` : ""}
        </div>

        <div class="pd-details">
          <p class="eyebrow">${t(`typeOne.${p.type}`)} · ${t(`gender.${p.gender}`)}</p>
          <h1 class="pd-title">${displayName(p)}</h1>
          <p class="pd-tagline">${DESIGNS[p.design]}</p>
          <p class="pd-price">${formatPrice(p.price)}</p>

          <div class="pd-sizes">
            <div class="pd-option-head">
              <p class="pd-label">${t("pd.size")}: <strong id="pd-size-name">${sizeName()}</strong></p>
              <label class="visually-hidden" for="pd-size-scale">${t("pd.sizeScale")}</label>
              <select id="pd-size-scale" class="filter-select pd-scale">
                ${Object.keys(SIZE_SCALES).map((key) => `<option value="${key}"${key === scale ? " selected" : ""}>${key.toUpperCase()}</option>`).join("")}
              </select>
            </div>
            <div class="swatches" role="radiogroup" aria-label="${t("pd.size")}">${sizeButtons()}</div>
            <details class="pd-guide">
              <summary>${t("pd.sizeGuide")}</summary>
              <div class="pd-guide-body">${sizeGuide()}</div>
              <p class="pd-guide-note">${t("pd.sizeGuideNote")}</p>
            </details>
          </div>

          <div class="pd-colours">
            <p class="pd-label">${t("pd.colour")}: <strong id="pd-colour-name">${t(`colour.${colour}`)}</strong></p>
            <div class="swatches" role="radiogroup" aria-label="${t("pd.colour")}">${swatches()}</div>
          </div>

          <div class="pd-actions">
            <button type="button" class="btn" id="pd-add">${t("pd.add")}</button>
            <button type="button" class="btn btn-ghost" id="pd-buy">${t("pd.buy")}</button>
          </div>
          <p class="pd-note" id="pd-note" aria-live="polite">${note}</p>

          <div class="pd-description">
            <h2 class="pd-subhead">${t("pd.description")}</h2>
            <p>${t(`desc.${p.type}`)}</p>
          </div>
        </div>
      </div>

      ${related.length ? `
      <section class="pd-related">
        <div class="carousel">
          <div class="carousel-head">
            <h2 class="carousel-title">${t("pd.related")}</h2>
            <div class="carousel-controls">
              <a href="products.html?type=${p.type}" class="carousel-link">${t("pd.viewAll")}</a>
              <button class="carousel-btn" data-dir="-1" aria-label="${t("pd.relatedPrev")}">←</button>
              <button class="carousel-btn" data-dir="1" aria-label="${t("pd.relatedNext")}">→</button>
            </div>
          </div>
          <div class="carousel-track" tabindex="0" aria-label="${t("pd.related")}"></div>
        </div>
      </section>` : ""}`;

    if (related.length) initCarousel(root.querySelector(".pd-related .carousel"), () => related);

    // Swap the photos in place when the colour changes, without redrawing the page
    const showPhoto = () => photosFor().forEach((ph) => {
      const img = root.querySelector(`.pd-photo[data-view="${ph.view}"] img`);
      if (img) { img.src = ph.src; img.alt = photoAlt(ph.view); }
    });
    // Phones: light up the dot of the photo that's in view
    const photosEl = root.querySelector(".pd-photos");
    const dots = root.querySelectorAll(".pd-dots span");
    photosEl.addEventListener("scroll", () => {
      const i = Math.round(photosEl.scrollLeft / photosEl.clientWidth);
      dots.forEach((d, n) => d.classList.toggle("is-active", n === i));
    }, { passive: true });

    // Colour picker: updates the label, and the photo when the product has one per colour
    root.querySelectorAll(".swatch[data-colour]").forEach((btn) => btn.addEventListener("click", () => {
      colour = btn.dataset.colour;
      root.querySelectorAll(".swatch[data-colour]").forEach((b) => b.setAttribute("aria-checked", String(b === btn)));
      root.querySelector("#pd-colour-name").textContent = t(`colour.${colour}`);

      if (p.variants) {
        showPhoto();
        // Keep the colour in the URL so the link can be shared
        const query = new URLSearchParams(location.search);
        query.set("colour", colour);
        history.replaceState(null, "", `?${query}`);
      }
    }));

    const noteEl = root.querySelector("#pd-note");
    const showNote = (key) => { note = t(key); noteEl.textContent = note; };
    const sizeNameEl = root.querySelector("#pd-size-name");

    // Size picker: remembers the letter size; the label shows it in the chosen scale
    const bindSizeButtons = () => root.querySelectorAll(".swatch--size").forEach((btn) => btn.addEventListener("click", () => {
      size = btn.dataset.size;
      saveSize(p, size);
      root.querySelectorAll(".swatch--size").forEach((b) => b.setAttribute("aria-checked", String(b === btn)));
      sizeNameEl.textContent = sizeName();
      guideEl.innerHTML = sizeGuide();   // highlight the picked size's row
      if (note === t("pd.sizeMissing")) showNote("");   // clear the "choose a size" reminder
    }));
    const guideEl = root.querySelector(".pd-guide-body");
    bindSizeButtons();

    // Scale dropdown: relabels the squares (the picked size stays picked) and is remembered
    root.querySelector("#pd-size-scale").addEventListener("change", (e) => {
      scale = e.target.value;
      try { localStorage.setItem(SCALE_KEY, scale); } catch (err) { /* only this page remembers it */ }
      root.querySelector(".pd-sizes .swatches").innerHTML = sizeButtons();
      bindSizeButtons();
      sizeNameEl.textContent = sizeName();
      guideEl.innerHTML = sizeGuide();   // size column follows the chosen scale
    });

    // Both buttons need a size first: otherwise show a reminder and jump to the sizes
    const needsSize = () => {
      if (size) return false;
      showNote("pd.sizeMissing");
      root.querySelector(".swatch--size").focus();
      return true;
    };

    root.querySelector("#pd-add").addEventListener("click", (e) => {
      if (needsSize()) return;
      SauraCart.add(p.id, colour, size);
      SauraCart.playAnimation(e.currentTarget, "is-added");   // orange ring around the button
      showNote("pd.added");
    });
    // Placeholder until checkout exists
    root.querySelector("#pd-buy").addEventListener("click", () => { if (!needsSize()) showNote("pd.buyNote"); });
  };

  SauraI18n.onChange(() => { note = ""; render(); });
  render();
}

const productRoot = document.getElementById("product-root");
if (productRoot) initProductPage(productRoot);
