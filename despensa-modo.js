/* Despensa: dos páginas en una — Hostelería y Alimentación */
(function () {
  var PAGINA = /pascual/.test(location.pathname) ? 'pascual' : 'despensa';
  var MAPAS = {
    despensa: [ // [prefijo del id, 'h' hostelería, 'a' alimentación]
    ['carbonell', 'h'], ['gallina-blanca', 'h'],
    ['helios-el-sabor', 'ha'], ['helios-formato-individual', 'h'], ['helios-tomate-frito-3-kg', 'h'], ['helios-', 'a'],
    ['calvo-formatos', 'h'], ['calvo-destacado', 'a'], ['calvo-mejillones', 'a'], ['calvo-alimentacion', 'a'], ['calvo-hosteleria', 'h'], ['calvo', 'a'],
    ['don-simon', 'a'], ['villa-campo', 'h'], ['luengo-video', 'ha'], ['luengo-frascos', 'a'], ['luengo', 'h'], ['basicos-cocina', 'h'], ['pasta-el-pavo', 'h'], ['pasta-gallo', 'a'], ['cerveza-refrescos', 'a'], ['prima-botes', 'a'], ['prima', 'h'], ['borges', 'h'], ['carmencita', 'h'], ['la-ballena', 'ha']
  ],
    pascual: [
      ['leche-hogar', 'a'], ['leche-brik', 'a'], ['sin-lactosa', 'a'], ['movit', 'a'], ['batidos-brik', 'a'], ['vivesoy-bebidas', 'a'],
      ['natas-mantequilla-hogar', 'a'], ['yogures-hosteleria', 'h'], ['yogures', 'a'], ['flan-natillas', 'a'],
      ['bifrutas-hogar', 'a'], ['bifrutas', 'h'], ['zumos', 'h']
    ]
  };
  /* portada de cada vista: la de Alimentación no puede ser la de Hostelería */
  var PORTADA = {
    despensa: { a: { src: 'assets/despensa/portada-despensa-alimentacion.jpg', w: 1800, h: 800, alt: 'Mermeladas, tomate, pisto y conservas Helios sobre una repisa roja',
      txt: 'Marcas de siempre para tu tienda: conservas, mermeladas, tomate, legumbres, caldos y zumos.' } },
    pascual: { a: { src: 'assets/pascual/portada-pascual-alimentacion.jpg', w: 1800, h: 800, alt: 'Leche Pascual en brik entera, semidesnatada y desnatada, Movit y batidos',
      txt: 'Leche en brik, Movit, batidos, yogures, flanes y natillas de Grupo Pascual.' } }
  };
  var DEFECTO = { despensa: 'ha', pascual: 'h' };
  var AUD = MAPAS[PAGINA];
  var mount = document.getElementById('familias');
  var nav = document.querySelector('.sh-sub.ds-modo');
  if (!mount || !nav) return;
  var COPY = PAGINA === 'pascual' ? { h: 'Leche, barra y carta', a: 'Lácteos para tu tienda' } : {
    h: 'Una selección para hostelería',
    a: 'Una selección para tu tienda'
  };
  function audOf(id) {
    for (var i = 0; i < AUD.length; i++) if (id.indexOf(AUD[i][0]) === 0) return AUD[i][1];
    return DEFECTO[PAGINA];
  }
  var op = document.querySelector('.pw-opening'), opImg = op && op.querySelector('.pw-opening-bg'), opTxt = op && op.querySelector('.pw-opening-copy > p:not(.pw-kicker)'), opMore = op && op.querySelector('.pw-more-text');
  var ORIG = opImg ? { src: opImg.getAttribute('src'), w: opImg.getAttribute('width'), h: opImg.getAttribute('height'), alt: opImg.getAttribute('alt'), txt: opTxt ? opTxt.textContent : '' } : null;
  function portada(mode) {
    if (!opImg) return;
    var c = (PORTADA[PAGINA] || {})[mode] || ORIG;
    if (opImg.getAttribute('src') !== c.src) { opImg.setAttribute('src', c.src); opImg.setAttribute('width', c.w); opImg.setAttribute('height', c.h); opImg.setAttribute('alt', c.alt); }
    if (opTxt) opTxt.textContent = c.txt;
    if (opMore) opMore.hidden = mode !== 'h';
  }
  function apply(mode, scroll) {
    portada(mode);
    var scenes = mount.querySelectorAll(':scope > .pw-scene');
    if (!scenes.length) return false;
    var vis = [];
    scenes.forEach(function (s) {
      var ok = audOf(s.id).indexOf(mode) > -1;
      s.hidden = !ok;
      s.classList.toggle('ds-off', !ok);
      if (ok) vis.push(s);
    });
    var total = String(vis.filter(function (s) { return s.querySelector('.pw-scene-label'); }).length).padStart(2, '0'), n = 0;
    vis.forEach(function (s) {
      var l = s.querySelector('.pw-scene-label span');
      if (l) l.textContent = String(++n).padStart(2, '0') + ' / ' + total;
    });
    nav.querySelectorAll('a').forEach(function (a) {
      var on = a.getAttribute('data-modo') === mode;
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var b = document.querySelector('.pw-opening-bottom span');
    if (b) b.textContent = COPY[mode];
    document.documentElement.setAttribute('data-despensa', mode);
    try { localStorage.setItem('despensa-modo', mode); } catch (e) {}
    if (window.ScrollTrigger) setTimeout(function () { window.ScrollTrigger.refresh(); }, 60);
    return true;
  }
  function fromHash() {
    var h = (location.hash || '').slice(1);
    if (h === 'hosteleria') return 'h';
    if (h === 'alimentacion') return 'a';
    if (h) { // enlace a una sección concreta: abre la vista donde está
      var t = document.getElementById(h);
      if (t) { var s = t.closest('.pw-scene'); if (s) return audOf(s.id).charAt(0); }
    }
    return null;
  }
  /* la mini cabecera se queda siempre justo debajo de la cabecera fija (en móvil la cabecera es más alta) */
  function colocar() {
    var h = document.querySelector('.site-header');
    if (!h) return;
    var t = parseFloat(getComputedStyle(h).top) || 0;
    nav.style.top = Math.round(t + h.offsetHeight) + 'px';
    document.documentElement.style.setProperty('--dsn', nav.offsetHeight + 'px');
    document.documentElement.style.setProperty('--ds-bottom', Math.round(t + h.offsetHeight + nav.offsetHeight) + 'px');
  }
  colocar();
  ['load', 'resize', 'orientationchange'].forEach(function (ev) { window.addEventListener(ev, colocar); });
  setTimeout(colocar, 400); setTimeout(colocar, 1500); setTimeout(colocar, 3500);
  if (window.ResizeObserver) { var ro = new ResizeObserver(colocar); var hh = document.querySelector('.site-header'); if (hh) ro.observe(hh); }
  var mode = fromHash() || 'h';
  function init() {
    if (!apply(mode)) return false;
    var h = (location.hash || '').slice(1);
    if (h && h !== 'hosteleria' && h !== 'alimentacion') setTimeout(function () { var t = document.getElementById(h); if (t) t.scrollIntoView(); }, 200);
    return true;
  }
  if (!init()) {
    var mo = new MutationObserver(function () { if (init()) mo.disconnect(); });
    mo.observe(mount, { childList: true });
  }
  nav.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-modo]');
    if (!a) return;
    e.preventDefault();
    mode = a.getAttribute('data-modo');
    apply(mode);
    history.replaceState(null, '', mode === 'h' ? '#hosteleria' : '#alimentacion');
    window.scrollTo({ top: 0 });
  });
  window.addEventListener('hashchange', function () {
    var m = fromHash(); if (m && m !== mode) { mode = m; apply(mode); }
  });
})();
