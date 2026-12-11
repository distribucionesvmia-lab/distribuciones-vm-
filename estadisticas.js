/* Estadísticas propias de la web (sin cookies, sin guardar nada en el navegador, sin servicios de terceros).
   Envía un aviso muy pequeño al contador que está en el ordenador de la empresa: la página, de dónde viene, el
   tipo de pantalla y, si la visita llega por un QR, su marca (?o=furgoneta). No se envía ni se guarda ningún dato
   personal. Si el visitante lo pide (Do Not Track / Global Privacy Control), no se cuenta.
   ACTIVAR: poner abajo la dirección del contador (la que da Tailscale Funnel). Vacía = apagado. */
(function () {
  'use strict';
  var CONTADOR = 'https://distribucionesvm-pedidos.tailc4a490.ts.net:8443';
  if (!CONTADOR) return;
  var q = new URLSearchParams(location.search);
  /* prueba: abrir la web con ?estadisticas=prueba y mirar el aviso que sale en pantalla */
  var PRUEBA = q.get('estadisticas') === 'prueba';
  var bloqueo = '';
  if (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) bloqueo = 'Tu navegador pide no ser rastreado (No rastrear / Control de privacidad global), por eso esta visita no se cuenta.';
  try { if (localStorage.getItem('dvm-sin-contar') === '1') bloqueo = 'Este navegador tiene la marca "no contarme" (se puso al abrir la web con ?estadisticas=no). Abre la web con ?estadisticas=si para quitarla.'; } catch (e) { /* sin almacenamiento: se cuenta igual */ }
  if (q.get('estadisticas') === 'no') { try { localStorage.setItem('dvm-sin-contar', '1'); } catch (e) { /* nada */ } if (PRUEBA) avisar('Marca "no contarme" puesta en este navegador.', false); return; }
  if (q.get('estadisticas') === 'si') { try { localStorage.removeItem('dvm-sin-contar'); } catch (e) { /* nada */ } bloqueo = (navigator.doNotTrack === '1' || navigator.globalPrivacyControl) ? bloqueo : ''; }
  if (bloqueo) { if (PRUEBA) avisar('NO SE CUENTA: ' + bloqueo, false); return; }
  if (PRUEBA) avisar('El script de estadísticas está cargado y este navegador sí se cuenta.', true);

  function avisar(t, ok) {
    var d = document.createElement('div');
    d.style.cssText = 'position:fixed;z-index:99999;left:12px;right:12px;top:12px;padding:12px 14px;border-radius:10px;font:600 14px/1.35 system-ui,sans-serif;color:#fff;background:' + (ok ? '#1d7a3a' : '#b3171b');
    d.textContent = t; d.style.top = (12 + 56 * (window.__dvmAv = (window.__dvmAv || 0) + 1) - 56) + 'px'; document.body.appendChild(d); setTimeout(function () { d.remove(); window.__dvmAv--; }, 15000);
  }
  function probar(d) {
    var url = CONTADOR.replace(/\/$/, '') + '/hit';
    avisar('Probando el contador de estadísticas… (si en 8 segundos no sale nada más, no responde)', true);
    var ac = window.AbortController ? new AbortController() : null;
    if (ac) setTimeout(function () { ac.abort(); }, 8000);
    fetch(url, { method: 'POST', body: JSON.stringify(d), mode: 'cors', signal: ac ? ac.signal : undefined })
      .then(function (r) { avisar(r.status === 204 || r.ok ? 'Estadísticas OK: el contador ha recibido la visita (' + r.status + ').' : 'El contador responde ' + r.status + (r.status === 403 ? ' (origen no permitido: falta esta web en webs_permitidas de config.json)' : '') + '.', r.ok); })
      .catch(function (e) { avisar('No se llega al contador (' + url + '): ordenador apagado, programa cerrado, Funnel parado o bloqueado por el navegador.', false); });
  }

  function enviar(d) {
    d.p = location.pathname.replace(/^\/vm-[0-9a-f]{10}(?=\/|$)/, '') || '/';
    d.w = window.innerWidth || 0;
    var cuerpo = JSON.stringify(d), url = CONTADOR.replace(/\/$/, '') + '/hit';
    if (PRUEBA) { probar(d); return; }
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(url, new Blob([cuerpo], { type: 'text/plain' }))) return;
    } catch (e) { /* se prueba con fetch */ }
    try { fetch(url, { method: 'POST', body: cuerpo, keepalive: true, mode: 'no-cors' }); } catch (e) { /* no pasa nada */ }
  }

  /* se cuenta toda visita (anónima, sin cookies); solo se omite si el navegador pide no ser rastreado */
  function aceptado() { return true; }
  var origen = (q.get('o') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 30);
  var viene = '';
  try { viene = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) { viene = ''; }
  var contada = false;
  function contarVisita() { if (contada || !aceptado()) return; contada = true; enviar({ k: 'v', o: origen, r: viene }); }
  contarVisita();
  document.addEventListener('dvm-cookies', function () { contarVisita(); });

  document.addEventListener('click', function (e) {
    if (!aceptado()) return;
    var a = e.target.closest && e.target.closest('a,button');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('tel:') === 0) enviar({ k: 'e', e: 'llamar' });
    else if (h.indexOf('mailto:') === 0) enviar({ k: 'e', e: 'correo' });
    else if (a.id === 'vmc-launcher' || (a.classList && a.classList.contains('vmc-teaser-txt'))) enviar({ k: 'e', e: 'asistente' });
  }, true);

  /* formularios (portada y Menaje): se cuenta solo si pasa la validación y se prepara el correo */
  document.addEventListener('submit', function () {
    if (!aceptado()) return;
    setTimeout(function () {
      var st = document.getElementById('st') || document.querySelector('.menaje-status');
      if (st && /Se abrirá/.test(st.textContent)) enviar({ k: 'e', e: 'formulario' });
    }, 80);
  });
})();
