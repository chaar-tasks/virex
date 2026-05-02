// Helper: apply stagger to any NodeList
function stagger(selector, animation, delayStep, maxDelay) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.setAttribute('data-aos', animation);
    el.setAttribute('data-aos-delay', String(Math.min(i * delayStep, maxDelay || 800)));
  });
}

// Product cards — fade-up stagger one by one
stagger('.product-card', 'fade-up', 80, 640);

// Category cards — fade-right one by one (like the original)
document.querySelectorAll('.cat-card, .customize-cat-card').forEach((el, i) => {
  el.setAttribute('data-aos', 'fade-right');
  el.setAttribute('data-aos-delay', String(i * 100));
});

// Section headers
document.querySelectorAll('.section-header, .section-header.centered, .collection-hero, .wishlist-hero').forEach(el => {
  if (!el.hasAttribute('data-aos')) {
    el.setAttribute('data-aos', 'fade-up');
  }
});

// Flash sale header
document.querySelectorAll('.flash-sale-header').forEach(el => {
  el.setAttribute('data-aos', 'fade-up');
});

// Countdown
document.querySelectorAll('.countdown').forEach(el => {
  el.setAttribute('data-aos', 'fade-left');
  el.setAttribute('data-aos-delay', '100');
});

// Newsletter card
document.querySelectorAll('.newsletter-card').forEach(el => {
  el.setAttribute('data-aos', 'zoom-in');
  el.setAttribute('data-aos-duration', '500');
});

// Footer
document.querySelectorAll('.footer-brand').forEach(el => {
  el.setAttribute('data-aos', 'fade-right');
});
stagger('.footer-col', 'fade-up', 80, 240);

// Checkout sections
stagger('.checkout-section', 'fade-up', 80, 320);

// Product page
document.querySelectorAll('.product-gallery').forEach(el => {
  el.setAttribute('data-aos', 'fade-right');
});
document.querySelectorAll('.product-info-panel').forEach(el => {
  el.setAttribute('data-aos', 'fade-left');
  el.setAttribute('data-aos-delay', '100');
});
document.querySelectorAll('.also-like').forEach(el => {
  el.setAttribute('data-aos', 'fade-up');
});

// Auth / register cards
document.querySelectorAll('.auth-card, .auth-form-container').forEach(el => {
  el.setAttribute('data-aos', 'fade-up');
});
document.querySelectorAll('.auth-right-content').forEach(el => {
  el.setAttribute('data-aos', 'fade-left');
  el.setAttribute('data-aos-delay', '150');
});

// Customize card
document.querySelectorAll('.customize-card').forEach(el => {
  el.setAttribute('data-aos', 'fade-up');
});

// Initialize AOS
AOS.init({
  duration: 550,
  easing: 'ease-out-cubic',
  once: true,
  offset: 50,
  anchorPlacement: 'top-bottom',
});
