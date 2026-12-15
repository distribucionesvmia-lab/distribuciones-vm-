# Cómo retirar o archivar la promoción de Navidad (promociones.html)

Cuando termine la vigencia (fecha de fin indicada en la sección «Vigencia»):

1. **Retirar de la navegación**: quitar los enlaces a `promociones.html` de `index.html`, la barra de novedades/cabecera (`site-header.js`) y `vinos.html`.
   Buscar con: `grep -rn "promociones.html" --include=*.html --include=*.js .`
2. **Dejar la URL viva pero sin oferta** (recomendado, evita 404 y conserva enlaces externos): sustituir el contenido de `<main>` de `promociones.html` por un aviso «Esta promoción ha finalizado» con enlace a `vinos.html`, y añadir en `<head>` `<meta name="robots" content="noindex,follow">`.
3. **Sitemap**: eliminar `promociones.html` de `sitemap.xml` (o actualizar su `<lastmod>` si se deja el aviso).
4. **Archivar**: mover el original a `_archivo/promociones-AAAA-navidad.html` (esa carpeta no debe publicarse; `_herramientas` ya se excluye del despliegue).
5. Revisar que `asistente-faq.js` y los textos de portada no mencionen ya la promoción.
6. Publicar y comprobar con Ctrl+F5.

No tocar `robots.txt`.
