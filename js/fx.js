/* Efectos: nombre letra por letra, retrato con tilt, botones magnéticos y spotlight. */
(function () {
  'use strict';
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Nombre: cada letra en su propio span (el h1 conserva aria-label con el nombre completo).
  $$('.nline').forEach(function (line) {
    var text = line.textContent, dot = line.classList.contains('dotted');
    line.textContent = '';
    Array.from(text).forEach(function (ch) {
      var s = document.createElement('span');
      s.className = 'ltr'; s.textContent = ch === ' ' ? ' ' : ch; line.appendChild(s);
    });
    if (dot) { var d = document.createElement('span'); d.className = 'ltr dot'; d.textContent = '.'; line.appendChild(d); }
  });

  // Spotlight que sigue al cursor (hero y tarjetas).
  function spot(e) {
    var r = this.getBoundingClientRect();
    this.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    this.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }
  $$('.spot, .hero').forEach(function (n) { n.addEventListener('mousemove', spot); });

  if (reduce) return;

  // Retrato: tilt 3D + brillo.
  var tilt = document.getElementById('tilt');
  if (tilt) {
    tilt.addEventListener('mousemove', function (e) {
      var r = tilt.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      tilt.style.setProperty('--ry', ((x - 0.5) * 14).toFixed(2) + 'deg');
      tilt.style.setProperty('--rx', ((0.5 - y) * 14).toFixed(2) + 'deg');
      tilt.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
      tilt.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
    });
    tilt.addEventListener('mouseleave', function () {
      tilt.style.setProperty('--rx', '0deg'); tilt.style.setProperty('--ry', '0deg');
    });
  }

  // Botones magnéticos.
  $$('.mag').forEach(function (b) {
    b.addEventListener('mousemove', function (e) {
      var r = b.getBoundingClientRect();
      b.style.setProperty('--tx', ((e.clientX - (r.left + r.width / 2)) * 0.22).toFixed(1) + 'px');
      b.style.setProperty('--ty', ((e.clientY - (r.top + r.height / 2)) * 0.3).toFixed(1) + 'px');
    });
    b.addEventListener('mouseleave', function () {
      b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px');
    });
  });
})();
