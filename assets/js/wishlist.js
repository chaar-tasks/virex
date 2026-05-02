// Show grid with sample item (simulating a saved wishlist item)
// In a real app this would come from localStorage or an API
(function () {
  const grid = document.getElementById('wishlist-grid');
  const empty = document.getElementById('wishlist-empty');
  const countEl = document.getElementById('wishlist-count');

  // Show the sample item
  const hasItems = grid && grid.querySelectorAll('.product-card').length > 0;

  if (hasItems) {
    grid.style.display = 'grid';
    empty.style.display = 'none';
    if (countEl) countEl.textContent = grid.querySelectorAll('.product-card').length;
  } else {
    if (countEl) countEl.style.display = 'none';
  }

  // Wishlist toggle on cards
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
})();
