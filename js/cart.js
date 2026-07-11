/* Carrinho de pedidos - estado em localStorage, sem gateway de pagamento.
   O fechamento do pedido acontece via WhatsApp, como a Déli já trabalha. */

const CART_STORAGE_KEY = 'deli-cart';
const WHATSAPP_NUMBER = '5585991591977';

const Cart = {
  items: [],

  load() {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      this.items = raw ? JSON.parse(raw) : [];
    } catch (e) {
      this.items = [];
    }
  },

  save() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
  },

  add(productId, sizeLabel, unitPrice, qty) {
    const key = `${productId}__${sizeLabel}`;
    const existing = this.items.find((i) => i.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      const product = DELI_PRODUCTS.find((p) => p.id === productId);
      this.items.push({
        key,
        productId,
        name: product.name,
        sizeLabel,
        unitPrice,
        qty
      });
    }
    this.save();
    this.render();
  },

  updateQty(key, qty) {
    const item = this.items.find((i) => i.key === key);
    if (!item) return;
    if (qty <= 0) {
      this.remove(key);
      return;
    }
    item.qty = qty;
    this.save();
    this.render();
  },

  remove(key) {
    this.items = this.items.filter((i) => i.key !== key);
    this.save();
    this.render();
  },

  clear() {
    this.items = [];
    this.save();
    this.render();
  },

  total() {
    return this.items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);
  },

  count() {
    return this.items.reduce((sum, i) => sum + i.qty, 0);
  },

  formatBRL(value) {
    return `R$ ${value.toFixed(2).replace('.', ',')}`;
  },

  buildWhatsAppMessage() {
    const lines = ['Olá! Gostaria de fazer o seguinte pedido na Déli Gastronomia:', ''];
    this.items.forEach((i) => {
      lines.push(`• ${i.qty}x ${i.name} (${i.sizeLabel}) — ${this.formatBRL(i.unitPrice * i.qty)}`);
    });
    lines.push('', `Total: ${this.formatBRL(this.total())}`, '', 'Aguardo confirmação, obrigado(a)!');
    return lines.join('\n');
  },

  checkoutUrl() {
    const text = encodeURIComponent(this.buildWhatsAppMessage());
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
  },

  render() {
    const badge = document.getElementById('cartCount');
    const body = document.getElementById('cartBody');
    const totalEl = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('cartCheckoutBtn');
    if (!badge || !body || !totalEl) return;

    const count = this.count();
    badge.textContent = count;
    badge.classList.toggle('hidden', count === 0);

    if (this.items.length === 0) {
      body.innerHTML = '<p class="cart-empty">Seu carrinho está vazio. Adicione um bolo, geleia ou doce para começar seu pedido.</p>';
    } else {
      body.innerHTML = this.items
        .map(
          (i) => `
        <div class="cart-item" data-key="${i.key}">
          <div class="cart-item__info">
            <p class="cart-item__name">${i.name}</p>
            <p class="cart-item__size">${i.sizeLabel}</p>
            <p class="cart-item__price">${this.formatBRL(i.unitPrice)} / un.</p>
          </div>
          <div class="cart-item__qty">
            <button class="qty-btn" data-action="dec" data-key="${i.key}">-</button>
            <span>${i.qty}</span>
            <button class="qty-btn" data-action="inc" data-key="${i.key}">+</button>
          </div>
          <button class="cart-item__remove" data-action="remove" data-key="${i.key}" aria-label="Remover">×</button>
        </div>`
        )
        .join('');
    }

    totalEl.textContent = this.formatBRL(this.total());
    if (checkoutBtn) {
      checkoutBtn.href = this.checkoutUrl();
      checkoutBtn.classList.toggle('is-disabled', this.items.length === 0);
    }
  }
};

Cart.load();
