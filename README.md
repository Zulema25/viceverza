# Viceversa Café

Propuesta de sitio estático para Viceversa Café, en Pachuca de Soto, Hidalgo.

## Vista previa

Abre `index.html` en el navegador. Google Maps, WhatsApp y las fuentes web requieren conexión a internet.

## Contenido editable

- En `data.js`, cambia `price: null` por el precio oficial como número en MXN.
- Completa `hours` con los horarios confirmados y agrega los perfiles oficiales a `socials` como objetos con `name` y `url`.
- Sustituye las fotografías en `assets/` con archivos del mismo nombre o actualiza sus referencias. El hero usa una versión compacta para pantallas pequeñas. Las imágenes actuales son ilustrativas y la marca tipográfica es provisional.
- Confirma el número de WhatsApp y la calificación y el recuento de Google antes de publicar. Actualiza las cifras en `index.html`.

## Cloudflare Pages o Netlify

Publica la carpeta que contiene `index.html`, `styles.css`, `data.js`, `app.js` y `assets/`. El sitio se sirve directamente, sin comando de compilación ni backend. Cuando tengas la dirección pública, añade `og:url` y sustituye el valor de `og:image` en `index.html` por la URL absoluta de la imagen. Puedes añadir también la URL canónica.

## Imágenes

Se usó ImageGen integrado. El hero parte del encargo de un capuchino y un croissant a la derecha, con luz cálida, madera oscura y espacio a la izquierda. Las fotos de menú y galería parten de una cuadrícula editorial de platillos, bebidas e interiores de cafetería con luz natural, madera y cerámica.
