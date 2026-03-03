/* ============================================================
   WWIDEMARKET — script.js
   Identidad Global. Estilo Elevado.
   ============================================================ */

'use strict';

/* ============================================================
   CURSOR PERSONALIZADO
   ============================================================ */
const curDot  = document.getElementById('cur');
const curRing = document.getElementById('cur-ring');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  curDot.style.left = mouseX + 'px';
  curDot.style.top  = mouseY + 'px';
});

(function animateRing() {
  ringX += (mouseX - ringX) * 0.11;
  ringY += (mouseY - ringY) * 0.11;
  curRing.style.left = ringX + 'px';
  curRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateRing);
})();

/* ============================================================
   NAVEGACION STICKY
   ============================================================ */
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('sticky', window.scrollY > 50);
});

/* ============================================================
   REVEAL AL HACER SCROLL (IntersectionObserver)
   ============================================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .reveal-l, .reveal-r').forEach((el) => {
  revealObserver.observe(el);
});

/* ============================================================
   NAVEGACION MOVIL
   ============================================================ */
function openMob() {
  document.getElementById('mobNav').classList.add('open');
}

function closeMob() {
  document.getElementById('mobNav').classList.remove('open');
}

/* ============================================================
   MONEDA Y LOCALIZACION
   COP es la moneda predeterminada (mercado colombiano)
   ============================================================ */

/**
 * Tasas de conversion relativas al USD base.
 * COP: 1 USD = ~4,000 COP (aprox. mercado actual)
 */
const RATES = {
  COP: 4000,   // Peso colombiano  — predeterminado
  USD: 1,      // Dolar estadounidense
  EUR: 0.92,   // Euro
  GBP: 0.79,   // Libra esterlina
  JPY: 150,    // Yen japones
  AED: 3.67,   // Dirham emiratense
  BRL: 5.10,   // Real brasileno
};

/** Simbolos de cada moneda */
const SYMBOLS = {
  COP: '$',
  USD: 'US$',
  EUR: '€',
  GBP: '£',
  JPY: '¥',
  AED: 'د.إ',
  BRL: 'R$',
};

/**
 * Sufijos opcionales para aclarar la moneda cuando el simbolo es ambiguo.
 * COP usa '$' que puede confundirse con USD, por eso agregamos ' COP'.
 */
const SUFFIXES = {
  COP: ' COP',
  USD: '',
  EUR: '',
  GBP: '',
  JPY: '',
  AED: '',
  BRL: '',
};

/** Moneda activa — COP por defecto */
let currentCurrency = 'COP';

/**
 * Formatea un precio base (en USD) a la moneda activa.
 * @param {number} baseUSD - Precio base en dolares
 * @returns {string} Precio formateado con simbolo y sufijo
 */
function fmtPrice(baseUSD) {
  const symbol  = SYMBOLS[currentCurrency];
  const suffix  = SUFFIXES[currentCurrency];
  const value   = Math.round(baseUSD * RATES[currentCurrency]);

  // Para COP usamos separador de miles con punto (formato colombiano)
  const formatted = currentCurrency === 'COP'
    ? value.toLocaleString('es-CO')
    : value.toLocaleString('en-US');

  return symbol + formatted + suffix;
}

/**
 * Se ejecuta al cambiar el selector de idioma/moneda.
 * @param {string} currency - Codigo ISO de la moneda seleccionada
 */
function changeLang(currency) {
  currentCurrency = currency;

  // Actualizar precio del producto personalizado en el studio
  document.getElementById('customPrice').textContent = fmtPrice(CUSTOM_BASE_PRICE);

  // Re-renderizar grillas con nuevos precios
  renderCollections(currentCat);
  renderShop(currentFilter);
  renderCart();

  showToast('Moneda cambiada a ' + currency);
}

/* ============================================================
   DATOS DE PRODUCTOS
   Precios en USD base — se convierten al mostrar
   ============================================================ */
const PRODUCTS = [
  { id: 1, name: 'Camiseta Signature',    cat: 'tshirts',     tag: 'Nuevo',     img: './img/cam-1.webp',    basePrice: 10,  filter: 'new'     },
  { id: 2, name: 'Gorra Global',          cat: 'caps',        tag: 'Limitado',  img: './img/gorra-1.webp',    basePrice: 6.5,  filter: 'limited' },
  { id: 3, name: 'Peluche Wwide Bear',    cat: 'plush',       tag: 'Collab',    img: './img/bear-1.jpg',    basePrice: 12.9, filter: 'collab'  },
  { id: 4, name: 'Camiseta Statement',    cat: 'tshirts',     tag: '',          img: './img/cam-2.webp',    basePrice: 12,  filter: 'all'     },
  { id: 5, name: 'Gorra Elite',           cat: 'caps',        tag: 'Nuevo',     img: './img/gorra-2.jpg',    basePrice: 7.5,  filter: 'new'     },
  { id: 6, name: 'Llavero Dorado',        cat: 'accessories', tag: '',          img: './img/llavero-1.webp',    basePrice: 4.5,  filter: 'all'     },
  { id: 7, name: 'Hoodie Origin',         cat: 'tshirts',     tag: 'Limitado',  img: './img/cam-3.webp',    basePrice: 18.0, filter: 'limited' },
  { id: 8, name: 'Peluche Collab',        cat: 'plush',       tag: 'Collab',    img: './img/bear-2.webp',    basePrice: 16.0, filter: 'collab'  },
];

const SHOP_ITEMS = [
  { name: 'Noir Signature',        img: './img/shop-1.webp', basePrice: 89,  tag: 'Nuevo',    filter: 'new'     },
  { name: 'Gorra Edicion Dorada',  img: './img/shop-2.webp', basePrice: 55,  tag: 'Limitado', filter: 'limited' },
  { name: 'Peluche Artesanal',     img: './img/shop-3.jpg', basePrice: 10, tag: 'Collab',   filter: 'collab'  },
  { name: 'Camiseta Heritage',     img: './img/shop-4.webp', basePrice: 16,  tag: '',         filter: 'all'     },
  { name: 'Set de Pines Wwide',    img: './img/shop-5.jpg', basePrice: 3.8,  tag: 'Nuevo',    filter: 'new'     },
  { name: 'Hoodie Collector',      img: './img/shop-6.webp', basePrice: 30, tag: 'Limitado', filter: 'limited' },
];

/* ============================================================
   SECCION COLECCIONES
   ============================================================ */
let currentCat = 'all';

/**
 * Renderiza la grilla de colecciones filtrada por categoria.
 * @param {string} cat - Categoria seleccionada
 */
function renderCollections(cat) {
  currentCat = cat;
  const grid = document.getElementById('prodGrid');
  const list = cat === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.cat === cat);

  grid.innerHTML = list.map((p) => `
    <div class="prod-card">
      <div class="prod-thumb">
        <img class="prod-img" src="${p.img}" alt="${p.name}">
        ${p.tag ? `<div class="prod-tag">${p.tag}</div>` : ''}
        <div class="prod-overlay">
          <button class="ov-btn" onclick="addToCart('${p.name}', ${p.basePrice}, '${p.img}')">
            Agregar al Carrito
          </button>
          <button class="ov-btn-o">Vista Rapida</button>
        </div>
      </div>
      <div class="prod-name">${p.name}</div>
      <div class="prod-cat">WWIDEMARKET &mdash; ${p.cat.toUpperCase()}</div>
      <div class="prod-price">${fmtPrice(p.basePrice)}</div>
    </div>
  `).join('');
}

/**
 * Cambia la pestana de categoria activa.
 * @param {HTMLElement} btn - Boton clicado
 * @param {string} cat - Categoria seleccionada
 */
function filterCat(btn, cat) {
  document.querySelectorAll('.cat-btn').forEach((b) => b.classList.remove('on'));
  btn.classList.add('on');
  renderCollections(cat);
}

// Render inicial con COP
renderCollections('all');

/* ============================================================
   SECCION TIENDA
   ============================================================ */
let currentFilter = 'all';

/**
 * Renderiza el mosaico de tienda filtrado por etiqueta.
 * @param {string} filter - Filtro seleccionado
 */
function renderShop(filter) {
  currentFilter = filter;
  const mosaic = document.getElementById('shopMosaic');
  const list   = filter === 'all' ? SHOP_ITEMS : SHOP_ITEMS.filter((p) => p.filter === filter);

  mosaic.innerHTML = list.map((p) => `
    <div class="shop-tile">
      <img class="shop-tile-img" src="${p.img}" alt="${p.name}">
      ${p.tag ? `<div class="prod-tag">${p.tag}</div>` : ''}
      <div class="shop-tile-cap">
        <div class="stile-name">${p.name}</div>
        <div class="stile-price">${fmtPrice(p.basePrice)}</div>
        <button class="stile-add" onclick="addToCart('${p.name}', ${p.basePrice}, '${p.img}')">
          Agregar al Carrito
        </button>
      </div>
    </div>
  `).join('');
}

/**
 * Cambia el filtro activo de la tienda.
 * @param {HTMLElement} btn
 * @param {string} filter
 */
function setFilter(btn, filter) {
  document.querySelectorAll('.flt-btn').forEach((b) => b.classList.remove('on'));
  btn.classList.add('on');
  renderShop(filter);
}

// Render inicial
renderShop('all');

/* ============================================================
   CARRITO DE COMPRAS
   ============================================================ */
let cart = [];

/**
 * Agrega un producto al carrito y actualiza la UI.
 * @param {string} name       - Nombre del producto
 * @param {number} basePrice  - Precio base en USD
 * @param {string} img        - Ruta de la imagen del producto
 */
function addToCart(name, basePrice, img) {
  cart.push({ name, basePrice, img });
  renderCart();
  showToast(name + ' — agregado al carrito');
}

/**
 * Elimina un producto del carrito por indice.
 * @param {number} index
 */
function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

/**
 * Re-renderiza el contenido del carrito lateral.
 */
function renderCart() {
  const count  = cart.length;
  const bodyEl = document.getElementById('cdBody');
  const footEl = document.getElementById('cdFoot');

  // Actualizar badge del boton de carrito
  document.getElementById('cartCount').textContent = count;

  if (!count) {
    bodyEl.innerHTML = '<div class="cd-empty">&mdash; Tu carrito est&aacute; vac&iacute;o &mdash;</div>';
    footEl.style.display = 'none';
    return;
  }

  footEl.style.display = 'block';

  let totalUSD = 0;
  bodyEl.innerHTML = cart.map((item, i) => {
    totalUSD += item.basePrice;
    return `
      <div class="cd-item">
        <div class="cd-item-thumb">
          <img class="cd-item-img" src="${item.img}" alt="${item.name}">
        </div>
        <div>
          <div class="cd-item-name">${item.name}</div>
          <div class="cd-item-sub">Coleccion WWIDEMARKET</div>
          <div class="cd-item-price">${fmtPrice(item.basePrice)}</div>
          <button class="cd-item-rm" onclick="removeFromCart(${i})">Eliminar</button>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('cdTotalVal').textContent = fmtPrice(totalUSD);
}

/** Abre el carrito lateral. */
function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartScrim').classList.add('open');
}

/** Cierra el carrito lateral. */
function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartScrim').classList.remove('open');
}

/* ============================================================
   NOTIFICACION TOAST
   ============================================================ */
let toastTimeout;

/**
 * Muestra una notificacion temporal en pantalla.
 * @param {string} message - Texto del mensaje
 */
function showToast(message) {
  const toastEl = document.getElementById('toast');
  toastEl.textContent = message;
  toastEl.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2800);
}

/* ============================================================
   ESTUDIO DE PERSONALIZACION (PREVIEW EN VIVO)
   ============================================================ */

/** Precio base del diseno personalizado en USD */
const CUSTOM_BASE_PRICE = 149;

/** Colores claros donde el texto debe ser oscuro en lugar de dorado */
const LIGHT_COLORS = ['#f4f1ec', '#d4c4a8', '#b2bec3', '#c8a96e'];

// Inicializar precio en COP al cargar la pagina
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('customPrice').textContent = fmtPrice(CUSTOM_BASE_PRICE);
});

/**
 * Actualiza el color de la camiseta en el preview SVG.
 * @param {string} color     - Valor hexadecimal del color
 * @param {HTMLElement} el   - Elemento swatch clicado
 */
function setColor(color, el) {
  document.getElementById('tshirtPath').setAttribute('fill', color);
  document.querySelectorAll('.sw').forEach((s) => s.classList.remove('on'));
  el.classList.add('on');

  // Ajuste automatico del color del texto segun el fondo
  const textFill = LIGHT_COLORS.includes(color) ? '#141414' : '#c8a96e';
  document.getElementById('tshirtTxt').setAttribute('fill', textFill);
}

/**
 * Selecciona una talla en el studio.
 * @param {HTMLElement} btn
 */
function setSize(btn) {
  document.querySelectorAll('.sz-btn').forEach((b) => b.classList.remove('on'));
  btn.classList.add('on');
}

/**
 * Actualiza el texto del preview de camiseta en tiempo real.
 * @param {string} value - Valor del campo de texto
 */
function updatePreviewText(value) {
  const text = (value.trim() || 'WWIDEMARKET').toUpperCase().substring(0, 16);
  document.getElementById('tshirtTxt').textContent = text;
}

/**
 * Agrega el diseno personalizado al carrito.
 */
function addCustom() {
  const inputVal  = document.getElementById('customTxt').value.trim();
  const labelText = inputVal || 'Diseno Personalizado';
  const sizeBtn   = document.querySelector('.sz-btn.on');
  const size      = sizeBtn ? sizeBtn.textContent : 'M';

  addToCart('Camiseta Custom — ' + labelText + ' (' + size + ')', CUSTOM_BASE_PRICE, './img/custom-tee.webp');
  openCart();
}

/* ============================================================
   FORMULARIO DE CONTACTO
   ============================================================ */

/**
 * Maneja el envio del formulario de contacto.
 * @param {Event} e
 */
function handleForm(e) {
  e.preventDefault();
  showToast('Mensaje enviado — Te contactaremos pronto');
  e.target.reset();
}
