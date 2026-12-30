/* Felicitación de Año Nuevo: ventana que sale al entrar en la web, en cualquier página, una vez por visita.
   Empieza y termina sola (hora peninsular): del 31/12/2026 a las 00:00 al 02/01/2027 a las 00:00 (48 horas).
   Para verla fuera de esas fechas: añadir ?felicitacion=ver a la dirección. */
(function () {
  'use strict';
  var DESDE = Date.parse('2026-12-31T00:00:00+01:00'), HASTA = Date.parse('2027-01-02T00:00:00+01:00');
  var ESPERA = 3000, DURA = 15000; /* sale a los 3 segundos y se cierra sola a los 15 */
  var FOTO = 'assets/feliz-2027.webp?v=1', ALT = 'Distribuciones Valentín. Feliz año nuevo 2027. Vosotros y nosotros: la verdadera suerte es seguir trabajando juntos un año más. Gracias por vuestra confianza.';
  var prueba = /[?&]felicitacion=ver\b/.test(location.search), ahora = Date.now();
  if (!prueba) {
    if (ahora < DESDE || ahora >= HASTA) return;
    try { if (sessionStorage.getItem('dvm-felicitacion') === '1') return; } catch (e) { /* sin almacenamiento */ }
  }
  var css = '.fel{border:0;padding:0;margin:auto;background:none;max-width:none;max-height:none;overflow:visible}' +
    '.fel::backdrop{background:rgba(20,4,8,.72)}' +
    '.fel-c{position:relative;width:min(560px,calc(100vw - 32px),calc((100dvh - 98px) * 1080 / 1350));border-radius:18px;overflow:hidden;text-align:center;background:#2f0008;border:1px solid #d9b25f;box-shadow:0 30px 80px rgba(0,0,0,.5)}' +
    '.fel-foto{display:block;width:100%;height:auto}' +
    '.fel-ok{display:block;width:100%;min-height:50px;padding:0 10px;border:0;background:#f0cf83;color:#3c0a15;font:inherit;font-weight:700;font-size:16px;cursor:pointer}' +
    '.fel-x{position:absolute;top:10px;right:10px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(0,0,0,.45);color:#fff;font-size:26px;line-height:1;cursor:pointer}' +
    '.fel button:focus-visible{outline:3px solid #fff;outline-offset:-5px}' +
    '@media(prefers-reduced-motion:no-preference){.fel[open] .fel-c{animation:fel .45s ease-out}@keyframes fel{from{opacity:0;transform:translateY(18px) scale(.97)}}}';
  function abrir() {
    var d = document.createElement('dialog');
    if (!d.showModal) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    d.className = 'fel'; d.setAttribute('aria-label', 'Feliz año 2027');
    d.innerHTML = '<div class="fel-c"><img class="fel-foto" width="1080" height="1350" src="' + FOTO + '" alt="' + ALT + '">' +
      '<button type="button" class="fel-ok">Entrar en la web</button><button type="button" class="fel-x" aria-label="Cerrar">×</button></div>';
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('button')) d.close(); });
    var antes = document.documentElement.style.overflow, reloj;
    d.addEventListener('close', function () { clearTimeout(reloj); document.documentElement.style.overflow = antes; d.remove(); });
    document.body.appendChild(d);
    d.showModal(); document.documentElement.style.overflow = 'hidden'; d.querySelector('.fel-ok').focus();
    reloj = setTimeout(function () { d.close(); }, DURA);
    try { sessionStorage.setItem('dvm-felicitacion', '1'); } catch (e) { /* nada */ }
  }
  function cargar() { var i = new Image(); i.onload = function () { setTimeout(abrir, Math.max(0, ESPERA - (Date.now() - ahora))); }; i.src = FOTO; }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', cargar); else cargar();
})();
