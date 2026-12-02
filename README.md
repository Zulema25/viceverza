# Viceversa Café

Propuesta de sitio estático para Viceversa Café, en Pachuca de Soto, Hidalgo.

## Vista previa

Abre `index.html` en el navegador. Google Maps, WhatsApp y las fuentes web requieren conexión a internet.

## Contenido editable

- En `data.js`, cambia `price: null` por el precio oficial como número en MXN.
- Actualiza `hours` si cambia el horario publicado en [Restaurant Guru](https://es.restaurantguru.com/Viceversa-Cafe-Pachuca) y [Wanderlog](https://www.wanderlog.com/place/details/10863399).
- El perfil en `socials` y la frase «Café buena onda» provienen de [@viceversacafe.mx](https://www.instagram.com/viceversacafe.mx/).
- Sustituye las fotografías en `assets/` con archivos del mismo nombre o actualiza sus referencias. La portada usa una versión compacta para pantallas pequeñas. Las fotos del menú son ilustrativas. El encabezado y el pie de página usan el logo proporcionado de Viceversa Café.
- El teléfono coincide con el publicado en Restaurant Guru. Verifica que siga recibiendo mensajes de WhatsApp y actualiza la calificación de Google en `index.html` si cambia.

## Cloudflare Pages o Netlify

Publica la carpeta que contiene `index.html`, `styles.css`, `data.js`, `app.js` y `assets/`. El sitio se sirve directamente, sin comando de compilación ni backend. Cuando tengas la dirección pública, añade `og:url` y sustituye el valor de `og:image` en `index.html` por la URL absoluta de la imagen. Puedes añadir también la URL canónica.

## Imágenes

La portada usa una foto del salón de la [ficha de Google Maps](https://www.google.com/maps?cid=18287177607168311441). La galería incluye esa foto y tres fotografías de la [ficha de Viceversa Café en Restaurant Guru](https://es.restaurantguru.com/Viceversa-Cafe-Pachuca). Las fotos ilustrativas del menú se generaron con ImageGen.
