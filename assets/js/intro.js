(function () {
  // Inject intro HTML
  var div = document.createElement('div');
  div.id = 'intro-overlay';
  div.innerHTML =
    '<div class="intro-panel intro-left"></div>' +
    '<div class="intro-panel intro-right"></div>' +
    '<div class="intro-logo">' +
      '<span class="intro-brand">VIREX</span>' +
      '<p class="intro-tagline">PREMIUM STREET &amp; TECHWEAR</p>' +
    '</div>';
  document.body.insertBefore(div, document.body.firstChild);

  // Lock scroll
  document.documentElement.classList.add('intro-active');

  function finish() {
    div.classList.add('done');
    document.documentElement.classList.remove('intro-active');
    document.body.style.overflow = '';
  }

  setTimeout(function () {
    div.classList.add('open');
    document.body.style.overflow = '';

    var fallback = setTimeout(finish, 1000);

    div.addEventListener('transitionend', function handler(e) {
      if (e.target.classList.contains('intro-left')) {
        clearTimeout(fallback);
        finish();
        div.removeEventListener('transitionend', handler);
      }
    });
  }, 1400);

  // Hard fallback
  setTimeout(finish, 3500);
})();
