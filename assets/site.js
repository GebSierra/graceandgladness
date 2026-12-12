// Gentle parallax: the painting at the top of a page scrolls a little
// slower than the text, so it feels like it sits behind the page.
(function () {
  var banner = document.querySelector('.banner');
  if (!banner || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ticking = false;
  function update() {
    var y = Math.min(window.scrollY, banner.offsetHeight);
    banner.style.backgroundPositionY = 'calc(78% + ' + (y * 0.35).toFixed(1) + 'px)';
    ticking = false;
  }
  addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
})();
