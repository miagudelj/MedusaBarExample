/* Schlangenhaar-Animation — alle drei Filter unabhängig ────── */
(function(){
  const T   = document.getElementById('T'),   D   = document.getElementById('D');
  const T2  = document.getElementById('T2'),  D2  = document.getElementById('D2');
  const Tsm = document.getElementById('Tsm'), Dsm = document.getElementById('Dsm');
  let t = 0;

  function tick(){
    t += 0.003;

    /* Linker Kopf — sanfte Wellenbewegung */
    const bx1 = 0.010 + Math.sin(t * .85) * .004 + Math.sin(t * 1.9) * .0018;
    const by1 = 0.007 + Math.sin(t * 1.1) * .003 + Math.cos(t * .75) * .002;
    const sc1 = 8 + Math.sin(t * .65) * 3;

    /* Rechter Kopf — leicht phasenverschoben, andere Frequenz */
    const bx2 = 0.011 + Math.sin(t * .70 + 1.4) * .005 + Math.sin(t * 2.1 + .8) * .002;
    const by2 = 0.008 + Math.cos(t * .95 + .6) * .004 + Math.sin(t * .60 + 1.0) * .002;
    const sc2 = 8 + Math.cos(t * .55 + .9) * 3.5;

    if(T)  { T.setAttribute('baseFrequency',  `${bx1.toFixed(5)} ${by1.toFixed(5)}`); D.setAttribute('scale',  sc1.toFixed(2)); }
    if(T2) { T2.setAttribute('baseFrequency', `${bx2.toFixed(5)} ${by2.toFixed(5)}`); D2.setAttribute('scale', sc2.toFixed(2)); }
    if(Tsm){ Tsm.setAttribute('baseFrequency',`${bx1.toFixed(5)} ${by1.toFixed(5)}`); Dsm.setAttribute('scale',(sc1*.62).toFixed(2)); }

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
