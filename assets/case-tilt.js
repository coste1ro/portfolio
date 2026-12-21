(() => {
  const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const cards = [...document.querySelectorAll('a.media')].map(card => {
    const surface = document.createElement('div');
    surface.className = 'case-tilt';
    card.before(surface);
    surface.append(card);

    let x = 0, y = 0, vx = 0, vy = 0, targetX = 0, targetY = 0;
    let frame = 0, previous = 0;

    function clear() {
      cancelAnimationFrame(frame);
      frame = previous = x = y = vx = vy = targetX = targetY = 0;
      card.style.removeProperty('transform');
      card.style.removeProperty('will-change');
    }

    function animate(time) {
      const dt = Math.min((time - (previous || time - 16)) / 1000, .032);
      previous = time;
      vx += ((targetX - x) * 180 - vx * 20) * dt;
      vy += ((targetY - y) * 180 - vy * 20) * dt;
      x += vx * dt;
      y += vy * dt;
      card.style.transform = `perspective(1000px) rotateY(${(x * 6).toFixed(3)}deg) rotateX(${(-y * 6).toFixed(3)}deg)`;

      if (Math.abs(targetX - x) + Math.abs(targetY - y) + Math.abs(vx) + Math.abs(vy) < .001) {
        frame = previous = 0;
        if (targetX === 0 && targetY === 0) clear();
        return;
      }
      frame = requestAnimationFrame(animate);
    }

    function moveTo(nextX, nextY) {
      targetX = nextX;
      targetY = nextY;
      if (!frame) {
        card.style.willChange = 'transform';
        frame = requestAnimationFrame(animate);
      }
    }

    surface.addEventListener('pointermove', event => {
      if (!enabled.matches || event.pointerType !== 'mouse') return;
      const bounds = surface.getBoundingClientRect();
      const clamp = value => Math.max(-1, Math.min(1, value));
      moveTo(clamp((event.clientX - bounds.left) / bounds.width * 2 - 1), clamp((event.clientY - bounds.top) / bounds.height * 2 - 1));
    });
    surface.addEventListener('pointerleave', () => {
      if (enabled.matches && (frame || x || y)) moveTo(0, 0);
    });
    surface.addEventListener('pointercancel', clear);
    return { clear };
  });

  function clearAll() { cards.forEach(card => card.clear()); }
  enabled.addEventListener('change', clearAll);
  addEventListener('blur', clearAll);
  document.addEventListener('visibilitychange', () => { if (document.hidden) clearAll(); });
})();
