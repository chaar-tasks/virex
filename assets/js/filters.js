// Filter Drawer
(function () {
  const overlay = document.getElementById('filter-overlay');
  const drawer = document.getElementById('filter-drawer');
  const closeBtn = document.getElementById('filter-close');
  const filterBtn = document.querySelector('.filter-btn');
  const applyBtn = document.getElementById('filter-apply');
  const clearBtn = document.getElementById('filter-clear');
  const grid = document.getElementById('products-grid');
  const countEl = document.querySelector('.product-count');

  function openFilter() {
    drawer.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeFilter() {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (filterBtn) filterBtn.addEventListener('click', openFilter);
  if (closeBtn) closeBtn.addEventListener('click', closeFilter);
  if (overlay) overlay.addEventListener('click', closeFilter);

  // Size toggle
  document.querySelectorAll('.filter-size-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      this.classList.toggle('active');
    });
  });

  // Apply filters
  if (applyBtn) {
    applyBtn.addEventListener('click', function () {
      const selectedSizes = [...document.querySelectorAll('.filter-size-btn.active')].map(b => b.dataset.size);
      const minPrice = parseInt(document.getElementById('price-min').value) || 0;
      const maxPrice = parseInt(document.getElementById('price-max').value) || Infinity;
      const sortVal = document.querySelector('input[name="sort"]:checked')?.value || 'featured';

      const cards = document.querySelectorAll('.product-card');
      let visible = 0;

      cards.forEach(card => {
        const priceEl = card.querySelector('.price-new');
        const price = priceEl ? parseInt(priceEl.textContent.replace(/[^0-9]/g, '')) : 0;

        const inPrice = price >= minPrice && price <= maxPrice;
        const inSize = selectedSizes.length === 0 || selectedSizes.some(s =>
          [...card.querySelectorAll('.size-badge')].some(b => b.textContent.trim() === s)
        );

        if (inPrice && inSize) {
          card.style.display = '';
          visible++;
        } else {
          card.style.display = 'none';
        }
      });

      // Sort visible cards
      if (sortVal !== 'featured') {
        const gridEl = document.querySelector('.products-grid');
        const visibleCards = [...gridEl.querySelectorAll('.product-card')].filter(c => c.style.display !== 'none');
        visibleCards.sort((a, b) => {
          const pa = parseInt(a.querySelector('.price-new')?.textContent.replace(/[^0-9]/g, '') || 0);
          const pb = parseInt(b.querySelector('.price-new')?.textContent.replace(/[^0-9]/g, '') || 0);
          if (sortVal === 'price-asc') return pa - pb;
          if (sortVal === 'price-desc') return pb - pa;
          return 0;
        });
        visibleCards.forEach(c => gridEl.appendChild(c));
      }

      if (countEl) countEl.textContent = `${visible} products`;

      // Show active state on filter button
      const hasFilters = selectedSizes.length > 0 || minPrice > 0 || maxPrice < Infinity || sortVal !== 'featured';
      if (filterBtn) filterBtn.classList.toggle('has-filters', hasFilters);

      closeFilter();
    });
  }

  // Clear filters
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      document.querySelectorAll('.filter-size-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('input[name="sort"]')[0].checked = true;
      document.getElementById('price-min').value = '';
      document.getElementById('price-max').value = '';
      document.querySelectorAll('.product-card').forEach(c => c.style.display = '');
      if (countEl) countEl.textContent = '13 products';
      if (filterBtn) filterBtn.classList.remove('has-filters');
    });
  }
})();
