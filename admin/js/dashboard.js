// Date
const dateEl = document.getElementById('topbar-date');
if (dateEl) {
  const now = new Date();
  dateEl.textContent = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

// Sidebar toggle
const sidebarToggle = document.getElementById('sidebar-toggle');
const sidebar = document.getElementById('sidebar');
if (sidebarToggle && sidebar) {
  sidebarToggle.addEventListener('click', () => {
    // Mobile: toggle .open on sidebar
    // Desktop: toggle .sidebar-collapsed on body
    if (window.innerWidth <= 768) {
      sidebar.classList.toggle('open');
    } else {
      document.body.classList.toggle('sidebar-collapsed');
    }
  });
}

// ===== REVENUE CHART =====
const revenueCtx = document.getElementById('revenueChart');
if (revenueCtx) {
  const labels = ['Apr 1','Apr 5','Apr 10','Apr 15','Apr 20','Apr 25','Apr 30'];
  const data   = [2100, 3400, 2800, 4200, 3800, 5100, 4600];

  new Chart(revenueCtx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Revenue (EGP)',
        data,
        borderColor: '#c9a96e',
        backgroundColor: 'rgba(201,169,110,0.08)',
        borderWidth: 2,
        pointBackgroundColor: '#c9a96e',
        pointRadius: 4,
        pointHoverRadius: 6,
        fill: true,
        tension: 0.4,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#112240',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          titleColor: '#aabbcc',
          bodyColor: '#ffffff',
          callbacks: {
            label: ctx => ` EGP ${ctx.parsed.y.toLocaleString()}`
          }
        }
      },
      scales: {
        x: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: { color: '#8899aa', font: { size: 11 } }
        },
        y: {
          grid: { color: 'rgba(255,255,255,0.04)' },
          ticks: {
            color: '#8899aa',
            font: { size: 11 },
            callback: v => 'EGP ' + v.toLocaleString()
          }
        }
      }
    }
  });
}

// ===== STATUS DONUT CHART =====
const statusCtx = document.getElementById('statusChart');
const statusData = [
  { label: 'Delivered', value: 38, color: '#22c55e' },
  { label: 'Shipped',   value: 18, color: '#8b5cf6' },
  { label: 'Confirmed', value: 10, color: '#3b82f6' },
  { label: 'Pending',   value: 6,  color: '#c9a96e' },
  { label: 'Cancelled', value: 2,  color: '#e53e3e' },
];

if (statusCtx) {
  new Chart(statusCtx, {
    type: 'doughnut',
    data: {
      labels: statusData.map(d => d.label),
      datasets: [{
        data: statusData.map(d => d.value),
        backgroundColor: statusData.map(d => d.color),
        borderWidth: 0,
        hoverOffset: 6,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#112240',
          borderColor: 'rgba(255,255,255,0.1)',
          borderWidth: 1,
          titleColor: '#aabbcc',
          bodyColor: '#ffffff',
        }
      }
    }
  });

  // Legend
  const legendEl = document.getElementById('donut-legend');
  if (legendEl) {
    const total = statusData.reduce((s, d) => s + d.value, 0);
    statusData.forEach(d => {
      legendEl.innerHTML += `
        <div class="legend-item">
          <div class="legend-dot-label">
            <span class="legend-dot" style="background:${d.color}"></span>
            ${d.label}
          </div>
          <span class="legend-val">${d.value} <span style="color:#8899aa;font-weight:400">(${Math.round(d.value/total*100)}%)</span></span>
        </div>`;
    });
  }
}

// ===== RECENT ORDERS =====
const orders = [
  { id: '#1042', customer: 'Ahmed M.',   product: 'Under Watch Tee — Black',   total: 'EGP 649', status: 'delivered', date: 'Apr 30' },
  { id: '#1041', customer: 'Sara K.',    product: 'Wide Leg Sweatpants — Olive', total: 'EGP 649', status: 'shipped',   date: 'Apr 29' },
  { id: '#1040', customer: 'Omar H.',    product: 'Basic Boxy Fit Tee — White', total: 'EGP 529', status: 'confirmed', date: 'Apr 29' },
  { id: '#1039', customer: 'Nour A.',    product: 'Long Sleeve "Pretty" Tee',   total: 'EGP 679', status: 'pending',   date: 'Apr 28' },
  { id: '#1038', customer: 'Karim T.',   product: 'Eyes Never Lie — Dark Gray', total: 'EGP 649', status: 'delivered', date: 'Apr 27' },
  { id: '#1037', customer: 'Layla S.',   product: 'World Burn Tee — White',     total: 'EGP 649', status: 'cancelled', date: 'Apr 26' },
];

const tbody = document.getElementById('orders-tbody');
if (tbody) {
  orders.forEach(o => {
    tbody.innerHTML += `
      <tr>
        <td class="order-id">${o.id}</td>
        <td>${o.customer}</td>
        <td>${o.product}</td>
        <td style="color:#fff;font-weight:600">${o.total}</td>
        <td><span class="status-badge ${o.status}">${o.status}</span></td>
        <td>${o.date}</td>
      </tr>`;
  });
}

// ===== TOP PRODUCTS =====
const topProducts = [
  { name: 'Under Watch Tee — Black',    sales: 18, revenue: 'EGP 11,682', img: '../assets/images/imgi_10_qkdjhge3edy8cczpllxp.png' },
  { name: 'Wide Leg Sweatpants — Black', sales: 14, revenue: 'EGP 9,086', img: '../assets/images/imgi_5_ajgtij42nybukac8jawr.jpg' },
  { name: 'Basic Boxy Fit Tee — White', sales: 12, revenue: 'EGP 6,348', img: '../assets/images/imgi_9_ir95nnhmsh1ujllgmlza.png' },
  { name: 'Long Sleeve "Pretty" Tee',   sales: 10, revenue: 'EGP 6,790', img: '../assets/images/imgi_2_sj2onvheigcwdsygfwto.png' },
  { name: 'Eyes Never Lie — Dark Gray', sales: 9,  revenue: 'EGP 5,841', img: '../assets/images/imgi_12_xwv2xnnt4sra2pd0vssk.jpg' },
];

const topEl = document.getElementById('top-products');
if (topEl) {
  topProducts.forEach(p => {
    topEl.innerHTML += `
      <div class="top-product-item">
        <img class="top-product-img" src="${p.img}" alt="${p.name}" />
        <div class="top-product-info">
          <p class="top-product-name">${p.name}</p>
          <p class="top-product-sales">${p.sales} sold</p>
        </div>
        <span class="top-product-revenue">${p.revenue}</span>
      </div>`;
  });
}

// ===== NOTIFICATIONS =====
var NOTIF_KEY = 'virex_notifications';

var DEFAULT_NOTIFS = [
  { id: 1, text: 'New order #1043 received from Sara K.', time: '2 min ago', read: false },
  { id: 2, text: 'Low stock alert: Under Watch Tee — Black (2 left)', time: '18 min ago', read: false },
  { id: 3, text: 'New customer review on Boxy Fit Tee — White', time: '1 hr ago', read: false },
  { id: 4, text: 'Flash sale ends in 2 hours', time: '3 hrs ago', read: true },
  { id: 5, text: 'Order #1040 has been delivered', time: 'Yesterday', read: true },
];

function getNotifs() {
  try {
    var s = localStorage.getItem(NOTIF_KEY);
    return s ? JSON.parse(s) : DEFAULT_NOTIFS;
  } catch(e) { return DEFAULT_NOTIFS; }
}

function saveNotifs(n) { localStorage.setItem(NOTIF_KEY, JSON.stringify(n)); }

if (!localStorage.getItem(NOTIF_KEY)) saveNotifs(DEFAULT_NOTIFS);

function renderNotifs() {
  var notifs = getNotifs();
  var list = document.getElementById('notif-list');
  var dot = document.getElementById('notif-dot');
  if (!list) return;

  var unread = notifs.filter(function(n) { return !n.read; });
  if (dot) dot.style.display = unread.length ? 'block' : 'none';

  if (!notifs.length) {
    list.innerHTML = '<div class="notif-empty">No notifications</div>';
    return;
  }

  list.innerHTML = notifs.map(function(n) {
    return '<div class="notif-item ' + (n.read ? '' : 'unread') + '" onclick="markRead(' + n.id + ')">' +
      '<div class="notif-dot"></div>' +
      '<div class="notif-text"><p>' + n.text + '</p><span>' + n.time + '</span></div>' +
    '</div>';
  }).join('');
}

function markRead(id) {
  var notifs = getNotifs().map(function(n) {
    if (n.id === id) n.read = true;
    return n;
  });
  saveNotifs(notifs);
  renderNotifs();
}

function clearNotifs() {
  var notifs = getNotifs().map(function(n) { n.read = true; return n; });
  saveNotifs(notifs);
  renderNotifs();
}

// Toggle dropdown
var notifBtn = document.getElementById('notif-btn');
var notifDropdown = document.getElementById('notif-dropdown');

if (notifBtn && notifDropdown) {
  notifBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    notifDropdown.classList.toggle('open');
    renderNotifs();
  });

  document.addEventListener('click', function(e) {
    if (!notifDropdown.contains(e.target) && e.target !== notifBtn) {
      notifDropdown.classList.remove('open');
    }
  });
}

renderNotifs();
