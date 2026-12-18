# Demos Web — @Cr1sDEV

Catálogo público de sitios de muestra para comercios y empresas de la Región del Maule y Chile, desarrollados por **Cristóbal Soto Valenzuela** (`@Cr1sDEV`).

## Enlaces en vivo (GitHub Pages)

- **Portada:** https://cr1sdev.github.io/Demos-Web/
- **Panadería Freire (Curicó):** https://cr1sdev.github.io/Demos-Web/panaderia-freire/
- **Portafolio principal:** https://cr1sdev.github.io/

---

## Estructura del repositorio

```text
Demos-Web/
├── index.html
├── styles.css
├── app.js
├── .nojekyll
└── panaderia-freire/
    ├── index.html
    ├── styles.css
    ├── scene3d.js              # Vitrina 3D con Three.js, PBR y GLTFLoader
    ├── app.js                  # Carta del día y pedido directo por WhatsApp
    └── assets/
        ├── *.webp              # Fotografías únicas por producto
        └── textures/           # Mapas PBR seamless (albedo, normal, roughness)
```

---

## Integrar modelos `.glb` generados en Meshy (opcional)

La vitrina 3D de Panadería Freire (`panaderia-freire/scene3d.js`) ya incluye `GLTFLoader` listo para cargar archivos `.glb` externos sin modificar la escena:

1. Guarda tus archivos exportados desde Meshy dentro de `panaderia-freire/models/` (por ejemplo `marraqueta.glb`, `hallulla.glb`, `empanada.glb`, `torta.glb`).
2. En `panaderia-freire/scene3d.js`, asigna la ruta correspondiente dentro de `EXTERNAL_GLB_MODELS`:
   ```js
   const EXTERNAL_GLB_MODELS = {
     marraqueta: './models/marraqueta.glb',
     hallulla: './models/hallulla.glb',
     empanada: './models/empanada.glb',
     torta: './models/torta.glb',
   };
   ```
3. Cada modelo `.glb` se centrará, escalará y apoyará automáticamente sobre la superficie de estudio con sombras suaves e iluminación `RoomEnvironment`. Si una clave permanece en `null`, se muestra la malla esculpida con texturas PBR.

---

## Cómo agregar una nueva muestra

1. Crea una carpeta `<nombre-negocio>/` con su `index.html`, estilos, lógica y recursos en `./assets/`.
2. Registra la nueva entrada dentro de `DEMOS` en [`app.js`](./app.js).
3. Haz `git push` a `main` para publicarla automáticamente en GitHub Pages.
