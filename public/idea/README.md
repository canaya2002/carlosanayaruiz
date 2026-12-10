# Maquetas para prospectos

Páginas estáticas, sin listado y sin ningún enlace desde el sitio. Cada una
se publica soltando una carpeta aquí; no hay que tocar rutas, el sitemap ni
el middleware.

```
public/idea/<slug>/index.html
```

Eso queda en `https://www.carlosanayaruiz.com/idea/<slug>` y también con la
barra final. Las dos responden 200 con ese `index.html`. El nombre de la
carpeta es la URL: usa un slug que no se adivine.

`/idea` y `/idea/` sin slug responden 404. No se genera un índice.

`next.config.ts` añade `X-Robots-Tag: noindex, nofollow` a todo `/idea/*`.
No las metas en el sitemap y no las enlaces desde ninguna página.

El HTML tiene que ser autónomo. La CSP del sitio permite estilos en línea y
fuentes e imágenes `data:`; un script o una fuente de otro dominio no va a
cargar.
