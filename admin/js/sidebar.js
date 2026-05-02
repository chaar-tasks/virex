(function() {
  var page = window.location.pathname.split('/').pop() || 'index.html';

  var NAV = [
    {
      label: 'MAIN',
      items: [
        { href: 'index.html', label: 'Dashboard', badge: null, icon: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>' },
        { href: 'orders.html', label: 'Orders', badge: '12', icon: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>' },
        { href: 'products.html', label: 'Products', badge: null, icon: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>' },
        { href: 'customers.html', label: 'Customers', badge: null, icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>' },
      ]
    },
    {
      label: 'STORE',
      items: [
        { href: 'inventory.html', label: 'Inventory', badge: null, icon: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>' },
        { href: 'categories.html', label: 'Categories', badge: null, icon: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>' },
        { href: 'discounts.html', label: 'Discounts', badge: null, icon: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>' },
        { href: 'shipping-zones.html', label: 'Shipping Zones', badge: null, icon: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>' },
        { href: 'size-guide.html', label: 'Size Guide', badge: null, icon: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>' },
      ]
    },
    {
      label: 'ANALYTICS',
      items: [
        { href: 'analytics.html', label: 'Analytics', badge: null, icon: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>' },
        { href: 'returns.html', label: 'Returns', badge: null, icon: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-4.5"/>' },
        { href: 'abandoned-carts.html', label: 'Abandoned Carts', badge: null, icon: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>' },
        { href: 'referrals.html', label: 'Referrals', badge: null, icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="23" y1="11" x2="17" y2="11"/><line x1="20" y1="8" x2="20" y2="14"/>' },
        { href: 'activity-log.html', label: 'Activity Log', badge: null, icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>' },
      ]
    },
    {
      label: 'CONTENT',
      items: [
        { href: 'reviews.html', label: 'Reviews', badge: null, icon: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>' },
        { href: 'messages.html', label: 'Messages', badge: '3', icon: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>' },
        { href: 'newsletter.html', label: 'Newsletter', badge: null, icon: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>' },
        { href: 'banners.html', label: 'Banners', badge: null, icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>' },
        { href: 'notifications-center.html', label: 'Notifications', badge: null, icon: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>' },
      ]
    },
    {
      label: 'SYSTEM',
      items: [
        { href: 'settings.html', label: 'Settings', badge: null, icon: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>' },
        { href: '../index.html', label: 'View Store', badge: null, target: '_blank', icon: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>' },
      ]
    }
  ];

  function buildSidebar() {
    var el = document.getElementById('sidebar');
    if (!el) return;

    var navHTML = NAV.map(function(group) {
      var items = group.items.map(function(item) {
        var isActive = item.href === page;
        var target = item.target ? ' target="' + item.target + '"' : '';
        var badge = item.badge ? '<span class="nav-badge">' + item.badge + '</span>' : '';
        return '<a href="' + item.href + '" class="nav-item' + (isActive ? ' active' : '') + '"' + target + '>' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">' + item.icon + '</svg>' +
          item.label + badge +
        '</a>';
      }).join('');
      return '<div class="nav-group"><span class="nav-group-label">' + group.label + '</span>' + items + '</div>';
    }).join('');

    el.innerHTML =
      '<div class="sidebar-logo">' +
        '<img src="../assets/images/imgi_1_virex-logo.png.jpg" alt="VIREX" />' +
        '<span class="sidebar-badge">Admin</span>' +
      '</div>' +
      '<nav class="sidebar-nav">' + navHTML + '</nav>' +
      '<div class="sidebar-user">' +
        '<div class="sidebar-user-avatar">A</div>' +
        '<div class="sidebar-user-info"><p>Admin</p><span>admin@virex.com</span></div>' +
      '</div>';
  }

  // Run immediately or after DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildSidebar);
  } else {
    buildSidebar();
  }
})();
