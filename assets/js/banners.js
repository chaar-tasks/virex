/**
 * VIREX Banner System
 * Shared between admin and frontend via localStorage
 */

const BANNERS_KEY = 'virex_banners';

const DEFAULT_BANNERS = [
  {
    id: 'banner-1',
    type: 'promo',
    title: 'FLASH SALE — UP TO 30% OFF',
    subtitle: 'Use code VIREX30',
    cta: 'SHOP NOW',
    ctaLink: '#',
    color: '#e53e3e',
    active: true
  },
  {
    id: 'banner-2',
    type: 'hero',
    title: 'DEFINE YOUR STYLE',
    subtitle: 'Premium Street & Techwear',
    cta: 'SHOP COLLECTION',
    ctaLink: '#',
    color: '#0d1b2e',
    active: true
  },
  {
    id: 'banner-3',
    type: 'category',
    title: 'OVERSIZED TEES — SHOP NOW',
    subtitle: 'Explore the full collection',
    cta: 'SHOP NOW',
    ctaLink: 'oversized-tees.html',
    color: '#112240',
    page: 'oversized-tees',
    active: true
  },
  {
    id: 'banner-4',
    type: 'category',
    title: "WOMEN'S COLLECTION — EXPLORE",
    subtitle: 'New arrivals just dropped',
    cta: 'EXPLORE',
    ctaLink: '#',
    color: '#1a1040',
    page: 'womens',
    active: false
  }
];

function getBanners() {
  try {
    var stored = localStorage.getItem(BANNERS_KEY);
    return stored ? JSON.parse(stored) : DEFAULT_BANNERS;
  } catch(e) {
    return DEFAULT_BANNERS;
  }
}

function saveBanners(banners) {
  localStorage.setItem(BANNERS_KEY, JSON.stringify(banners));
}

function getBannerById(id) {
  return getBanners().find(function(b) { return b.id === id; });
}

function toggleBanner(id, active) {
  var banners = getBanners();
  banners = banners.map(function(b) {
    if (b.id === id) b.active = active;
    return b;
  });
  saveBanners(banners);
}

function deleteBanner(id) {
  var banners = getBanners().filter(function(b) { return b.id !== id; });
  saveBanners(banners);
}

function addBanner(banner) {
  var banners = getBanners();
  banner.id = 'banner-' + Date.now();
  banners.push(banner);
  saveBanners(banners);
  return banner;
}

function updateBanner(id, data) {
  var banners = getBanners().map(function(b) {
    if (b.id === id) return Object.assign({}, b, data);
    return b;
  });
  saveBanners(banners);
}

// Initialize defaults if nothing stored
if (!localStorage.getItem(BANNERS_KEY)) {
  saveBanners(DEFAULT_BANNERS);
}
