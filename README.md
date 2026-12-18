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
    ├── models/                 # Modelos .glb optimizados (Meshy)
    │   ├── marraqueta.glb
    │   └── torta.glb
    └── assets/
        ├── *.webp              # Fotografías únicas por producto
        └── textures/           # Mapas PBR seamless (albedo, normal, roughness)
```

---

## Modelos `.glb` de Meshy e integración

La vitrina 3D de Panadería Freire (`panaderia-freire/scene3d.js`) ya carga de forma asíncrona `panaderia-freire/models/marraqueta.glb` y `panaderia-freire/models/torta.glb` con respaldo procedural automático:

1. Para reemplazar o sumar otra pieza (por ejemplo `hallulla.glb` o `empanada.glb`), guarda el archivo optimizado dentro de `panaderia-freire/models/`.
2. En `panaderia-freire/scene3d.js`, asigna su configuración dentro de `EXTERNAL_GLB_MODELS`:
   ```js
   const EXTERNAL_GLB_MODELS = {
     marraqueta: { url: './models/marraqueta.glb', rotY: 0, maxHoriz: 2.48, maxVert: 1.42 },
     hallulla: null,
     empanada: null,
     torta: { url: './models/torta.glb', rotY: 0, maxHoriz: 2.38, maxVert: 1.48 },
   };
   ```
3. Cada `.glb` se centra, escala, rota (`rotY`) y apoya automáticamente sobre la superficie de estudio con sombras suaves e iluminación `RoomEnvironment`. Mientras carga o si permanece en `null`, se muestra la malla procedural con texturas PBR.

---

## Cómo agregar una nueva muestra

1. Crea una carpeta `<nombre-negocio>/` con su `index.html`, estilos, lógica y recursos en `./assets/`.
2. Registra la nueva entrada dentro de `DEMOS` en [`app.js`](./app.js).
3. Haz `git push` a `main` para publicarla automáticamente en GitHub Pages.
