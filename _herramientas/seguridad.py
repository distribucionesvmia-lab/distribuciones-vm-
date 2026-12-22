"""Pone en cada página una política de seguridad de contenido (CSP) y una política de referer.

Uso (desde la raíz del repositorio):  python3 -I _herramientas/seguridad.py

Qué hace: justo después de <meta charset> añade un bloque entre <!-- csp --> y <!-- /csp --> con:
  - Content-Security-Policy: solo permite cargar scripts, estilos, imágenes, vídeo y fuentes de la propia web
    (y las tipografías de Google), solo enviar datos al contador de estadísticas, y no permite plugins,
    ni cambiar la dirección base de la página, ni enviar formularios a otra web.
  - Referrer-Policy: al salir a otra web solo se envía el dominio, nunca la ruta completa.
Los scripts que están escritos dentro de la propia página se permiten por su huella (hash), no en bloque.
Es idempotente: se puede ejecutar siempre; si no cambia nada, no toca los archivos.
Ejecútalo antes de publicar, junto con cabecera.py, seo.py y versionar.py.
"""
import base64
import glob
import hashlib
import os
import re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
CONTADOR = 'https://distribucionesvm-pedidos.tailc4a490.ts.net:8443'   # igual que en estadisticas.js
BLOQUE = re.compile(r'\n?<!-- csp -->.*?<!-- /csp -->', re.S)
INLINE = re.compile(r'<script(?![^>]*\bsrc=)(?![^>]*type="application/ld\+json")[^>]*>(.*?)</script>', re.S)


def huella(js):
    return "'sha256-" + base64.b64encode(hashlib.sha256(js.encode('utf-8')).digest()).decode() + "'"


def politica(html):
    hashes = sorted({huella(m) for m in INLINE.findall(html) if m.strip()}) 
    script = ["'self'", "'unsafe-eval'"] + hashes   # 'unsafe-eval': chat.js carga sus datos con new Function (pendiente de quitar)
    partes = [
        "default-src 'self'",
        'script-src ' + ' '.join(script),
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data:",
        "media-src 'self'",
        f"connect-src 'self' {CONTADOR}",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "frame-src 'none'",
        'upgrade-insecure-requests',
    ]
    return '; '.join(partes)


def bloque(html):
    return ('\n<!-- csp -->\n'
            f'<meta http-equiv="Content-Security-Policy" content="{politica(html)}">\n'
            '<meta name="referrer" content="strict-origin-when-cross-origin">\n'
            '<!-- /csp -->')


def main():
    n = 0
    for f in sorted(glob.glob(os.path.join(ROOT, '*.html'))):
        s = open(f, encoding='utf-8').read()
        limpio = BLOQUE.sub('', s)
        m = re.search(r'<meta charset="[^"]*">', limpio, re.I)
        if not m:
            print('sin <meta charset>:', os.path.basename(f))
            continue
        nuevo = limpio[:m.end()] + bloque(limpio) + limpio[m.end():]
        if nuevo != s:
            open(f, 'w', encoding='utf-8').write(nuevo)
            n += 1
            print('actualizado', os.path.basename(f))
    print(n, 'páginas con la política de seguridad')


if __name__ == '__main__':
    main()
