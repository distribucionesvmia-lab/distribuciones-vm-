/* Genera el HTML estático de novedades.html a partir de novedades-datos.js + novedades.js.
   Uso (desde la raíz del repositorio, con el servidor local en :8765 o sin él):  node _herramientas/build-novedades.js
   Renderiza la página con Playwright, toma el listado ya pintado y lo guarda entre <!--nov:start--> y <!--nov:end-->,
   de forma que los artículos salgan en el HTML inicial sin necesidad de ejecutar JavaScript.
   Hay que volver a ejecutarlo cada vez que se cambie novedades-datos.js. */
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const root = path.resolve(__dirname, '..');
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
const srv = http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'Content-Type': mime[path.extname(f)] || 'application/octet-stream' }); r.end(d); } });
});
(async () => {
  await new Promise(ok => srv.listen(0, ok));
  const port = srv.address().port;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1300, height: 900 } });
  await p.goto('http://localhost:' + port + '/novedades.html'); await p.waitForTimeout(800);
  const html = await p.evaluate(() => {
    const g = document.getElementById('nov-grid').cloneNode(true);
    g.querySelectorAll('img.nov-im').forEach((im, i, all) => { im.removeAttribute('style'); });
    g.querySelectorAll('.nov-track').forEach(t => {
      t.querySelectorAll('.nov-im').forEach((im, i) => im.classList.toggle('is-on', i === 0));
      t.querySelectorAll('.nov-dots span').forEach((d, i) => d.classList.toggle('is-on', i === 0));
    });
    return g.innerHTML;
  });
  await b.close(); srv.close();
  const f = path.join(root, 'novedades.html'); let s = fs.readFileSync(f, 'utf8');
  const re = /<!--nov:start-->[\s\S]*?<!--nov:end-->/;
  if (!re.test(s)) throw new Error('Faltan los marcadores <!--nov:start--> / <!--nov:end--> en novedades.html');
  s = s.replace(re, () => '<!--nov:start-->' + html + '<!--nov:end-->');
  fs.writeFileSync(f, s); console.log('novedades.html actualizado: ' + (html.match(/<article/g) || []).length + ' artículos');
})();
