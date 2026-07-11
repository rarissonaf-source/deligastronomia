/* Renderização das vitrines de produtos, modal de detalhes e interações de UI. */

const ICONS = {
  cake: '<svg viewBox="0 0 48 48"><path d="M10 40h28l2-14H8l2 14Z"/><path d="M12 26c0-8 5-14 12-14s12 6 12 14"/><circle cx="24" cy="9" r="2.5"/></svg>',
  jar: '<svg viewBox="0 0 48 48"><path d="M16 6h16v6l4 4v22a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V16l4-4V6Z"/><line x1="16" y1="20" x2="32" y2="20"/></svg>',
  sweet: '<svg viewBox="0 0 48 48"><path d="M14 22h20l-2 18H16l-2-18Z"/><path d="M12 22c0-8 5-14 12-14s12 6 12 14"/></svg>'
};

function cardMediaHTML(product) {
  if (product.images && product.images.length) {
    return `<span class="product-card__media"><img src="${product.images[0]}" alt="${product.name}" loading="lazy"></span>`;
  }
  return `<span class="product-card__icon">${ICONS[product.icon]}</span>`;
}

function productCardHTML(product) {
  const hasPrice = product.purchasable !== false && product.sizes;
  const priceLine = hasPrice
    ? `<span class="product-card__from">a partir de ${Cart.formatBRL(Math.min(...product.sizes.map((s) => s.price)))}</span>`
    : '';
  const ctaLabel = hasPrice ? 'Ver detalhes' : 'Ver sabor';
  return `
    <button class="product-card ${product.images ? 'has-media' : `tint--${product.tint}`}" data-id="${product.id}">
      ${cardMediaHTML(product)}
      <span class="product-card__body">
        <span class="product-card__tag">${product.tag}</span>
        <span class="product-card__name">${product.name}</span>
        ${priceLine}
        <span class="product-card__cta">${ctaLabel} <span aria-hidden="true">&rarr;</span></span>
      </span>
    </button>`;
}

function renderGrids() {
  const grids = {
    bolos: document.getElementById('grid-bolos'),
    geleias: document.getElementById('grid-geleias'),
    'doces-cento': document.getElementById('grid-cento'),
    doces: document.getElementById('grid-doces')
  };
  Object.entries(grids).forEach(([cat, el]) => {
    if (!el) return;
    const items = DELI_PRODUCTS.filter((p) => p.category === cat);
    el.innerHTML = items.map(productCardHTML).join('');
  });
}

/* ---------- MODAL ---------- */
let activeProduct = null;
let selectedSizeIndex = 0;
let selectedImageIndex = 0;

const modal = document.getElementById('productModal');
const modalBody = document.getElementById('productModalBody');

function openProductModal(id) {
  const product = DELI_PRODUCTS.find((p) => p.id === id);
  if (!product) return;
  activeProduct = product;
  selectedSizeIndex = 0;
  selectedImageIndex = 0;
  renderModalBody();
  modal.classList.add('is-open');
  document.body.classList.add('no-scroll');
}

function closeProductModal() {
  modal.classList.remove('is-open');
  document.body.classList.remove('no-scroll');
  activeProduct = null;
}

function modalMediaHTML(product) {
  if (!product.images || !product.images.length) {
    return `<span class="product-card__icon product-card__icon--modal tint--${product.tint}">${ICONS[product.icon]}</span>`;
  }
  const dots = product.images.length > 1
    ? `<div class="modal-dots">${product.images
        .map((_, idx) => `<button class="modal-dot ${idx === selectedImageIndex ? 'is-active' : ''}" data-idx="${idx}"></button>`)
        .join('')}</div>`
    : '';
  return `
    <div class="modal-media">
      <img src="${product.images[selectedImageIndex]}" alt="${product.name}">
      ${dots}
    </div>`;
}

function renderModalBody() {
  const product = activeProduct;
  const purchasable = product.purchasable !== false && product.sizes;

  const sizesHTML = purchasable
    ? product.sizes
        .map(
          (s, idx) => `
      <button class="size-pill ${idx === selectedSizeIndex ? 'is-active' : ''}" data-idx="${idx}">
        <span>${s.label}</span>
        <strong>${Cart.formatBRL(s.price)}</strong>
      </button>`
        )
        .join('')
    : '';

  modalBody.innerHTML = `
    ${modalMediaHTML(product)}
    <span class="product-card__tag">${product.tag}</span>
    <h3>${product.name}</h3>
    <p class="modal-description">${product.description}</p>
    ${purchasable ? `<div class="size-pills">${sizesHTML}</div>
    <div class="qty-row">
      <span>Quantidade</span>
      <div class="qty-control">
        <button class="qty-btn" id="modalQtyDec">-</button>
        <span id="modalQtyValue">1</span>
        <button class="qty-btn" id="modalQtyInc">+</button>
      </div>
    </div>
    <button class="btn btn--gold btn--block" id="modalAddBtn">Adicionar ao carrinho</button>` : ''}
  `;

  if (product.images && product.images.length > 1) {
    modalBody.querySelectorAll('.modal-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        selectedImageIndex = Number(dot.dataset.idx);
        renderModalBody();
      });
    });
  }

  if (!purchasable) return;

  document.querySelectorAll('.size-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedSizeIndex = Number(btn.dataset.idx);
      renderModalBody();
    });
  });

  let qty = 1;
  const qtyValue = document.getElementById('modalQtyValue');
  document.getElementById('modalQtyDec').addEventListener('click', () => {
    qty = Math.max(1, qty - 1);
    qtyValue.textContent = qty;
  });
  document.getElementById('modalQtyInc').addEventListener('click', () => {
    qty += 1;
    qtyValue.textContent = qty;
  });
  document.getElementById('modalAddBtn').addEventListener('click', () => {
    const size = product.sizes[selectedSizeIndex];
    Cart.add(product.id, size.label, size.price, qty);
    closeProductModal();
    openCartDrawer();
  });
}

/* ---------- CART DRAWER ---------- */
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('overlay');

function openCartDrawer() {
  cartDrawer.classList.add('is-open');
  cartOverlay.classList.add('is-open');
  document.body.classList.add('no-scroll');
}

function closeCartDrawer() {
  cartDrawer.classList.remove('is-open');
  if (!modal.classList.contains('is-open')) {
    cartOverlay.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  }
}

function closeOverlay() {
  closeCartDrawer();
  closeProductModal();
  cartOverlay.classList.remove('is-open');
  document.body.classList.remove('no-scroll');
}

/* ---------- INIT ---------- */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  renderGrids();
  Cart.render();

  document.body.addEventListener('click', (e) => {
    const card = e.target.closest('.product-card');
    if (card) openProductModal(card.dataset.id);

    const openBtn = e.target.closest('[data-open-product]');
    if (openBtn) openProductModal(openBtn.dataset.openProduct);

    const catLink = e.target.closest('[data-scroll-to]');
    if (catLink) {
      e.preventDefault();
      document.getElementById(catLink.dataset.scrollTo)?.scrollIntoView({ behavior: 'smooth' });
    }

    const cartAction = e.target.closest('[data-action]');
    if (cartAction) {
      const { action, key } = cartAction.dataset;
      const item = Cart.items.find((i) => i.key === key);
      if (action === 'inc') Cart.updateQty(key, item.qty + 1);
      if (action === 'dec') Cart.updateQty(key, item.qty - 1);
      if (action === 'remove') Cart.remove(key);
    }
  });

  document.getElementById('cartToggle').addEventListener('click', openCartDrawer);
  document.getElementById('cartClose').addEventListener('click', closeCartDrawer);
  document.getElementById('modalClose').addEventListener('click', closeProductModal);
  document.getElementById('cartClearBtn').addEventListener('click', () => Cart.clear());
  cartOverlay.addEventListener('click', closeOverlay);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeOverlay();
  });

  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => mainNav.classList.remove('open'));
  });
});
