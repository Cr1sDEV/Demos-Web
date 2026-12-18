# Demos Web Interactivas — @Cr1sDEV

Catálogo público de demostraciones web interactivas 3D y flujos de pedidos o reservas desarrollados por **Cristóbal Soto Valenzuela** (`@Cr1sDEV`) para comercios locales y empresas de la Región del Maule y Chile.

## Enlaces en vivo (GitHub Pages)

- **Portada de Demos:** https://cr1sdev.github.io/Demos-Web/
- **Portafolio Principal:** https://cr1sdev.github.io/

---

## Demos publicadas

### 1. Panadería Freire (Av. Freire 647, Curicó)
- **Demo en vivo:** https://cr1sdev.github.io/Demos-Web/panaderia-freire/
- **Carpeta:** [`panaderia-freire/`](./panaderia-freire/)
- **Incluye:**
  - Escena **WebGL 3D interactiva en Three.js** con 4 modelos rotables 360° con arrastre mouse/touch (`Empanada de Pino`, `Marraqueta`, `Hallulla` y `Torta Mil Hojas`) y partículas suaves en suspensión.
  - Sección dedicada al reconocimiento oficial **1.er Lugar Mejor Empanada de Curicó 2025** (INACAP Sede Curicó, Ruta del Vino y Círculo de Cronistas Gastronómicos).
  - Indicador de horario en tiempo real (`America/Santiago`), catálogo filtrable, tarjetas con perspectiva física 3D y cajón **"Encargo Sin Fila"** conectado directo al WhatsApp del local (`+56 9 8409 9278`).

---

## Estructura del repositorio

```text
Demos-Web/
├── index.html                 # Portada índice extensible del catálogo
├── styles.css                 # Estilos del hub de demos
├── app.js                     # Lista DEMOS y filtros por rubro
├── .nojekyll                  # Desactiva Jekyll para publicación estática directa
└── panaderia-freire/          # Demo 1: Panadería Freire (Curicó)
    ├── index.html
    ├── styles.css
    ├── scene3d.js             # Escena WebGL Three.js + texturas y modelos 3D procedurales
    ├── app.js                 # Catálogo, reloj Curicó y carrito hacia WhatsApp
    └── assets/                # Fotografías optimizadas (.webp)
```

## Cómo agregar una nueva demo

1. Crea una carpeta `<nombre-negocio>/` con su `index.html`, estilos, lógica y recursos locales (`./assets/...`).
2. Agrega una entrada al arreglo `DEMOS` en [`app.js`](./app.js) indicando `id`, `title`, `city`, `category`, `path`, `image`, `summary` y `tags`.
3. Haz `git push` a `main`: GitHub Pages publicará automáticamente `<usuario>.github.io/Demos-Web/<nombre-negocio>/`.
