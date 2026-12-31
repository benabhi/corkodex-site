# corkodex-site

Página de venta de Corkodex, en seis idiomas. Lo que se sube a `main` se publica solo en Cloudflare Pages: https://corkodex.pages.dev

- `index.html`, `estilo.css`: la página.
- `viaje.js`: el viaje en 3D por el corcho.
- `sonido.js`, `musica.mp3`: los sonidos y la música, que arrancan apagados.
- `pagina.js`, `textos.js`: idiomas, videos, subtítulos y el botón de compra (`COMPRA`, vacío hasta que abra la tienda).
- `videos/`: el video promocional y los quince videos cortos. Cloudflare acepta hasta 25 MiB por archivo.
- `functions/`, `piezas/`, `trozar.py`: los videos servidos por partes, para que no se corten. Al cambiar un video hay que correr `python3 trozar.py`.
