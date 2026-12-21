(() => {
  const garland = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  garland.classList.add('winter-lights');
  garland.setAttribute('aria-hidden', 'true');
  garland.innerHTML = `<defs><pattern id="winter-strand" width="160" height="18" patternUnits="userSpaceOnUse">
    <path class="wire" d="M0 2 Q40 9 80 2 Q120 9 160 2"/>
    <g transform="translate(20 4.6) rotate(8)"><rect class="socket" x="-1.5" width="3" height="2.5" rx=".5"/><ellipse class="bulb red" cy="5" rx="1.8" ry="3"/></g>
    <g transform="translate(60 4.6) rotate(-8)"><rect class="socket" x="-1.5" width="3" height="2.5" rx=".5"/><ellipse class="bulb gold" cy="5" rx="1.8" ry="3"/></g>
    <g transform="translate(100 4.6) rotate(8)"><rect class="socket" x="-1.5" width="3" height="2.5" rx=".5"/><ellipse class="bulb green" cy="5" rx="1.8" ry="3"/></g>
    <g transform="translate(140 4.6) rotate(-8)"><rect class="socket" x="-1.5" width="3" height="2.5" rx=".5"/><ellipse class="bulb blue" cy="5" rx="1.8" ry="3"/></g>
  </pattern></defs><rect width="100%" height="18" fill="url(#winter-strand)"/>`;
  document.body.append(garland);

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 600px)');
  let snow;
  function syncSnow() {
    snow?.destroy();
    snow = null;
    if (motion.matches || !window.FluriFallingSnow) return;
    snow = FluriFallingSnow.createFallingSnow({
      amount: mobile.matches ? .65 : 1,
      size: .85,
      speed: .75,
      style: 'mixed',
      surfaces: '[data-winter-surface]',
      ground: true,
      depth: 12,
      melt: 180,
      interactive: true,
      zIndex: 20
    });
  }
  function syncVisibility() {
    document.documentElement.classList.toggle('winter-hidden', document.hidden);
  }
  motion.addEventListener('change', syncSnow);
  mobile.addEventListener('change', syncSnow);
  document.addEventListener('visibilitychange', syncVisibility);
  syncSnow();
  syncVisibility();
})();
