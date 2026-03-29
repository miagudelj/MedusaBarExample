/**
 * animation.js
 * SVG feTurbulence hair animation — throttled to ~20 fps
 */
(function () {
  'use strict';

  const T   = document.getElementById('svgT');
  const D   = document.getElementById('svgD');
  const Tsm = document.getElementById('svgTsm');
  const Dsm = document.getElementById('svgDsm');

  if (!(T && D)) return;

  const INTERVAL = 1000 / 20; // ~20 fps
  let last = 0;
  let t    = 0;

  function tick(now) {
    requestAnimationFrame(tick);
    if (now - last < INTERVAL) return;
    last = now;

    t += 0.007; // same visual speed, stepped at 20fps

    const bx = 0.010 + Math.sin(t * .82) * .004 + Math.sin(t * 1.85) * .0018;
    const by = 0.007 + Math.sin(t * 1.1) * .003 + Math.cos(t * .72)  * .002;
    const sc = 9 + Math.sin(t * .62) * 3.5;

    T.setAttribute('baseFrequency', `${bx.toFixed(5)} ${by.toFixed(5)}`);
    D.setAttribute('scale', sc.toFixed(2));

    if (Tsm && Dsm) {
      Tsm.setAttribute('baseFrequency', `${bx.toFixed(5)} ${by.toFixed(5)}`);
      Dsm.setAttribute('scale', (sc * .55).toFixed(2));
    }
  }

  requestAnimationFrame(tick);
})();
