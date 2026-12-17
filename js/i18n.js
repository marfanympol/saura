// SAURA — English / Spanish translations.
// English lives in the HTML itself. Elements marked data-i18n="key" get their
// content swapped from ES below; data-i18n-attr="attr:key; attr:key" does the
// same for attributes (aria-label, alt, content…). UI holds the strings that
// scripts build at runtime (product cards, filters, menu labels).
// A key missing from ES keeps its English text — that's how the "Built to move"
// slogan, "Co-founder", the sport names (Gym-wear, Crossfit, Running) and the
// Men / Women labels stay in English on the Spanish site, on purpose.

const ES = {
  // Page meta
  "meta.home.desc": "Saura es ropa de rendimiento pensada para entrenar y para el día a día. Prendas fiables con energía de sobra.",
  "meta.products.title": "Productos — Saura",
  "meta.product.desc": "Ropa deportiva Saura: diseño, precio, colores y descripción del producto.",
  "meta.products.desc": "Compra ropa deportiva Saura para hombre y mujer: prendas de rendimiento hechas para entrenar y para el día a día.",

  // Shared: nav, footer, language switch
  "nav.brand": "La marca",
  "nav.products": "Productos",
  "nav.team": "Equipo",
  "nav.contact": "Contacto",
  "nav.cta": "Contáctanos",
  "logo.home": "Saura — inicio",
  "lang.label": "Idioma",
  "footer.rights": "Saura. Todos los derechos reservados.",
  "footer.top": "Volver arriba ↑",

  // Hero
  "hero.eyebrow": "Rendimiento y día a día",
  "hero.lead": "Ropa diseñada para entrenar y pensada para la calle. Fiable cuando importa, impecable incluso cuando no hace falta.",
  "hero.discover": "Descubre Saura",
  "hero.contact": "Contáctanos",
  "hero.scroll": "Ir a la sección de la marca",

  // Marquee
  "marquee.reliable": "Fiable",
  "marquee.relentless": "Incansable",
  "marquee.versatile": "Versátil",

  // Brand
  "brand.eyebrow": "La marca",
  "brand.title": "Ropa que aguanta el ritmo.<br>Estilo que perdura.",
  "brand.p1": "Saura nació de una idea sencilla: la ropa con la que entrenas debería ser tan buena que no quieras quitártela. Diseñamos ropa deportiva que rinde bajo presión, resiste lavado tras lavado y queda bien tanto en la pista como cuando sales por la noche.",
  "brand.p2": "Sin artificios, sin concesiones: solo prendas de calidad con energía de serie.",
  "pillar.reliable.title": "Fiable",
  "pillar.reliable.text": "Tejidos duraderos y una confección cuidada. Hechas para usarse a fondo y a menudo.",
  "pillar.relentless.title": "Incansable",
  "pillar.relentless.text": "Diseño atrevido que aporta energía a cada repetición, cada carrera, cada día.",
  "pillar.versatile.title": "Versátil",
  "pillar.versatile.text": "Cortes y colores que pasan sin esfuerzo del entrenamiento a tu día a día.",

  // Products section (front page)
  "products.eyebrow": "La colección",
  "products.title": "Equipación para<br>cada sesión.",
  "products.shopAll": "Ver todo",
  "carousel.viewAll": "Ver todo",
  "carousel.men.prev": "Productos de hombre anteriores",
  "carousel.men.next": "Siguientes productos de hombre",
  "carousel.men.track": "Productos de hombre",
  "carousel.women.prev": "Productos de mujer anteriores",
  "carousel.women.next": "Siguientes productos de mujer",
  "carousel.women.track": "Productos de mujer",

  // Shop by sport (the sport names themselves stay in English)
  "sports.title": "Compra por deporte",
  "sport.gym.text": "Camisetas ajustadas que evacúan el sudor y pantalones cortos elásticos que te dan libertad para levantar peso sin engancharte en las máquinas.",
  "sport.crossfit.text": "Pantalones cortos y mallas que se estiran, transpiran y mantienen su forma en cada entrenamiento.",
  "sport.running.text": "Capas ligeras de secado rápido, con costuras planas, paneles de malla y detalles reflectantes para sumar kilómetros sin rozaduras.",

  // Team
  "team.eyebrow": "El equipo",
  "team.title": "Las personas<br>detrás de Saura.",

  // Contact
  "contact.eyebrow": "Contacto",
  "contact.title": "Hablemos.",
  "contact.lead": "¿Tienes preguntas, propuestas de colaboración o consultas de prensa? ¿O quieres saber cuándo lanzamos? Escríbenos.",
  "contact.email": "Correo",
  "contact.social": "Redes",
  "contact.write": "Escríbenos",

  // Products page
  "shop.eyebrow": "Tienda",
  "shop.title": 'La <span class="accent">colección.</span>',
  "shop.lead": "Prendas de rendimiento para hombre y mujer. Hechas para entrenar, pensadas para todo lo que viene después.",
  "filter.label": "Filtrar por colección",
  "filter.all": "Todo",
  "filter.sportLabel": "Filtrar por deporte",
  "filter.allSports": "Todos los deportes",
  "filter.typeLabel": "Tipo de producto",
};

const UI = {
  en: {
    "menu.open": "Open menu",
    "menu.close": "Close menu",
    "gender.men": "Men",
    "gender.women": "Women",
    "gender.unisex": "Unisex",
    "colour.black": "Black", "colour.white": "White", "colour.grey": "Grey",
    "colour.navy": "Navy", "colour.green": "Green", "colour.black-premium": "Premium black",
    "colour.olive": "Olive", "colour.blue": "Blue", "colour.red": "Red",
    "colour.sand": "Sand", "colour.rose": "Rose", "colour.ice": "Ice blue",
    "product.colours": "{n} colours",
    "tag.new": "New",
    "catalogue.empty": "No products match these filters yet.",
    "filter.allTypes": "All types",
    "type.tee": "Tees", "type.tank": "Tank tops", "type.hoodie": "Hoodies", "type.jacket": "Jackets",
    "type.shorts": "Shorts", "type.joggers": "Joggers", "type.leggings": "Leggings", "type.bra": "Sports bras",
    "typeOne.tee": "T-shirt", "typeOne.hoodie": "Hoodie", "typeOne.joggers": "Joggers", "typeOne.shorts": "Shorts",
    "typeOne.leggings": "Leggings", "typeOne.tank": "Tank top",
    "type.longsleeve": "Long sleeves", "type.compression": "Compression tops", "type.quarterzip": "Quarter-zips",
    "type.croptop": "Crop tops", "type.croppedhoodie": "Cropped hoodies", "type.bikershorts": "Biker shorts",
    "typeOne.longsleeve": "Long-sleeve top", "typeOne.compression": "Compression top", "typeOne.quarterzip": "Quarter-zip",
    "typeOne.jacket": "Training jacket", "typeOne.bra": "Sports bra", "typeOne.croptop": "Crop top",
    "typeOne.croppedhoodie": "Cropped hoodie", "typeOne.bikershorts": "Biker shorts",

    // Product page (descriptions are placeholder copy, one per product type)
    "pd.crumb": "Products",
    "pd.breadcrumb": "Breadcrumb",
    "pd.size": "Size",
    "pd.sizeNone": "Choose one",
    "pd.sizeScale": "Size chart",
    "pd.sizeMissing": "Please choose a size first.",
    "pd.colour": "Colour",
    "pd.add": "Add to cart",
    "pd.added": "Added to cart.",
    "pd.buy": "Buy now",
    "pd.buyNote": "Checkout isn't available yet. Coming soon.",
    "pd.description": "Description",
    "pd.notFound": "Product not found",
    "pd.back": "Back to all products",
    "pd.related": "Related products",
    "pd.viewAll": "View all",
    "pd.relatedPrev": "Previous related products",
    "pd.relatedNext": "Next related products",
    "pd.view": "Product photos",
    "pd.sizeGuide": "Size guide",
    "pd.sizeGuideNote": "Body measurements in cm. Between sizes? Size up for a relaxed fit.",
    "pd.measure.chest": "Chest", "pd.measure.bust": "Bust", "pd.measure.waist": "Waist", "pd.measure.hips": "Hips",
    "pd.frontView": "Front",
    "pd.backView": "Back",
    "desc.tee": "Raglan-sleeve training tee with an athletic fit. Moves with you through every lift, looks clean after.",
    "desc.hoodie": "Relaxed hoodie with a full hood and front pocket. For warm-ups, cool-downs and the walk home.",
    "desc.joggers": "Tapered joggers with a drawcord waist and cuffed ankles. Room to move, a clean line below the knee.",
    "desc.shorts": "Above-the-knee training shorts with a drawcord waist. Nothing in the way of squats or sprints.",
    "desc.leggings": "High-waisted, full-length leggings with a wide waistband that stays put through every squat and stride.",
    "desc.tank": "Sleeveless training tank that leaves your shoulders free. For the sessions that heat up.",
    "desc.longsleeve": "Fitted long-sleeve top for cold mornings. Works on its own or under a hoodie.",
    "desc.compression": "Close-fitting compression top that stays in place through every rep. Wear it alone or under a tee.",
    "desc.quarterzip": "Quarter-zip for warm-ups and cold runs. Zip up to start, open up as you heat up.",
    "desc.jacket": "Lightweight full-zip training jacket for outdoor sessions and the trip to the gym.",
    "desc.bra": "Racerback sports bra with a wide underband for support in training and running.",
    "desc.croptop": "Cropped training tee made to pair with high-waisted leggings and shorts.",
    "desc.croppedhoodie": "Cropped hoodie that sits at the waist. Pairs with high-waisted leggings.",
    "desc.bikershorts": "High-waisted, mid-thigh biker shorts that won't ride up. For lifting, cycling and everything between.",

    // Cart
    "cart.label": "Cart",
    "cart.open": "Open cart, {n} items",
    "cart.openOne": "Open cart, 1 item",
    "cart.title": "Your cart",
    "cart.close": "Close cart",
    "cart.remove": "Remove {name}",
    "cart.subtotal": "Subtotal",
    "cart.checkout": "Checkout · coming soon",
    "card.add": "Add {name} to cart",
    "card.sizePick": "Choose a size",
  },
  es: {
    "menu.open": "Abrir menú",
    "menu.close": "Cerrar menú",
    // gender.men / gender.women left out on purpose: "Men" and "Women" stay in English
    "gender.unisex": "Unisex",
    "colour.black": "Negro", "colour.white": "Blanco", "colour.grey": "Gris",
    "colour.navy": "Azul marino", "colour.green": "Verde", "colour.black-premium": "Negro premium",
    "product.colours": "{n} colores",
    "tag.new": "Nuevo",
    "catalogue.empty": "Todavía no hay productos con estos filtros.",
    "filter.allTypes": "Todos los tipos",
    "type.tee": "Camisetas", "type.tank": "Camisetas de tirantes", "type.hoodie": "Sudaderas", "type.jacket": "Chaquetas",
    "type.shorts": "Pantalones cortos", "type.joggers": "Joggers", "type.leggings": "Mallas", "type.bra": "Sujetadores deportivos",
    "typeOne.tee": "Camiseta", "typeOne.hoodie": "Sudadera", "typeOne.joggers": "Joggers", "typeOne.shorts": "Pantalón corto",
    "typeOne.leggings": "Mallas", "typeOne.tank": "Camiseta de tirantes",

    "pd.crumb": "Productos",
    "pd.breadcrumb": "Ruta de navegación",
    "pd.size": "Talla",
    "pd.sizeNone": "Elige una",
    "pd.sizeScale": "Sistema de tallas",
    "pd.sizeMissing": "Elige primero una talla.",
    "pd.colour": "Color",
    "pd.add": "Añadir al carrito",
    "pd.added": "Añadido al carrito.",
    "pd.buy": "Comprar ahora",
    "pd.buyNote": "El pago aún no está disponible. Próximamente.",
    "pd.description": "Descripción",
    "pd.notFound": "Producto no encontrado",
    "pd.back": "Volver a todos los productos",
    "pd.related": "Productos relacionados",
    "pd.viewAll": "Ver todo",
    "pd.relatedPrev": "Productos relacionados anteriores",
    "pd.relatedNext": "Siguientes productos relacionados",
    "desc.tee": "Una camiseta de entrenamiento ligera en un tejido técnico transpirable. Las mangas raglán te dan libertad en cada movimiento, las costuras planas la hacen cómoda en sesiones largas y los detalles reflectantes te mantienen visible en las carreras al amanecer. Hecha para el gimnasio, pensada para todo lo que viene después.",
    "desc.hoodie": "Una sudadera de felpa de peso medio para calentar, recuperar y todo lo que hay entre medias. Suave por dentro, resistente por fuera, con capucha ajustable, un amplio bolsillo frontal y puños acanalados que se quedan en su sitio.",
    "desc.joggers": "Joggers entallados en un tejido elástico que se mueve contigo. Cintura elástica con cordón, bolsillos con cremallera para llevar lo esencial seguro y puños en el tobillo que caen limpios sobre las zapatillas. Del entrenamiento a los días de descanso.",
    "desc.shorts": "Pantalón corto de entrenamiento en un tejido ligero, con un corte a medio muslo que no estorba. Cintura elástica con cordón, bolsillos con cremallera para llaves y móvil, y detalles reflectantes para las sesiones al amanecer o de noche.",
    "desc.leggings": "Mallas de talle alto en un tejido elástico con sujeción que mantiene su forma en cada sentadilla, zancada y estiramiento. Una cintura ancha que no se mueve, paneles contorneados y detalles reflectantes para las sesiones con poca luz.",
    "desc.tank": "Camiseta de tirantes con espalda nadadora en un tejido ligero y transpirable que aporta frescor cuando la sesión aprieta. La espalda abierta da total libertad a tus hombros, del gimnasio a la pista.",

    "cart.label": "Carrito",
    "cart.open": "Abrir carrito, {n} artículos",
    "cart.openOne": "Abrir carrito, 1 artículo",
    "cart.title": "Tu carrito",
    "cart.close": "Cerrar carrito",
    "cart.remove": "Quitar {name}",
    "cart.subtotal": "Subtotal",
    "cart.checkout": "Finalizar compra · próximamente",
    "card.add": "Añadir {name} al carrito",
    "card.sizePick": "Elige una talla",
  },
};

const LANGS = ["en", "es"];
const LOCALES = { en: "en-IE", es: "es-ES" };
const STORAGE_KEY = "saura-lang";

const SauraI18n = (() => {
  const listeners = [];
  const originals = new Map();   // element -> its English HTML and attributes
  let lang = "en";

  const parseAttrs = (el) => el.dataset.i18nAttr.split(";").map((pair) => pair.split(":").map((s) => s.trim()));

  const remember = (el) => {
    if (originals.has(el)) return originals.get(el);
    const saved = { html: el.innerHTML, attrs: {} };
    if (el.dataset.i18nAttr) parseAttrs(el).forEach(([attr]) => { saved.attrs[attr] = el.getAttribute(attr); });
    originals.set(el, saved);
    return saved;
  };

  const apply = () => {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const saved = remember(el);
      el.innerHTML = lang === "en" ? saved.html : (ES[el.dataset.i18n] ?? saved.html);
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const saved = remember(el);
      parseAttrs(el).forEach(([attr, key]) => {
        el.setAttribute(attr, lang === "en" ? saved.attrs[attr] : (ES[key] ?? saved.attrs[attr]));
      });
    });

    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
  };

  const set = (next) => {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage blocked: choice lasts this visit */ }
    apply();
    listeners.forEach((fn) => fn(lang));
  };

  // Saved choice first; first-time visitors get English
  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  lang = LANGS.includes(saved) ? saved : "en";
  apply();

  document.querySelectorAll("[data-lang]").forEach((btn) => btn.addEventListener("click", () => set(btn.dataset.lang)));

  return {
    get lang() { return lang; },
    get locale() { return LOCALES[lang]; },
    t: (key, vars = {}) => (UI[lang][key] ?? UI.en[key] ?? key).replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? ""),
    onChange: (fn) => listeners.push(fn),
  };
})();
