# Fuego Rosa

[Demo de la tienda](https://cr1sdev.github.io/Demos-Web/fuego-rosa/) · [Estudio 3D](https://cr1sdev.github.io/Demos-Web/fuego-rosa/#catalogo-3d) · [Uñas press on](https://cr1sdev.github.io/Demos-Web/fuego-rosa/#unas)

Los 24 productos tienen fotos y un modelo ilustrativo en 3D. Toca **3D** en el catálogo o **Ver en 3D** en la ficha. Las flechas junto al nombre recorren los resultados en el orden elegido. En los cuatro sets de uñas puedes ampliar una uña para ver el relieve. El visor se carga al abrirlo y usa Three.js y WebGL 2. Si el dispositivo no lo admite, se conserva la fotografía.

Arrastra para girar y usa dos dedos o la rueda del mouse para acercar. Con el visor enfocado, las flechas del teclado giran el modelo, + y − cambian el zoom y 0 restablece la vista. Los tonos se pueden elegir en el visor o en la ficha y se conservan al agregar el producto a la bolsa.

## Desarrollo

Usa Node.js 24 y ejecuta los comandos desde esta carpeta.

```sh
npm ci
npm test
npm run dev
```

Ejecuta `npm run build` para regenerar `../fuego-rosa/`. Publica los cambios del código y la carpeta generada juntos. Para una presentación local sin servidor, ejecuta `npm run portable` y abre `portable/index.html`.

## Catálogo

Las 24 fichas usan fotos y precios de referencia de [Flamenco Beauty Chile](https://flamencobeauty.cl/). Cada producto en `src/catalogo.json` conserva el enlace de origen. Las fotografías se guardan como `src/fotos/ID-0.webp` para la vista general y `ID-1.webp` en adelante para las variantes. Las imágenes de campaña son ilustrativas. El inventario y los precios del local no están confirmados.

Los modelos se definen en `src/productModels.js` y `src/Nails.js`. El visor en `src/Model.jsx` reutiliza la escena al cambiar de producto. Los colores de `catalogo.json` son orientativos y siguen el orden de las variantes. La bolsa y los favoritos se guardan en el navegador. Se puede descargar una lista para la visita al local sin realizar una compra o reserva.
