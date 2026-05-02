// Image gallery
const mainImg = document.getElementById('main-img');
const thumbs = document.querySelectorAll('.thumb');
const imgCurrent = document.getElementById('img-current');
const images = Array.from(thumbs).map(t => t.dataset.src);
let currentIndex = 0;

function setImage(index) {
  currentIndex = (index + images.length) % images.length;
  mainImg.src = images[currentIndex];
  thumbs.forEach((t, i) => t.classList.toggle('active', i === currentIndex));
  imgCurrent.textContent = currentIndex + 1;
}

thumbs.forEach((thumb, i) => {
  thumb.addEventListener('click', () => setImage(i));
});

document.getElementById('prev-btn').addEventListener('click', () => setImage(currentIndex - 1));
document.getElementById('next-btn').addEventListener('click', () => setImage(currentIndex + 1));

// Quantity
const qtyValue = document.getElementById('qty-value');
const cartQty = document.getElementById('cart-qty');
let qty = 1;

document.getElementById('qty-minus').addEventListener('click', () => {
  if (qty > 1) { qty--; qtyValue.textContent = qty; cartQty.textContent = qty; }
});
document.getElementById('qty-plus').addEventListener('click', () => {
  qty++; qtyValue.textContent = qty; cartQty.textContent = qty;
});

// Size selector
document.querySelectorAll('.size-opt').forEach(btn => {
  btn.addEventListener('click', function () {
    document.querySelectorAll('.size-opt').forEach(b => b.classList.remove('active'));
    this.classList.add('active');
  });
});

// Wishlist toggle
document.querySelectorAll('.btn-wish-toggle').forEach(btn => {
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    const active = this.classList.toggle('active');
    const path = this.querySelector('path');
    if (path) {
      path.setAttribute('fill', active ? '#e53e3e' : 'none');
      path.setAttribute('stroke', active ? '#e53e3e' : 'currentColor');
    }
  });
});

// Cart Drawer
(function () {
  const overlay = document.getElementById('cart-overlay');
  const drawer = document.getElementById('cart-drawer');
  const closeBtn = document.getElementById('cart-close');
  const continueBtn = document.getElementById('cart-continue');
  const cartIcon = document.querySelector('.nav-icon[aria-label="Cart"]');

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

  if (cartIcon) cartIcon.addEventListener('click', function (e) { e.preventDefault(); openCart(); });
  if (closeBtn) closeBtn.addEventListener('click', closeCart);
  if (overlay) overlay.addEventListener('click', closeCart);
  if (continueBtn) continueBtn.addEventListener('click', closeCart);
})();

// ── Size Guide Modal ──────────────────────────────────────────
(function() {
  const overlay = document.getElementById('sg-overlay');
  const modal   = document.getElementById('sg-modal');
  const openBtn = document.getElementById('open-size-guide');
  const closeBtn= document.getElementById('sg-close');

  function open()  { overlay.classList.add('open'); modal.classList.add('open'); document.body.style.overflow='hidden'; }
  function close() { overlay.classList.remove('open'); modal.classList.remove('open'); document.body.style.overflow=''; }

  if (openBtn)  openBtn.addEventListener('click', function(e){ e.preventDefault(); open(); });
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (overlay)  overlay.addEventListener('click', close);
})();

function sgTab(name, btn) {
  document.getElementById('sg-tops').style.display    = name === 'tops'    ? '' : 'none';
  document.getElementById('sg-bottoms').style.display = name === 'bottoms' ? '' : 'none';
  document.querySelectorAll('.sg-tab').forEach(b => b.classList.toggle('active', b === btn));
}

// ── Review Form Modal ─────────────────────────────────────────
(function() {
  const overlay  = document.getElementById('rv-overlay');
  const modal    = document.getElementById('rv-modal');
  const openBtn  = document.getElementById('open-review-form');
  const closeBtn = document.getElementById('rv-close');
  const submitBtn= document.getElementById('rv-submit');
  const stars    = document.querySelectorAll('#star-picker span');
  let rating = 0;

  function open()  { overlay.classList.add('open'); modal.classList.add('open'); document.body.style.overflow='hidden'; }
  function close() { overlay.classList.remove('open'); modal.classList.remove('open'); document.body.style.overflow=''; }

  if (openBtn)  openBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (overlay)  overlay.addEventListener('click', close);

  // Star picker
  stars.forEach(star => {
    star.addEventListener('mouseover', function() {
      const val = parseInt(this.dataset.val);
      stars.forEach(s => s.classList.toggle('active', parseInt(s.dataset.val) <= val));
    });
    star.addEventListener('mouseout', function() {
      stars.forEach(s => s.classList.toggle('active', parseInt(s.dataset.val) <= rating));
    });
    star.addEventListener('click', function() {
      rating = parseInt(this.dataset.val);
      stars.forEach(s => s.classList.toggle('active', parseInt(s.dataset.val) <= rating));
    });
  });

  // Submit
  if (submitBtn) {
    submitBtn.addEventListener('click', function() {
      const name = document.getElementById('rv-name').value.trim();
      const body = document.getElementById('rv-body').value.trim();
      if (!rating) { alert('Please select a rating.'); return; }
      if (!name)   { alert('Please enter your name.'); return; }
      if (!body)   { alert('Please write your review.'); return; }

      // Add review to list
      const starsHtml = '★'.repeat(rating) + '<span style="color:var(--gray)">★</span>'.repeat(5 - rating);
      const initials  = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0,2);
      const today     = new Date().toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' });

      const item = document.createElement('div');
      item.className = 'review-item';
      item.innerHTML = `
        <div class="review-top">
          <div class="reviewer-avatar">${initials}</div>
          <div>
            <p class="reviewer-name">${name}</p>
            <div class="review-stars">${starsHtml}</div>
          </div>
          <span class="review-date">${today}</span>
        </div>
        <p class="review-body">${body}</p>
        <span class="review-verified">✓ Verified Purchase</span>`;

      const list = document.getElementById('reviews-list');
      list.insertBefore(item, list.firstChild);

      // Reset & close
      document.getElementById('rv-name').value = '';
      document.getElementById('rv-body').value = '';
      rating = 0;
      stars.forEach(s => s.classList.remove('active'));
      close();
    });
  }
})();
