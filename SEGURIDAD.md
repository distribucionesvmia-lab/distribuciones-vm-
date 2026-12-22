# Seguridad de la web de Distribuciones VM

Este documento no se publica en la web (los `.md` se excluyen al desplegar).

## Qué está hecho en el código
- **Política de seguridad de contenido (CSP)** y política de referer en todas las páginas (`_herramientas/seguridad.py`).
  La web solo carga scripts, estilos, imágenes, vídeo y fuentes de sí misma y de Google Fonts; solo envía datos al contador
  de estadísticas; no admite plugins, ni cambiar la dirección base, ni enviar formularios a otra web. Probado en las 15 páginas
  sin violaciones, y comprobado que bloquea un script inyectado y una conexión a un dominio no permitido.
- **Enlaces externos** con `rel="noopener"` (comprobado: ninguno sin él).
- **Sin secretos en el repositorio** (comprobado: sin claves, tokens ni contraseñas; `config.json` del contador no está subido).
- **Contador de estadísticas** (`_herramientas/estadisticas/main.go`): solo acepta visitas con el origen de la web, «de dónde viene»
  solo guarda dominios válidos, el Excel no ejecuta fórmulas, el panel lleva cabeceras de seguridad, tiempos límite en los dos
  servidores y archivos de datos con permisos solo para el usuario. Hay que instalar el `.exe` nuevo (ver `LEEME.txt` de esa carpeta).

## Pendiente (lo tiene que hacer el titular, no se puede desde el código)
1. **Verificación en dos pasos (2FA)** en las **dos cuentas de GitHub** que publican la web. Es lo más importante: quien entre en una
   cuenta puede cambiar la web de todos.
2. **Proteger la rama de publicación** (`claude/sweet-bohr-lergl3`) en GitHub: Settings → Branches → exigir que nadie pueda
   borrarla ni forzar cambios sobre ella.
3. **Activar «Enforce HTTPS»** en Settings → Pages, y vigilar que el certificado de `distribucionesvm.es` se renueva.
4. **Alertas de seguridad** de GitHub: Settings → Code security → activar Dependabot alerts, «Secret scanning» y «Push protection».
5. **Correo del dominio (IONOS)**: comprobar que existen los registros **SPF, DKIM y DMARC** de `distribucionesvm.es`
   (impiden que alguien envíe correos haciéndose pasar por la empresa). Se miran en el panel de DNS de IONOS.
6. **Tailscale Funnel** expone al público la aplicación de pedidos y el contador: la aplicación de pedidos debe exigir
   acceso por cliente y limitar intentos fallidos; mantener Tailscale y Windows actualizados en ese ordenador.
7. **Copias de seguridad** de la carpeta `datos` del contador y de la base de la aplicación de pedidos.
8. El repositorio es **público**: contiene el ejecutable del contador y su código. No contiene contraseñas, pero si prefieres
   que no sea visible, puede pasarse a privado (GitHub Pages en privado requiere plan de pago).

## Pendiente técnico (mejora futura)
- Quitar `'unsafe-eval'` de la CSP: `chat.js` carga sus datos con `new Function`. Hay que cambiarlo con cuidado porque
  `despensa-products.js`, `menaje-products.js` y `vinos-products.js` declaran constantes globales que chocarían si se
  cargaran como scripts normales.
- Fijar las acciones de GitHub del despliegue a una versión exacta (commit) en `.github/workflows/pages.yml`.
- GitHub Pages no permite poner cabeceras HTTP (HSTS, X-Frame-Options): la CSP por meta no cubre `frame-ancestors`.
