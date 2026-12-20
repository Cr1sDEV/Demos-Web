# Fuego Rosa

[Demo de la tienda](https://cr1sdev.github.io/Demos-Web/fuego-rosa/) · [Uñas press on](https://cr1sdev.github.io/Demos-Web/fuego-rosa/#unas)

El catálogo combina fotos de producto con modelos ilustrativos de maquillaje y cuatro sets de uñas. En cada set se puede girar el conjunto y ampliar una uña para ver el relieve. El visor usa Three.js y WebGL 2. Si el dispositivo no lo admite, se conserva la fotografía.

## Desarrollo

Usa Node.js 24 y ejecuta los comandos desde esta carpeta.

```sh
npm ci
npm run dev
```

Ejecuta `npm run build` para regenerar `../fuego-rosa/`. Publica los cambios del código y la carpeta generada juntos. Para una presentación local sin servidor, ejecuta `npm run portable` y abre `portable/index.html`.

## Catálogo

Las 24 fichas usan fotos y precios de referencia de [Flamenco Beauty Chile](https://flamencobeauty.cl/). Cada producto en `src/catalogo.json` conserva el enlace de origen. Las fotografías se guardan como `src/fotos/ID-0.webp` para la vista general y `ID-1.webp` en adelante para las variantes. Las imágenes de campaña son ilustrativas. El inventario y los precios del local no están confirmados.

Los modelos se definen en `src/Model.jsx` y `src/Nails.js`. Los colores del visor son orientativos. Para agregar un tono a la bolsa se elige la variante en la ficha. La bolsa y los favoritos se guardan en el navegador. Se puede descargar una lista para la visita al local sin realizar una compra o reserva.
