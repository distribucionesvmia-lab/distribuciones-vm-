/* Despensa: dos páginas en una — Hostelería y Alimentación */
(function () {
  var PAGINA = /pascual/.test(location.pathname) ? 'pascual' : 'despensa';
  var MAPAS = {
    despensa: [ // [prefijo del id, 'h' hostelería, 'a' alimentación]
    ['carbonell', 'h'], ['gallina-blanca', 'h'],
    ['helios-el-sabor', 'h'], ['helios-categorias-hosteleria', 'h'], ['helios-formato-individual', 'h'], ['helios-tomate-frito-3-kg', 'h'], ['helios-', 'a'],
    ['calvo-formatos', 'h'], ['calvo-destacado', 'a'], ['calvo-mejillones', 'a'], ['calvo-alimentacion', 'a'], ['calvo-hosteleria', 'h'], ['calvo', 'a'],
    ['don-simon', 'a'], ['villa-campo', 'h'], ['luengo-video', 'ha'], ['luengo-frascos', 'a'], ['luengo', 'h'], ['basicos-cocina', 'h'], ['pasta-el-pavo', 'h'], ['pasta-gallo', 'a'], ['cerveza-refrescos', 'a'], ['prima-botes', 'a'], ['prima-maille', 'a'],  ['prima', 'h'], ['voll-damm', 'h'], ['borges', 'h'], ['carmencita', 'h']
  ],
    pascual: [
      ['leche-hogar', 'a'], ['leche-brik', 'a'], ['sin-lactosa', 'a'], ['movit', 'a'], ['batidos-brik', 'a'], ['vivesoy-bebidas', 'a'],
      ['natas-mantequilla-hogar', 'a'], ['yogures-hosteleria', 'h'], ['yogures', 'a'], ['flan-natillas', 'a'],
      ['bifrutas-hogar', 'a'], ['bifrutas', 'h'], ['zumos', 'h']
    ]
  };
  /* portada de cada vista: la de Alimentación no puede ser la de Hostelería */
  var PORTADA = {
    despensa: { a: { src: 'assets/despensa/portada-despensa-alimentacion.jpg?v=2', w: 1800, h: 800, alt: 'Mermeladas, tomate, pisto y conservas Helios sobre una repisa roja',
      tit: 'La despensa<br><em>de tu tienda.</em>',
      txt: 'Marcas de siempre para tu tienda: conservas, mermeladas, tomate, legumbres, caldos y zumos.' } },
    pascual: { a: { src: 'assets/pascual/portada-pascual-alimentacion.jpg?v=7', w: 2400, h: 1066, alt: 'Leche entera Pascual en botella y en brik de 1 litro sobre la mesa del desayuno familiar',
      kick: 'Distribuciones Valentín / Pascual',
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
  var op = document.querySelector('.pw-opening'), opImg = op && op.querySelector('.pw-opening-bg'), opTit = op && op.querySelector('h1'), opKick = op && op.querySelector('.pw-kicker'), opTxt = op && op.querySelector('.pw-opening-copy > p:not(.pw-kicker)'), opMore = op && op.querySelector('.pw-more-text');
  var ORIG = opImg ? { src: opImg.getAttribute('src'), w: opImg.getAttribute('width'), h: opImg.getAttribute('height'), alt: opImg.getAttribute('alt'), tit: opTit ? opTit.innerHTML : '', kick: opKick ? opKick.textContent : '', txt: opTxt ? opTxt.textContent : '' } : null;
  function portada(mode) {
    if (!opImg) return;
    var c = (PORTADA[PAGINA] || {})[mode] || ORIG;
    op.classList.toggle('is-copy-right', mode === 'a');
    if (opImg.getAttribute('src') !== c.src) { opImg.setAttribute('src', c.src); opImg.setAttribute('width', c.w); opImg.setAttribute('height', c.h); opImg.setAttribute('alt', c.alt); }
    if (opKick) opKick.textContent = c.kick || ORIG.kick;
    if (opTit) opTit.innerHTML = c.tit || ORIG.tit; /* en Alimentación el titular habla de la tienda, no de la cocina */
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
    setTimeout(function () { ajustarPaneles(); if (window.ScrollTrigger) window.ScrollTrigger.refresh(); }, 60);
    return true;
  }

  /* Correlación entre vistas: al cambiar de Hostelería a Alimentación (o al revés) se va a la sección equivalente
     (misma marca y mismo tipo de producto). [escena actual, escena destino] por prefijo de id. */
  var CORR = {
    despensa: {
      h: [['gallina-blanca', 'don-simon'], ['pasta-el-pavo', 'pasta-gallo'], ['helios-categorias-hosteleria', 'helios-categorias'], ['helios-formato-individual', 'helios-categorias'],
        ['helios-tomate-frito-3-kg', 'helios-categorias'], ['calvo-hosteleria', 'calvo-alimentacion-recetas'], ['calvo-formatos', 'calvo-destacado'],
        ['luengo-hosteleria', 'luengo-frascos'], ['prima-hosteleria', 'prima-botes-400'], ['prima-monodosis', 'prima-botes-400'], ['basicos-cocina', 'cerveza-refrescos']],
      a: [['don-simon', 'gallina-blanca'], ['pasta-gallo', 'pasta-el-pavo'], ['helios-mermeladas', 'helios-categorias-hosteleria'],
        ['helios-categorias', 'helios-categorias-hosteleria'], ['helios-tomate-frito-y-salsas', 'helios-categorias-hosteleria'], ['calvo-alimentacion-recetas', 'calvo-hosteleria'], ['calvo-destacado', 'calvo-formatos'],
        ['calvo-mejillones', 'calvo-formatos'], ['calvo-alimentacion', 'calvo-formatos'], ['luengo-frascos', 'luengo-hosteleria'],
        ['prima-botes-400', 'prima-hosteleria'], ['cerveza-refrescos', 'basicos-cocina']]
    },
    pascual: {
      h: [['leche-intense', 'leche-hogar'], ['leche-classic-10l', 'leche-brik'], ['bag-in-box-10l', 'leche-brik'], ['leche-classic-botella', 'leche-hogar'],
        ['leche-extra-creme', 'leche-hogar'], ['vivesoy', 'vivesoy-bebidas'], ['batidos-vidrio', 'batidos-brik'], ['natas', 'natas-mantequilla-hogar'],
        ['mantequillas', 'natas-mantequilla-hogar'], ['zumos', 'bifrutas-hogar'], ['bifrutas', 'bifrutas-hogar'], ['yogures-hosteleria', 'yogures']],
      a: [['leche-hogar', 'leche-classic-botella'], ['leche-brik', 'leche-classic-botella'], ['sin-lactosa', 'vivesoy'], ['movit', 'leche-extra-creme'],
        ['vivesoy-bebidas', 'vivesoy'], ['batidos-brik', 'batidos-vidrio'], ['natas-mantequilla-hogar', 'natas'], ['bifrutas-hogar', 'bifrutas'],
        ['yogures', 'yogures-hosteleria'], ['flan-natillas', 'yogures-hosteleria']]
    }
  };
  /* dentro de una escena de carrusel, el panel visible puede llevar a otra sección */
  var PISTAS = { pascual: { h: [['vivesoy', /sin lactosa/i, 'sin-lactosa']] } };
  function porPrefijo(lista, id) {
    for (var i = 0; i < lista.length; i++) if (id.indexOf(lista[i][0]) === 0) return lista[i];
    return null;
  }
  function escenaActual(m) {
    var bottom = parseFloat(document.documentElement.style.getPropertyValue('--ds-bottom')) || 140, line = bottom + 40, best = null;
    mount.querySelectorAll(':scope > .pw-scene').forEach(function (s) {
      if (s.hidden) return;
      var r = s.getBoundingClientRect();
      if (r.top <= line && r.bottom > line) best = { el: s, r: r, line: line };
    });
    return best;
  }
  function destino(cur, nuevo) {
    if (!cur) return null;
    var id = cur.el.id, scenes = [].slice.call(mount.querySelectorAll(':scope > .pw-scene'));
    var viejo = nuevo === 'a' ? 'h' : 'a';
    if (audOf(id).indexOf(nuevo) > -1) return cur.el; // sirve en las dos vistas: se queda donde está
    var pistas = (PISTAS[PAGINA] || {})[viejo] || [];
    for (var i = 0; i < pistas.length; i++) {
      if (id.indexOf(pistas[i][0]) !== 0) continue;
      var panels = cur.el.querySelectorAll('.pw-b-panel');
      if (!panels.length) continue;
      var p = (cur.line - cur.r.top) / Math.max(1, cur.r.height - window.innerHeight);
      var idx = Math.min(panels.length - 1, Math.max(0, Math.floor(p * panels.length)));
      if (pistas[i][1].test(panels[idx].textContent)) { var t = document.getElementById(pistas[i][2]); if (t) return t; }
    }
    var par = porPrefijo((CORR[PAGINA] || {})[viejo] || [], id);
    if (par) { var d = document.getElementById(par[1]); if (d && audOf(d.id).indexOf(nuevo) > -1) return d; }
    var marca = id.split('-')[0], same = scenes.filter(function (s) { return audOf(s.id).indexOf(nuevo) > -1 && s.id.split('-')[0] === marca; });
    if (same.length) return same[0];
    var ia = scenes.indexOf(cur.el), mejor = null, dist = 1e9;
    scenes.forEach(function (s, j) { if (audOf(s.id).indexOf(nuevo) > -1 && Math.abs(j - ia) < dist) { dist = Math.abs(j - ia); mejor = s; } });
    return mejor;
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
  /* altura de los paneles de los carruseles: lo que queda de pantalla bajo la cabecera, el título y el texto */
  function ajustarPaneles() {
    var bottom = parseFloat(document.documentElement.style.getPropertyValue('--ds-bottom')) || 140;
    mount.querySelectorAll(':scope > .pw-b').forEach(function (s) {
      if (s.hidden) return;
      var st = s.querySelector('.pw-sticky'), w = s.querySelector('.pw-b-window');
      if (!st || !w) return;
      if (window.innerWidth < 761) { s.style.removeProperty('--phb'); return; }
      var off = w.getBoundingClientRect().top - st.getBoundingClientRect().top;
      /* el recuadro fijo mide 100svh (pantalla con la barra del navegador visible); innerHeight crece al esconderse la barra y las tarjetas salían cortadas */
      var alto = Math.min(st.clientHeight, window.innerHeight - bottom);
      var ph = Math.max(180, Math.min(560, alto - off - 56));
      s.style.setProperty('--phb', Math.round(ph) + 'px');
    });
  }
  /* en tablet/móvil la barra del navegador se encoge al hacer scroll y cambia la altura: eso no debe recalcular nada (provocaba saltos) */
  var vw = window.innerWidth, vh = window.innerHeight;
  window.addEventListener('load', function () { setTimeout(ajustarPaneles, 50); });
  ['resize', 'orientationchange'].forEach(function (ev) { window.addEventListener(ev, function () {
    if (window.innerWidth === vw && Math.abs(window.innerHeight - vh) < 160) return;
    vw = window.innerWidth; vh = window.innerHeight; setTimeout(ajustarPaneles, 50);
  }); });
  [300, 1000, 2500].forEach(function (ms) { setTimeout(ajustarPaneles, ms); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustarPaneles);
  /* las posiciones de las escenas cambian cuando cargan las imágenes: se recalculan para que el scroll no se descuadre */
  document.documentElement.style.overflowAnchor = 'none';
  var rt; function recalcular() { clearTimeout(rt); rt = setTimeout(function () { if (window.ScrollTrigger) window.ScrollTrigger.refresh(); }, 250); }
  window.addEventListener('load', recalcular);
  mount.addEventListener('load', recalcular, true);
  nav.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-modo]');
    if (!a) return;
    e.preventDefault();
    var nuevo = a.getAttribute('data-modo');
    if (nuevo === mode) return;
    var tgtId = null, cur = escenaActual(mode);
    if (cur) { var tt = destino(cur, nuevo); if (tt) tgtId = tt.id; }
    mode = nuevo;
    apply(mode);
    history.replaceState(null, '', mode === 'h' ? '#hosteleria' : '#alimentacion');
    window.scrollTo(0, 0);
    if (tgtId) [250, 700, 1400].forEach(function (ms) { setTimeout(function () {
      var t = document.getElementById(tgtId); if (!t) return;
      var bottom = parseFloat(document.documentElement.style.getPropertyValue('--ds-bottom')) || 140, y = 0, e = t;
      while (e) { y += e.offsetTop; e = e.offsetParent; } // posición absoluta, sin depender del scroll actual
      var html = document.documentElement, prev = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      window.scrollTo(0, Math.max(0, y - bottom));
      html.style.scrollBehavior = prev;
    }, ms); });
  });
  window.addEventListener('hashchange', function () {
    var m = fromHash(); if (m && m !== mode) { mode = m; apply(mode); }
  });
})();
