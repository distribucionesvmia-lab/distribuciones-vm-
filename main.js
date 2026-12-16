(function () {
  'use strict';
  var html = document.documentElement;
  /* El scroll suave del navegador estropea el cálculo de las secciones fijadas de GSAP (el furgón quedaba congelado y salía en blanco al abrir #catalogo y subir): en la portada va siempre instantáneo. */
  html.style.scrollBehavior = 'auto';
  var reduce = window.VM_REDUCE ? window.VM_REDUCE.matches : window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var dbg = location.search;
  window.addEventListener('error', function (e) { window.__err = e.message + ' @' + e.lineno; });

  /* ---------- funciones que no dependen de GSAP ---------- */
  var clock = document.getElementById('clock');
  function tick() {
    try { clock.textContent = new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' }).format(new Date()); } catch (e) {}
  }
  if (clock) { tick(); setInterval(tick, 30000); }

  var sel = document.getElementById('loc'), res = document.getElementById('res');
  if (sel && res) {
    var norm = function (t) { return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim(); };
    var zonas = Array.prototype.map.call(document.querySelectorAll('.zonas li'), function (li) {
      var cp = li.getAttribute('data-cp'), name = li.childNodes[0].textContent.trim();
      return { name: name, cp: cp, key: norm(name) };
    });
    var esc = function (t) { return t.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var show = function (q) {
      res.className = 'result';
      var n = norm(q);
      if (!n) { res.innerHTML = '<p>Te decimos al momento si llegamos a tu localidad.</p>'; return; }
      var hits = zonas.filter(function (z) { return z.key.indexOf(n) !== -1 || z.cp.indexOf(n.replace(/ /g, '')) === 0; });
      var exact = hits.filter(function (z) { return z.key === n || z.cp === n.replace(/ /g, ''); });
      if (exact.length) hits = exact;
      if (hits.length === 1) {
        res.className = 'result yes';
        res.innerHTML = '<strong>Sí</strong><p>Repartimos en ' + esc(hits[0].name) + ' (' + hits[0].cp + ').</p><small>Confirma los días de reparto en el formulario de contacto.</small>';
      } else if (hits.length > 1) {
        res.className = 'result yes';
        res.innerHTML = '<strong>Sí</strong><p>Varias localidades coinciden:</p><ul class="coinciden">' + hits.slice(0, 8).map(function (z) { return '<li>' + esc(z.name) + ' <span>' + z.cp + '</span></li>'; }).join('') + '</ul>' + (hits.length > 8 ? '<small>Y ' + (hits.length - 8) + ' más. Escribe algo más para afinar.</small>' : '');
      } else {
        res.innerHTML = '<p>No encontramos esa localidad en nuestra lista.</p><small>Escríbenos con el nombre de tu pueblo o su código postal y te confirmamos si llegamos.</small>';
      }
    };
    sel.addEventListener('input', function () { show(sel.value); });
  }

  var f = document.getElementById('f'), st = document.getElementById('st');
  var EMAIL = 'administracion@distribucionesvm.es'; // el formulario de contacto de la portada se envía a administración
  if (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!f.nombre.value.trim() || !f.ok.checked) { st.textContent = 'Indica tu nombre y acepta el consentimiento para continuar.'; return; }
      var body = 'Nombre: ' + f.nombre.value + '\nContacto: ' + f.contacto.value + '\n\n' + f.mensaje.value;
      st.textContent = 'Se abrirá tu programa de correo con el mensaje preparado. Si no se abre, escríbenos a ' + EMAIL + '.';
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Consulta desde la web') + '&body=' + encodeURIComponent(body);
    });
  }




  /* ---------- vídeo de inicio: arranca solo y sin sonido al verse; se pausa al salir ---------- */
  function armVideo() {
    var v = document.querySelector('.vid-el');
    if (!v || v.dataset.armed) return;
    v.dataset.armed = '1';
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
      });
    }, { threshold: 0.35 }).observe(v);
  }

  /* vídeo de fondo de «Un solo proveedor…»: solo corre mientras se ve esa sección */
  function armWhyVideo() {
    var v = document.querySelector('.why-bg');
    if (!v || v.dataset.armed) return;
    v.dataset.armed = '1';
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData)) return;
    new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
      });
    }, { rootMargin: '120px 0px', threshold: 0.01 }).observe(v.parentNode);
  }

  function start() {
    if (!window.gsap || !window.ScrollTrigger || reduce) { html.classList.add('static'); armVideo(); armWhyVideo(); return; }
    var gsap = window.gsap, ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    html.classList.add('gsap');
    ScrollTrigger.config({ ignoreMobileResize: true });

    // portada: entrada lenta de la fotografía y paralaje al salir
    gsap.fromTo('.hero-bg', { scale: 1.05 }, { scale: 1, duration: 2.8, ease: 'power3.out' });
    gsap.from('.hero h1, .hero-sub, .hero .actions, .hero-cap', { y: 36, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.25 });
    gsap.to('.hero-bg', { yPercent: 4, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-in', { yPercent: -10, autoAlpha: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: '40% top', end: 'bottom top', scrub: true } });

    // revelados con retardo escalonado
    gsap.utils.toArray('[data-r]').forEach(function (el) { el.removeAttribute('data-r'); });
    ScrollTrigger.batch('.con-sub, #f', {
      start: 'top 88%', once: true,
      onEnter: function (b) { gsap.fromTo(b, { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out', stagger: 0.09, overwrite: true, onComplete: function () { gsap.set(b, { clearProps: 'transform' }); } }); }
    });
    gsap.set('.con-sub, #f', { autoAlpha: 0 });

    // cifras
    gsap.utils.toArray('[data-count]').forEach(function (b) {
      var end = +b.dataset.count, o = { v: 0 };
      ScrollTrigger.create({ trigger: b, start: 'top 85%', once: true, onEnter: function () {
        gsap.to(o, { v: end, duration: 1.8, ease: 'power2.out', onUpdate: function () { b.textContent = Math.round(o.v); } });
      } });
      b.textContent = '0';
    });

    // titulares grandes: entrada por líneas
    gsap.utils.toArray('.big').forEach(function (h) {
      if (h.closest('.cafe') || h.closest('.drinks')) return;
      gsap.from(h, { y: 60, autoAlpha: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
    });

    var mm = gsap.matchMedia();
    mm.add({ desk: '(min-width: 1001px)', mob: '(max-width: 1000px)' }, function (ctx) {
      var mob = ctx.conditions.mob;
    });

    // aparición progresiva: cada bloque entra al ritmo del scroll (y se deshace al subir)
    try { (function () {
      function rise(targets, trig, o) {
        o = o || {};
        gsap.utils.toArray(targets).forEach(function (el, i) {
          gsap.fromTo(el, { y: o.y || 90, autoAlpha: 0, scale: o.scale || 1 }, { y: 0, autoAlpha: 1, scale: 1, ease: 'none',
            scrollTrigger: { trigger: trig ? (typeof trig === 'function' ? trig(el) : trig) : el, start: 'top ' + (97 - (o.step ? (i % o.step) * 5 : 0)) + '%', end: 'top ' + (o.end || 58) + '%', scrub: true } });
        });
      }
      rise('.why .big', null, { y: 70 });
      rise('.why-item', null, { y: 80, step: 4 });
      rise('.fig', null, { y: 70, step: 3 });
      rise('.cat-head', null, { y: 60 });
      rise('.card', null, { y: 110, scale: 0.94, step: 4, end: 52 });
      rise('.contacto .big', null, { y: 70 });
    })(); } catch (e) { window.__err = 'rise: ' + e.message; }

    // vídeo: arranca solo al verse
    try { armVideo();     } catch (e) { window.__err = 'vid: ' + e.message; }
    try { armWhyVideo();  } catch (e) { window.__err = 'why: ' + e.message; }

    // recorrido: escenas ilustradas con zoom y fundido controlados por el scroll
    (function () {
      var reco = document.getElementById('recorrido');
      if (!reco) return;
      var imgs = Array.prototype.slice.call(reco.querySelectorAll('.reco-scene img'));
      var left = imgs.length, okAll = true;
      function done() {
        if (--left > 0) return;
        if (!okAll) return; // faltan imágenes: la sección permanece oculta
        reco.hidden = false;
        var scenes = gsap.utils.toArray('.reco-scene'), caps = gsap.utils.toArray('.reco-cap'), dots = gsap.utils.toArray('.reco-dots i');
        gsap.set(scenes, { autoAlpha: 0 });
        gsap.set(caps, { autoAlpha: 0 });
        var mm = gsap.matchMedia();
        mm.add('(min-width: 0px)', function () {
          var tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: reco, start: 'top top', end: '+=' + (scenes.length * 170) + '%', pin: '.reco-stage', scrub: 0.8, invalidateOnRefresh: true } });
          tl.from('.reco-title', { y: 40, autoAlpha: 0, duration: 0.6, ease: 'power3.out' }, 0);
          scenes.forEach(function (s, i) {
            var t = i * 3;
            // entra desde lejos (escala menor) y se acerca; al final se agranda y se funde con la siguiente
            tl.fromTo(s, { autoAlpha: i === 0 ? 1 : 0, scale: i === 0 ? 1 : 0.78 }, { autoAlpha: 1, scale: 1, duration: i === 0 ? 0.01 : 1, ease: 'power2.out' }, t);
            tl.fromTo(caps[i], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }, t + 0.4);
            tl.to(s, { scale: 1.12, duration: 2, ease: 'none' }, t + 0.6);
            tl.call(function () { dots.forEach(function (d, k) { d.classList.toggle('on', k === i); }); }, null, t + 0.2);
            if (i < scenes.length - 1) {
              tl.to(s, { autoAlpha: 0, scale: 1.4, duration: 0.9, ease: 'power2.in' }, t + 2.1);
              tl.to(caps[i], { autoAlpha: 0, y: -24, duration: 0.6 }, t + 2.3);
            } else {
              tl.to({}, { duration: 1 }, t + 2.4);
            }
          });
        });
        var dr = (/[?&]reco=([0-9.]+)/.exec(dbg) || [])[1];
        if (dr) { var sr = document.createElement('style'); sr.textContent = 'main>section:not(#recorrido),.site-header,.foot{display:none!important}'; document.head.appendChild(sr); var st = ScrollTrigger.getAll().filter(function (x) { return x.trigger === reco; })[0]; if (st) { var an = st.animation; st.kill(true); an.progress(parseFloat(dr)); } }
        ScrollTrigger.refresh();
      }
      imgs.forEach(function (im) {
        var probe = new Image();
        probe.onload = function () { done(); };
        probe.onerror = function () { okAll = false; done(); };
        probe.src = im.getAttribute('src');
      });
    })();

    // del almacén a tu negocio: la furgoneta entra, presenta el servicio y sale
    var vs = document.querySelector('.van-stage');
    if (vs) {
      var mmV = gsap.matchMedia();
      mmV.add({ desk: '(min-width: 641px)', mob: '(max-width: 640px)' }, function (c) {
        var mob = c.conditions.mob, vf = document.getElementById('van-fig'), steps = gsap.utils.toArray('.van-step');
        var vw = function () { return window.innerWidth; };
        var home = 0;
        var tlV = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.van-world', start: 'top top', end: '+=' + (mob ? 280 : 300) + '%', pin: '.van-stage', scrub: 0.9, invalidateOnRefresh: true } });
        // entrada: no depende del scroll; sale sola en cuanto la sección asoma, para que no haya un vacío al llegar a ella
        gsap.set('.van-title', { y: 60, autoAlpha: 0 });
        gsap.set(vf, { transformOrigin: '50% 90%' });
        gsap.set(steps, { autoAlpha: 0, y: 40 });
        var entrada = gsap.timeline({ paused: true });
        entrada.to('.van-title', { y: 0, autoAlpha: 1, duration: 0.9, ease: 'power3.out' }, 0);
        ScrollTrigger.create({ trigger: '.van-world', start: 'top 88%', once: true, onEnter: function () { entrada.play(); } });
        // recorrido fijado: el título se atenúa, aparecen los tres pasos y la furgoneta sigue su camino hacia la izquierda
        // entrada ligada al scroll: al bajar, el camión aparece por la derecha y avanza hacia el centro
        tlV.fromTo(vf, { x: function () { return vw() * 1.15; }, scale: 0.94, filter: 'blur(5px)' }, { x: home, scale: 1, filter: 'blur(0px)', duration: 1.6, ease: 'power2.out' }, 0);
        tlV.fromTo('.van-title', { autoAlpha: 1, y: 0 }, { autoAlpha: 0.14, y: -20, duration: 1.2, immediateRender: false }, 0.6);
        steps.forEach(function (s, i) {
          tlV.to(s, { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power3.out' }, 1 + i * 1.5);
          if (mob) tlV.to(s, { autoAlpha: 0, y: -24, duration: 0.5 }, 1 + i * 1.5 + 1.0);
        });
        tlV.to({}, { duration: 1 });
        if (!mob) tlV.to(steps, { autoAlpha: 0, y: -28, duration: 1.1, stagger: 0.1 }, 6.4);
        tlV.to('.van-title', { autoAlpha: 0, duration: 1 }, 6.8);
        tlV.fromTo(vf, { filter: 'blur(0px)' }, { filter: 'blur(5px)', duration: 2.4, ease: 'power2.in', immediateRender: false }, 7);
        tlV.fromTo(vf, { x: 0 }, { x: function () { return -vw() * 1.2; }, duration: 3.2, ease: 'power2.in', immediateRender: false }, 7);
        var dv = (/[?&]van=([0-9.]+)/.exec(dbg) || [])[1];
        if (dv) { var st3 = document.createElement('style'); st3.textContent = 'main>section:not(.van-world),.site-header,.foot{display:none!important}'; document.head.appendChild(st3); tlV.scrollTrigger.kill(true); tlV.progress(parseFloat(dv)); }
      });
    }

    // tarjetas del catálogo: paralaje de la fotografía
    gsap.utils.toArray('.card-photo img').forEach(function (im) {
      gsap.fromTo(im, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // las imágenes diferidas cambian la altura de la página
    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
    var only = (/[?&]only=([a-z-]+)/.exec(dbg) || [])[1];
    if (only) { var so = document.createElement('style'); so.textContent = 'main>section:not(#' + only + '),.site-header,.foot{display:none!important}'; document.head.appendChild(so); setTimeout(function () { ScrollTrigger.refresh(); window.scrollTo(0, 1500); ScrollTrigger.update(); gsap.utils.toArray('.ad-products img').forEach(function (i) { gsap.set(i, { y: 0 }); }); }, 800); }
    var dy = (/[?&]y=([0-9]+)/.exec(dbg) || [])[1];
    if (dy) setTimeout(function () { window.scrollTo(0, +dy); ScrollTrigger.update(); }, 600);
  }

  /* enlaces con ancla desde otra página (index.html#catalogo): las secciones fijadas por GSAP cambian la altura de la página después de cargar,
     así que se vuelve a colocar la ancla cuando todo está montado y otra vez cuando las imágenes ya han cargado */
  function irAlAncla() {
    var id = decodeURIComponent((location.hash || '').slice(1));
    var el = id && document.getElementById(id);
    if (!el || /[?&](only|dv|y)=/.test(location.search)) return;
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    var hdr = document.querySelector('.site-header');
    var top = el.getBoundingClientRect().top + window.pageYOffset - (hdr ? hdr.offsetHeight : 0);
    window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
    document.documentElement.classList.remove('ir-ancla');
  }
  window.addEventListener('load', function () { setTimeout(irAlAncla, 250); setTimeout(irAlAncla, 1500); });
  /* clic en un enlace de ancla dentro de la propia portada (menú «Catálogo», botones): salto directo y recolocado, sin deriva por las secciones fijadas */
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('a[href^="#"]');
    var h = l && l.getAttribute('href');
    if (!h || h.length < 2 || !document.getElementById(decodeURIComponent(h.slice(1)))) return;
    e.preventDefault();
    if (location.hash !== h) history.pushState(null, '', h);
    irAlAncla(); setTimeout(irAlAncla, 500);
  });

  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
