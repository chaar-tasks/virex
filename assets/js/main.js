// Lazy load all non-hero images
document.querySelectorAll('img:not(.hero-bg img):not(.footer-logo):not(.nav-inner .logo img)').forEach(function(img) {
  if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
  if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
});

// Make product card image + name clickable → product.html
document.querySelectorAll('.product-card').forEach(function(card) {
  var img  = card.querySelector('.product-img-wrap img');
  var name = card.querySelector('.product-name');

  [img, name].forEach(function(el) {
    if (!el) return;
    el.style.cursor = 'pointer';
    el.addEventListener('click', function(e) {
      // don't fire if user clicked a button inside the card
      if (e.target.closest('button')) return;
      window.location.href = 'product.html';
    });
  });
});

// Countdown Timer
(function () {
  const end = new Date().getTime() + 23 * 60 * 60 * 1000 + 45 * 60 * 1000;
  function pad(n) { return String(n).padStart(2, '0'); }
  function tick() {
    const diff = end - new Date().getTime();
    if (diff <= 0) return;
    document.getElementById('hours').textContent = pad(Math.floor(diff / 3600000));
    document.getElementById('minutes').textContent = pad(Math.floor((diff % 3600000) / 60000));
    document.getElementById('seconds').textContent = pad(Math.floor((diff % 60000) / 1000));
  }
  tick();
  setInterval(tick, 1000);
})();

// Wishlist toggle
document.querySelectorAll('.btn-wish-toggle').forEach(btn => {
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    const active = this.classList.toggle('active');
    const path = this.querySelector('path');
    if (path) path.setAttribute('fill', active ? '#e53e3e' : 'none');
    if (path) path.setAttribute('stroke', active ? '#e53e3e' : 'currentColor');
  });
});

// Size badge — one active per card
document.querySelectorAll('.size-badges').forEach(group => {
  const badges = group.querySelectorAll('.size-badge');
  // set first as active by default
  if (badges.length) badges[0].classList.add('active');
  badges.forEach(badge => {
    badge.addEventListener('click', function () {
      badges.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });
});

// Cart Drawer
(function () {
  const overlay = document.getElementById('cart-overlay');
  const drawer = document.getElementById('cart-drawer');
  const closeBtn = document.getElementById('cart-close');
  const continueBtn = document.getElementById('cart-continue');
  const cartIcon = document.querySelector('.nav-icon[aria-label="Cart"]');
  const cartItemsEl = document.getElementById('cart-items');
  const cartEmptyEl = document.getElementById('cart-empty-state');
  const cartFooterEl = document.getElementById('cart-drawer-footer');
  const cartSubtotalEl = document.getElementById('cart-subtotal');

  let cart = [];

  function openCart() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderCart() {
    if (!cartItemsEl) return;
    cartItemsEl.innerHTML = '';

    if (cart.length === 0) {
      cartEmptyEl && (cartEmptyEl.style.display = 'flex');
      cartFooterEl && (cartFooterEl.style.display = 'none');
      return;
    }

    cartEmptyEl && (cartEmptyEl.style.display = 'none');
    cartFooterEl && (cartFooterEl.style.display = 'flex');

    let subtotal = 0;

    cart.forEach((item, idx) => {
      subtotal += item.price * item.qty;
      const el = document.createElement('div');
      el.className = 'cart-item';
      el.innerHTML = `
        <div class="cart-item-img"><img src="${item.img}" alt="${item.name}" /></div>
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-variant">S / Default</p>
          <div class="cart-item-price-row">
            <span class="cart-item-price">EGP ${item.price}</span>
            ${item.oldPrice ? `<span class="cart-item-price-old">EGP ${item.oldPrice}</span>` : ''}
          </div>
        </div>
        <div class="cart-item-actions">
          <button class="cart-item-remove" data-idx="${idx}">Remove</button>
          <div class="cart-item-qty">
            <button class="cart-qty-btn" data-idx="${idx}" data-action="minus">−</button>
            <span class="cart-qty-num">${item.qty}</span>
            <button class="cart-qty-btn" data-idx="${idx}" data-action="plus">+</button>
          </div>
        </div>`;
      cartItemsEl.appendChild(el);
    });

    if (cartSubtotalEl) cartSubtotalEl.textContent = `EGP ${subtotal}`;

    // Remove buttons
    cartItemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
      btn.addEventListener('click', function () {
        cart.splice(parseInt(this.dataset.idx), 1);
        renderCart();
      });
    });

    // Qty buttons
    cartItemsEl.querySelectorAll('.cart-qty-btn').forEach(btn => {
      btn.addEventListener('click', function () {
        const idx = parseInt(this.dataset.idx);
        if (this.dataset.action === 'plus') {
          cart[idx].qty++;
        } else {
          cart[idx].qty--;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
        }
        renderCart();
      });
    });
  }

  // Add to cart from product cards
  document.querySelectorAll('.product-card-icons .icon-btn:last-child').forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const card = this.closest('.product-card');
      if (!card) return;
      const name = card.querySelector('.product-name')?.textContent || 'Product';
      const img = card.querySelector('.product-img-wrap img')?.src || '';
      const priceText = card.querySelector('.price-new')?.textContent || '0';
      const oldPriceText = card.querySelector('.price-old')?.textContent || '';
      const price = parseInt(priceText.replace(/[^0-9]/g, ''));
      const oldPrice = parseInt(oldPriceText.replace(/[^0-9]/g, '')) || null;

      const existing = cart.find(i => i.name === name);
      if (existing) { existing.qty++; }
      else { cart.push({ name, img, price, oldPrice, qty: 1 }); }

      renderCart();
      openCart();
    });
  });

  if (cartIcon) cartIcon.addEventListener('click', function (e) { e.preventDefault(); openCart(); });
  if (closeBtn) closeBtn.addEventListener('click', closeCart);
  if (overlay) overlay.addEventListener('click', closeCart);
  if (continueBtn) continueBtn.addEventListener('click', closeCart);

  renderCart();
})();
