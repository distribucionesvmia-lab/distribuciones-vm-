/* Ventana central de novedades: se abre desde la barra superior y muestra el artículo nuevo.
   Los artículos se anotan en novedades-datos.js. */
(function () {
  'use strict';
  var bar = document.querySelector('.news-bar');
  if (!bar) return;
  var lista = (window.DVM_NOVEDADES || []).filter(function (n) { return n && n.nombre; });
  /* La barra roja anuncia el primer artículo que tenga «anuncio» */
  var anun = lista.filter(function (n) { return n.anuncio; })[0];
  if (anun) { var tx = bar.querySelector('.news-txt'); if (tx) tx.textContent = anun.anuncio; var tg = bar.querySelector('.news-tag'); if (tg && anun.etiqueta) tg.textContent = anun.etiqueta; }
  /* Tarjeta de la portada: enseña las dos primeras novedades de la lista */
  var tarj = document.querySelector('.card-novedades');
  if (tarj) {
    tarj.querySelectorAll('.nov-mitad').forEach(function (m, k) {
      var n = lista[k];
      m.addEventListener('click', function (e) { if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1 || !lista[k]) return; e.preventDefault(); abre(k); });
      if (!n) { m.hidden = true; return; }
      var f = n.tarjeta || (n.fotos && n.fotos[0]) || n.foto, im = m.querySelector('img'), et = m.querySelector('.nov-et');
      if (f && im) im.src = f;
      m.classList.toggle('is-lata', !!n.tarjeta);
      if (et) { var mc = String(n.marca || '').split('·')[0].trim(); et.innerHTML = '<small></small><span></span>'; et.firstChild.textContent = mc; et.lastChild.textContent = n.nombre; }
    });
    if (lista.length < 2) tarj.style.gridTemplateColumns = '1fr';
  }
  var enPagina = /novedades\.html$/.test(location.pathname);
  var idx = 0, modal = null, previo = null;
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function contenido() {
    var n = lista[idx], foto, txt;
    if (!n) {
      foto = '<div class="nov-win-foto"><span class="nov-win-estrella" aria-hidden="true">✦</span></div>';
      txt = '<div class="nov-win-txt"><h2 id="nov-win-t">Muy pronto</h2><p>Aquí aparecerán los artículos nuevos que lleguen a la distribuidora.</p>' +
        '<div class="nov-win-acc"><a href="index.html#contacto">Pregúntanos por lo último</a></div></div>';
    } else {
      var meta = [n.marca, n.formato].filter(Boolean).map(esc).join(' · ');
      var fs = n.fotos && n.fotos.length ? n.fotos : (n.foto ? [n.foto] : []);
      foto = '<div class="nov-win-foto"><span class="nov-win-tag">' + esc(n.etiqueta || 'Nuevo') + '</span>' +
        (fs.length ? '<img class="nov-win-img" src="' + esc(fs[0]) + '" alt="' + esc(n.nombre) + '">' : '<span class="nov-win-estrella" aria-hidden="true">✦</span>') +
        (fs.length > 1 ? '<div class="nov-win-thumbs">' + fs.map(function (f, i) { return '<button type="button" class="nov-th' + (i === 0 ? ' is-on' : '') + '" data-src="' + esc(f) + '" aria-label="Ver foto ' + (i + 1) + '"><img src="' + esc(f) + '" alt=""></button>'; }).join('') + '</div>' : '') + '</div>';
      txt = '<div class="nov-win-txt">' + (n.fecha ? '<p class="nov-win-meta">' + esc(n.fecha) + '</p>' : '') +
        '<h2 id="nov-win-t">' + esc(n.nombre) + '</h2>' + (n.destacado ? '<p class="nov-win-dest">✦ ' + esc(n.destacado) + '</p>' : '') + (n.precio ? '<p class="nov-precio"><b>' + esc(n.precio) + '</b> <span>' + esc(n.precioNota || '') + '</span></p>' : '') + (meta ? '<p class="nov-win-meta">' + meta + '</p>' : '') +
        (n.texto ? '<p>' + esc(n.texto) + '</p>' : '') +
        (n.ficha && n.ficha.length ? '<dl class="nov-ficha">' + n.ficha.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl>' : '') +
        '<div class="nov-win-acc">' + (n.enlace ? '<a href="' + esc(n.enlace) + '">Ir a este producto en el catálogo</a>' : '<a href="index.html#contacto">Pedir información</a>') +
        (enPagina ? '' : '<a class="sec" href="novedades.html">Todas las novedades</a>') + '</div>' +
        (lista.length > 1 ? '<div class="nov-win-nav"><button type="button" data-d="-1" aria-label="Anterior">←</button><span>' + (idx + 1) + ' / ' + lista.length + '</span><button type="button" data-d="1" aria-label="Siguiente">→</button></div>' : '') + '</div>';
    }
    var lados = lista.length > 1 ? '<button type="button" class="nov-lado nov-lado-i" data-d="-1" aria-label="Novedad anterior">‹</button><button type="button" class="nov-lado nov-lado-d" data-d="1" aria-label="Novedad siguiente">›</button>' : '';
    txt = txt.replace(/<\/div>$/, '<button type="button" class="nov-win-volver">← Volver a donde estaba</button></div>');
    return '<button type="button" class="nov-win-cerrar" aria-label="Cerrar">×</button>' + lados + foto + txt;
  }
  function pinta() {
    var w = modal.querySelector('.nov-win');
    /* todas las novedades usan la altura de la más alta, para que la ventana no cambie de tamaño */
    if (!w.dataset.h || w.dataset.hw !== String(innerWidth + 'x' + innerHeight)) {
      var k = idx, mx = 0; w.style.minHeight = '';
      for (var i = 0; i < lista.length; i++) { idx = i; w.innerHTML = contenido(); mx = Math.max(mx, w.offsetHeight); }
      idx = k; w.dataset.h = mx; w.dataset.hw = innerWidth + 'x' + innerHeight;
    }
    w.innerHTML = contenido(); w.style.minHeight = w.dataset.h + 'px';
    var c = modal.querySelector('.nov-win-cerrar'); if (c) c.focus();
  }
  function abre(k) {
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'nov-modal';
      modal.innerHTML = '<div class="nov-win" role="dialog" aria-modal="true" aria-labelledby="nov-win-t"></div>';
      document.body.appendChild(modal);
      modal.addEventListener('click', function (e) {
        var t = e.target;
        if (t === modal || t.closest('.nov-win-cerrar') || t.closest('.nov-win-volver')) { cierra(); return; }
        var th = t.closest('.nov-th');
        if (th) { modal.querySelector('.nov-win-img').src = th.getAttribute('data-src'); modal.querySelectorAll('.nov-th').forEach(function (x) { x.classList.toggle('is-on', x === th); }); return; }
        var b = t.closest('[data-d]');
        if (b) { idx = (idx + Number(b.getAttribute('data-d')) + lista.length) % lista.length; pinta(); }
        else if (t.closest('.nov-win-acc a') && enPagina) { cierra(); }
      });
    }
    previo = document.activeElement; idx = k > 0 && k < lista.length ? k : 0;
    modal.classList.add('is-open'); document.documentElement.style.overflow = 'hidden'; pinta();
  }
  function cierra() { if (!modal) return; modal.classList.remove('is-open'); document.documentElement.style.overflow = ''; if (previo && previo.focus) previo.focus(); }
  bar.addEventListener('click', function (e) { if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return; e.preventDefault(); abre(); });
  document.addEventListener('keydown', function (e) { if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && modal && modal.classList.contains('is-open') && lista.length > 1) { idx = (idx + (e.key === 'ArrowRight' ? 1 : -1) + lista.length) % lista.length; pinta(); return; } if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) cierra(); });
})();
