(function () {
  var pin = document.querySelector('.pin');
  if (!pin) return;
  var stick = pin.querySelector('.pin-stick'), track = pin.querySelector('.track');
  var off = matchMedia('(max-width: 900px), (prefers-reduced-motion: reduce)');
  var pan = 0, top = 0;
  function update() {
    if (off.matches) return;
    var x = Math.min(Math.max(top - pin.getBoundingClientRect().top, 0), pan);
    track.style.transform = 'translate3d(' + (-x) + 'px,0,0)';
  }
  function measure() {
    if (off.matches) {
      pin.style.removeProperty('--stage');
      pin.style.removeProperty('--pan');
      stick.style.removeProperty('top');
      track.style.transform = '';
      return;
    }
    var h = stick.offsetHeight;
    top = Math.max(16, Math.round((innerHeight - h) / 2));
    pan = Math.max(0, track.scrollWidth - stick.clientWidth);
    pin.style.setProperty('--stage', h + 'px');
    pin.style.setProperty('--pan', pan + 'px');
    stick.style.top = top + 'px';
    update();
  }
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', measure);
  addEventListener('load', measure);
  pin.addEventListener('load', measure, true);
  off.addEventListener('change', measure);
  measure();
})();
