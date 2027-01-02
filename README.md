# Demos Web — @Cr1sDEV

Catálogo público de sitios de muestra para comercios y empresas de la Región del Maule y Chile, desarrollados por **Cristóbal Soto Valenzuela** (`@Cr1sDEV`).

## Enlaces en vivo (GitHub Pages)

- **Portada:** https://cr1sdev.github.io/Demos-Web/
- **Viña San Serafín (Melozal, San Javier)** https://cr1sdev.github.io/Demos-Web/vina-san-serafin/
- **A&GM Muebles (San Javier)** https://cr1sdev.github.io/Demos-Web/agm-muebles/
- **Mar y Tierra (San Javier)** https://cr1sdev.github.io/Demos-Web/mar-y-tierra/
- **Domos MunaQ (San Javier)** https://cr1sdev.github.io/Demos-Web/domos-munaq/
- **El Guatón Lizana (San Javier):** https://cr1sdev.github.io/Demos-Web/el-guaton-lizana/
- **House Fitness (San Javier):** https://cr1sdev.github.io/Demos-Web/house-fitness/
- **Sociedad Millahue (San Javier):** https://cr1sdev.github.io/Demos-Web/millahue/
- **Anago Izakaya (San Javier):** https://cr1sdev.github.io/Demos-Web/anago-izakaya/
- **Áridos Maule (San Javier):** https://cr1sdev.github.io/Demos-Web/aridos-maule/
- **Viña Lacre Rojo (Melozal, San Javier):** https://cr1sdev.github.io/Demos-Web/vina-lacre-rojo/
- **Panadería Venecia (San Javier):** https://cr1sdev.github.io/Demos-Web/panaderia-venecia/
- **Farmacia Gaete (San Javier):** https://cr1sdev.github.io/Demos-Web/farmacia-gaete/
- **Fuego Rosa (San Javier):** https://cr1sdev.github.io/Demos-Web/fuego-rosa/
- **Panadería Barcelona (San Javier):** https://cr1sdev.github.io/Demos-Web/panaderia-barcelona/
- **Panadería Freire (Curicó):** https://cr1sdev.github.io/Demos-Web/panaderia-freire/
- **Detalles y Delicias (Curicó):** https://cr1sdev.github.io/Demos-Web/detalles-y-delicias/
- **Espacio Alma Curicó:** https://cr1sdev.github.io/Demos-Web/espacio-alma-curico/
- **Clínica Veterinaria Tolwaka (Curicó):** https://cr1sdev.github.io/Demos-Web/veterinaria-tolwaka/
- **Almendra (San Javier y Linares):** https://cr1sdev.github.io/Demos-Web/almendra-san-javier/
- **Portafolio principal:** https://cr1sdev.github.io/

---

## Estructura del repositorio

```text
Demos-Web/
├── index.html
├── styles.css
├── app.js
├── sala.js                    # Interacción y cámara de la galería
├── sala.css
├── pantallas.js               # Renderizado WebGL 2
├── .nojekyll
├── portada/                   # Ilustración, monograma y fuentes locales del catálogo
├── vina-san-serafin/        # Vinos de Melozal y selección de tres botellas en 3D
├── agm-muebles/             # Muebles a medida, diseñador 3D y solicitud de cotización
├── mar-y-tierra/            # Carta, favoritos y mesa 3D para consultar reservas
├── domos-munaq/             # Alojamientos, maqueta 3D y consulta de fechas
├── el-guaton-lizana/        # Cocina chilena, mesa 3D y consulta del menú
├── house-fitness/           # Actividades, barra 3D y recordatorios de visita
├── millahue/                # Visor 3D, cubicación y consulta por correo
├── anago-izakaya/           # Carta, favoritos, maqueta 3D y consulta de mesa
├── aridos-maule/            # Cálculo de volumen, vista 3D y consulta de materiales
├── vina-lacre-rojo/         # Botella 3D, fichas de vinos y planificador de visitas
├── panaderia-venecia/        # Demo pública con vitrina 3D y bolsa local
├── panaderia-venecia-src/    # HTML, CSS y JavaScript. Ejecutar npm ci y npm run build aquí
├── farmacia-gaete/            # Demo pública con maqueta 3D y lista de consulta
├── farmacia-gaete-src/        # React, Vite y Three.js. Ejecutar npm ci y npm run build aquí
├── fuego-rosa/                # Demo pública de maquillaje y uñas press on en 3D
├── fuego-rosa-src/            # React, Vite y Three.js. Ejecutar npm ci y npm run build aquí
├── panaderia-barcelona/       # Demo pública de Panadería Barcelona
├── panaderia-barcelona-src/   # React y Vite. Ejecutar npm ci y npm run build aquí
├── panaderia-freire/
│   ├── index.html
│   ├── styles.css
│   ├── scene3d.js              # Vitrina 3D con Three.js, PBR y GLTFLoader
│   ├── app.js                  # Carta del día y pedido directo por WhatsApp
│   ├── models/                 # Modelos .glb optimizados (Meshy)
│   │   ├── marraqueta.glb
│   │   ├── hallulla.glb
│   │   ├── empanada.glb
│   │   └── torta.glb
│   └── assets/
│       ├── *.webp              # Fotografías únicas por producto
│       └── textures/           # Mapas PBR seamless (albedo, normal, roughness)
├── detalles-y-delicias/
│   ├── index.html
│   ├── styles.css
│   ├── scene3d.js              # Vitrina 3D boutique con Three.js y GLTFLoader
│   ├── app.js                  # Catálogo filtrable (sin gluten/lactosa/azúcar) y WhatsApp
│   ├── models/                 # Modelos .glb optimizados (Meshy)
│   │   ├── torta-chocolate.glb
│   │   ├── cheesecake.glb
│   │   ├── brownies.glb
│   │   └── alfajores.glb
│   └── assets/                 # Renders 3D y portada de la muestra
├── espacio-alma-curico/
│   ├── index.html
│   ├── styles.css
│   ├── hero-gl.js              # Orbe líquido WebGL con Three.js y shader GLSL
│   ├── app.js                  # Fichas de protocolo, selector de zonas láser, GSAP y WhatsApp
│   └── assets/                 # Fotografía editorial optimizada (.webp) y portada del hub
├── veterinaria-tolwaka/
│   ├── index.html
│   ├── styles.css
│   ├── app.js                  # Estado abierto/cerrado en vivo, armador de WhatsApp, vacunas y calculadora
│   └── assets/
│       ├── hero-scene.webp     # Fotografía editorial del Hero
│       └── hub-cover.webp      # Portada para el catálogo de muestras
└── almendra-san-javier/
    ├── index.html
    ├── styles.css
    ├── scene3d.js              # Vitrina 3D Meshy (camión mixer, tren spray y olla a presión)
    ├── app.js                  # Catálogo con fotos reales, filtros Cursos, lista y horarios en vivo
    ├── models/                 # Modelos .glb PBR optimizados (Meshy)
    └── assets/                 # Fotos reales recortadas del catálogo (.webp) y portada
```

---

## Viña San Serafín

[Demo independiente](vina-san-serafin/) de la viña familiar de [Melozal](https://www.turismosanjavier.cl/ruta-del-vino-de-melozal/). La historia procede de una [entrevista al productor](https://maulehoy.cl/2025/12/10/la-red-de-turismo-rural-del-maule-efectuo-con-exito-su-primer-famtour-2025/). El teléfono y correo son los publicados en la [ficha de Sernatur](https://serviciosturisticos.sernatur.cl/59669-vina-san-serafin-y-vinos-venuste), cuyo registro figura como no vigente. Verificar antes del uso comercial.

La selección se basa en los registros de Catad’Or para [Semillón 2026](https://www.indap.gob.cl/sites/default/files/2026-12/catador%20ganadores.pdf#page=4), [Carménère 2022](https://catadorficha.informatic.cl/?e=Mjk%3D&evento=29%EF%BF%BD+CATAD%27OR+WORLD+WINE+AWARDS&idioma=1) y [País 2019](https://catadorficha.informatic.cl/?e=MjI%3D&evento=&idioma=1). Las ilustraciones generadas, las etiquetas y la caja son propuestas de diseño. Las cosechas premiadas no implican disponibilidad actual.

Elige una cepa por posición y gira la caja con el puntero o las flechas. Usa + y − para el zoom y 0 para volver a la vista inicial. La consulta abre un borrador de WhatsApp y no procesa pedidos. Sin WebGL se conserva la selección con una imagen de referencia. Usa Three.js de Viña Lacre Rojo y fuentes locales DM Sans y Newsreader de portada y Domos MunaQ.

## A&GM Muebles

[Demo independiente](agm-muebles/) para A&GM Diseño y Fabricación de Muebles SpA en San Javier. El rubro y el teléfono corresponden a la [ficha comercial](https://www.mundochileno.com/a-gm-diseno-y-fabricacion-de-muebles-spa-F120BC7031FD14C). Las imágenes generadas, la identidad gráfica, los modelos y los acabados son ilustrativos. El taller debe confirmar la factibilidad y el precio.

El diseñador permite variar tres dimensiones y cuatro acabados, girar con las flechas, cambiar el zoom con + y −, restablecer la vista con 0 y abrir puertas o cajones. El enlace guarda solo el modelo, medidas y acabado. Las notas se agregan al mensaje de WhatsApp que el visitante revisa antes de enviar. Si no hay WebGL, se conservan la imagen de referencia y la solicitud de cotización. Comparte la compilación de Three.js de Anago Izakaya y DM Sans de portada.

## Mar y Tierra

[Demo independiente](mar-y-tierra/) para el restaurante de Miraflores 1271, San Javier. Selección y precios de referencia de [iMenú](https://imenu.imaule.cl/menu/12/), horarios de [MundoChileno](https://www.mundochileno.com/restaurante-mar-y-tierra-san-javier-F120EC90012D440) y teléfono de [Restaurantess](https://restaurantess.cl/restaurante-mar-y-tierra-san-javier-san-javier/). La carta puede cambiar. Las imágenes generadas, la marca gráfica y la mesa son ilustrativas.

Marca platos con el corazón para verlos en la mesa. Las sillas indican el número de personas y la mesa se amplía para mostrar los platos elegidos. Gira con el dedo o las flechas y pulsa 0 para restablecer la vista. Sin WebGL se muestra una imagen de respaldo. El formulario abre una consulta en WhatsApp, sin confirmar reservas ni pedidos. Usa la compilación de Three.js de Anago Izakaya y las fuentes locales DM Sans y Newsreader de portada y Domos MunaQ.

## Domos MunaQ

[Propuesta independiente](domos-munaq/) para dos alojamientos de San Javier. Las imágenes generadas y la maqueta son ilustrativas. Las características se basan en los anuncios de [MunaQ 1](https://www.airbnb.cl/rooms/1296301032822837809) y [MunaQ 2](https://www.airbnb.cl/rooms/1362249125358757666). Las fechas y la cantidad de adultos se pasan al anuncio elegido. Airbnb gestiona precios, disponibilidad y reservas.

El visor permite girar con el dedo o las flechas, usar + y − para el zoom y 0 para volver a la vista inicial. Incluye vistas exterior e interior, iluminación de día y noche y una imagen de respaldo sin WebGL. Comparte la compilación local de Three.js de Anago Izakaya y fuentes de portada. La licencia de Newsreader se incluye en la carpeta de recursos.

## El Guatón Lizana

[Demo independiente](el-guaton-lizana/) de cocina criolla en San Javier. [San Javier Creativo](https://sanjaviercreativo.cl/restaurant-2/) documenta el origen del local en 1982, su reconocimiento en cocina patrimonial, cuatro platos, los horarios y el contacto por WhatsApp. [Restaurant Guru](https://es.restaurantguru.com/El-Guaton-Lizana-San-Javier-Maule-Region) publica la ubicación y el mismo teléfono. El logotipo, las imágenes generadas, los acompañamientos y la mesa son ilustrativos. Confirmar ingredientes, precios y disponibilidad con el restaurante.

La mesa admite hasta seis platos. La selección se sincroniza con la carta y prepara una consulta editable desde WhatsApp. No se envían mensajes automáticamente ni se procesan reservas o pedidos. La escena se gira con el puntero o las flechas, se acerca y aleja con + y − y se restablece con 0. Sin WebGL 2 se mantiene la selección con una imagen de ejemplo. Reutiliza Three.js de anago-izakaya/assets y DM Sans de portada. Calistoga se incluye con su licencia.

## House Fitness

[Propuesta independiente](house-fitness/) para el gimnasio de San Javier. La [ficha empresarial](https://www.portalchile.org/empresa/house-fitness-spa-77810418) y [AgendaPro](https://agendapro.com/mp/cl/pl/house-fitness-san-javier-san-javier/39068) coinciden en Chorrillos 1331. [El Liceo Bicentenario San José](https://www.lbsanjose.cl/jornada-deportiva-y-recreativa-en-gimnasio-house-fitness-san-javier/) documentó una jornada con circuitos funcionales y baile. Los entrenamientos, las imágenes generadas, la marca propuesta y el equipamiento son ilustrativos. Verificar oferta y horarios antes de un lanzamiento comercial.

El planificador usa los horarios de referencia publicados en AgendaPro y genera un recordatorio personal .ics de 30 minutos en la hora de Chile continental. No reserva cupos ni envía información al gimnasio. La barra 3D se gira con el puntero o las flechas y vuelve a la vista inicial con 0. El simulador admite seis pares de discos y usa una vista plana sin WebGL. Reutiliza el módulo Three.js de anago-izakaya/assets, la fuente Anton de aridos-maule/assets y DM Sans de portada, con sus licencias en esas carpetas.

## Sociedad Millahue

[Propuesta independiente](millahue/) para el aserradero de Millahue Sur en San Javier. El [directorio de INFOR de 2025, página impresa 107](https://bibliotecadigital.infor.cl/server/api/core/bitstreams/9ee136a6-4e2a-44d9-97a6-1a0f793a19ee/content#page=121) registra el pino radiata, el proceso y el contacto. [Portal Chile](https://www.portalchile.org/empresa/sociedad-millahue-spa-76783458) recoge el giro mayorista. Las imágenes se generaron para la propuesta. Las medidas de ejemplo y los límites del simulador no representan un catálogo ni confirman disponibilidad. Verificar los datos y productos con la empresa antes del uso comercial.

El modelo usa una proyección ortográfica de piezas tridimensionales en Canvas, con texturas de madera generadas localmente. Se gira con el puntero o las flechas, se ajusta con + y − y se restablece con 0. El visor muestra hasta 96 piezas. La cubicación incluye todas las piezas solicitadas y excluye los huecos entre ellas. Se pueden editar y quitar lotes antes de copiar el texto o abrir el cliente de correo. La demo no envía solicitudes.

## Anago Izakaya

[Demo independiente](anago-izakaya/) de cocina japonesa en San Javier. [San Javier Creativo](https://sanjaviercreativo.cl/restaurant/) menciona los platos y enlaza a [Instagram](https://www.instagram.com/anagoizakaya/). La [ficha local](https://es.restaurantguru.com/Anago-Izakaya-San-Javier-Maule-Region) publica el teléfono y la dirección. Confirmar carta, días de atención y uso de WhatsApp con el restaurante antes de un lanzamiento comercial. La demo permite guardar favoritos en el navegador y preparar una consulta sin enviar mensajes ni registrar reservas. Las imágenes generadas y la maqueta son ilustrativas.

La escena se carga al acercarse al visor. Arrastra o usa las flechas para girar, + y − para el zoom y 0 para restablecer la vista. Si WebGL 2 está desactivado se muestra una captura. El módulo local de Three.js y las tipografías Archivo Black y Permanent Marker incluyen sus licencias en la carpeta de recursos.

## Áridos Maule

[Demo independiente](aridos-maule/) para Extracciones Áridos Maule SpA, San Javier. [PortalChile](https://www.portalchile.org/empresa/extracciones-aridos-maule-spa-77230375) registra el giro y [Ferreterías Cerca de Mí](https://ferreteriascercademi.cl/san-javier/extracciones-aridos-maule-spa-san-javier/) publica el teléfono, la ubicación y el horario. Verificar estos datos, el canal WhatsApp y el catálogo antes de cualquier uso comercial. Las imágenes son generadas y los materiales son ejemplos. La demo no procesa pedidos ni envía mensajes automáticamente.

La calculadora multiplica el largo y el ancho en metros por el espesor convertido de centímetros a metros. El margen opcional suma un 10 %. La vista esquemática usa Three.js 0.188.0 local y ajusta las proporciones para facilitar la lectura. Gira con el puntero o las flechas y ajusta el zoom con + y −. Pulsa 0 para volver a la vista inicial. El cálculo y la consulta funcionan también sin WebGL. Para probarlo, sirve la raíz del repositorio por HTTP.

## Viña Lacre Rojo

[Demo independiente](vina-lacre-rojo/) de la viña de Melozal, San Javier. La selección de vinos y sus maridajes se basan en la [tienda de la viña](https://lacrerojo.cl/tienda/). El formulario prepara una consulta editable desde WhatsApp mediante el contacto que publica la [página de tours](https://lacrerojo.cl/servicios/). La demo no registra reservas ni procesa compras. La historia y la ubicación se basan en [Nuestra Tierra](https://www.fucoa.cl/diario-nt/flippingbook/N132/6/) e [INDAP](https://www.indap.gob.cl/noticias/vina-familiar-lacre-rojo-de-melozal-ya-tiene-listos-el-pipeno-y-la-chicha-dulce-para-este).

Las imágenes de portada se generaron para la propuesta. El sello, las etiquetas y las botellas son interpretaciones ilustrativas. El visor carga Three.js 0.188.0 localmente cuando se acerca a la pantalla. Arrastra o usa las flechas para girar e inclinar, + y − para el zoom y 0 para restablecer. Sin WebGL se mantienen la imagen de referencia y las fichas. Para probar el sitio, sirve la raíz del repositorio por HTTP. No requiere compilación.

## Panadería Venecia

La [demo de Venecia](panaderia-venecia/) muestra una selección ilustrativa para la once. La bolsa se guarda localmente y permite copiar cantidades y totales. No se envían pedidos. La [dirección de referencia](https://chilopina.com/panaderia/san-javier/panaderia-venecia/) se enlaza en Google Maps. Se omiten horarios porque [otra ficha indica un posible cierre temporal](https://es.restaurantguru.com/PANADERIA-VENECIA-San-Javier-Maule-Region).

La portada y el amasado son imágenes generadas para la demo. Las fotos de producto y los modelos se comparten con Panadería Freire. A partir de la [vitrina de Barcelona](https://cr1sdev.github.io/Demos-Web/panaderia-barcelona/) se reutilizó el visor y el cambio de Agregar a un selector de cantidad. En la portada, Three.js dibuja una hogaza con geometría propia y una textura de corteza generada para la demo. La hogaza y los seis productos de la vitrina forman un ciclo de 42 segundos. Cada pieza se muestra durante seis segundos. Después del pan amasado vuelve la hogaza y le sigue la marraqueta. La portada prepara el siguiente modelo en segundo plano y usa el mismo lienzo para todas las piezas. Las flechas recorren las siete piezas. «Explorar en 3D» abre la ficha del producto visible o la primera ficha de la vitrina cuando aparece la hogaza. Cada producto da una vuelta cada 40 segundos. Al tocarlo o mover el ratón sobre él, se detienen el giro y el cambio automático. Se reanuda desde el ángulo elegido tras 2,5 segundos de inactividad. Puedes pausar el giro con el botón de la portada. Si el dispositivo tiene activada la reducción de movimiento, empieza en pausa. Arrastra con el ratón o desliza un dedo horizontalmente para girar el producto. Con el modelo enfocado, usa las flechas para girar e inclinar, o pulsa 0 para recuperar la vista inicial. Mientras carga o si falta WebGL se conserva la fotografía. El visor de productos se carga al abrir una ficha. Cada pieza gira al mismo ritmo que la hogaza y se detiene al tocarla, mover el ratón o ajustar el zoom. Tras 2,5 segundos sin interacción reanuda el giro desde la vista elegida. El botón Pausar mantiene el giro detenido aunque se cambie de producto dentro de la ficha. Con el lienzo enfocado, las flechas giran la pieza, + y − ajustan el zoom y 0 restaura la vista.

Desde `panaderia-venecia-src/`, ejecuta `npm ci` y `npm run dev` para desarrollar. `npm run build` genera la carpeta pública autónoma. La compilación requiere las carpetas hermanas `panaderia-barcelona-src/src/` y `panaderia-freire/` del repositorio.

## Vitrina 3D de Panadería Barcelona

[El logo en SVG](panaderia-barcelona-src/public/logo-barcelona.svg) es una recreación independiente del [letrero de calle Tacna en mayo de 2024](https://www.google.com/maps/@?api=1&map_action=pano&pano=izpsvwCfiPaYFVEgcbcLJg&heading=106.62&pitch=11.72&fov=75). El archivo conserva las letras claras en relieve de la fachada. La portada presenta el SVG en relieve en dos líneas, con una entrada suave de 900 ms que se omite con movimiento reducido. La cabecera y el pie reutilizan los mismos trazos en tonos tostados para mejorar el contraste sobre el fondo crema. En la cabecera y en pantallas pequeñas el nombre se distribuye en dos líneas.

La portada muestra seis productos en 3D. Mientras uno gira, se prepara el siguiente. Cada seis segundos, el producto sale girando y el siguiente entra por el lado opuesto. El cruce dura 1,25 segundos y las flechas permiten invertir el recorrido. La presentación se suspende si la portada sale de la pantalla, si la pestaña queda oculta o si hay una ficha abierta. Con movimiento reducido se inicia en pausa.

Usa las miniaturas o las flechas para cambiar de producto. Arrastra para girar y usa dos dedos o los botones de zoom para acercar. La cámara ajusta el encuadre a cada pieza. Tras soltarla o cambiar el zoom, la presentación espera 1,4 segundos y recupera suavemente el encuadre, el giro y el cambio de producto. Si pulsas Pausa, solo se reanuda al pulsar Reproducir. Con el lienzo enfocado, usa la rueda o las teclas + y − para ajustar el zoom, las flechas para girar y 0 para restablecer la vista. **Ampliar 3D** abre la ficha con la bolsa.

El proyecto React de `panaderia-barcelona-src/` carga Three.js de forma asíncrona al montar la portada. `src/studio.js` importa cuatro GLB de `panaderia-freire/models/` y `src/pastry.js` construye el pan amasado y el kuchen con texturas de `panaderia-freire/assets/textures/`. Son representaciones ilustrativas. Al compilar, Vite copia los modelos y las texturas al directorio público de Barcelona. Si WebGL no está disponible, la ficha conserva la fotografía y la bolsa.

## Modelos `.glb` de Meshy e integración

La vitrina 3D de Panadería Freire (`panaderia-freire/scene3d.js`) carga de forma asíncrona los 4 modelos `.glb` desde `panaderia-freire/models/` (`marraqueta.glb`, `hallulla.glb`, `empanada.glb`, `torta.glb`) con respaldo procedural automático:

1. Para actualizar cualquiera de las piezas, reemplaza el archivo optimizado correspondiente dentro de `panaderia-freire/models/`.
2. En `panaderia-freire/scene3d.js`, ajusta su ruta, rotación (`rotY`) o dimensiones máximas dentro de `EXTERNAL_GLB_MODELS`:
   ```js
   const EXTERNAL_GLB_MODELS = {
     marraqueta: { url: './models/marraqueta.glb', rotY: 0, maxHoriz: 2.48, maxVert: 1.42 },
     hallulla: { url: './models/hallulla.glb', rotY: 0, maxHoriz: 2.44, maxVert: 1.38 },
     empanada: { url: './models/empanada.glb', rotY: 0, maxHoriz: 2.52, maxVert: 1.36 },
     torta: { url: './models/torta.glb', rotY: 0, maxHoriz: 2.38, maxVert: 1.48 },
   };
   ```
3. Cada `.glb` se centra, escala, rota (`rotY`) y apoya automáticamente sobre la superficie de estudio con sombras suaves e iluminación `RoomEnvironment`. Mientras carga o si ocurre algún error de red, se muestra la malla procedural con texturas PBR.

---

## Aviso de propuesta independiente

Las diecinueve demos son propuestas de Cristóbal Soto y no tienen relación con los negocios que muestran. Cada una lo indica en una franja al inicio de la página y usa `noindex,nofollow` para pedir a los buscadores que no la muestren. La portada muestra el mismo aviso arriba y junto a las tarjetas. Usa solo `noindex` para que los buscadores puedan seguir sus enlaces y leer la instrucción de cada demo. No bloquees estas páginas en un `robots.txt`: el buscador necesita abrirlas para leer esa instrucción.

## Portada del catálogo

La [portada](https://cr1sdev.github.io/Demos-Web/) usa HTML, CSS y JavaScript sin compilación. Al entrar, una galería de pantallas curvas en WebGL 2 presenta las demos de `DEMOS`. Cada seis segundos se presenta la siguiente demo y la última da paso a la primera. La cámara se aleja al girar y vuelve a acercarse mientras aparecen el título y el botón. Entre giros se preparan las imágenes vecinas en la GPU, una por turno libre. Se conservan hasta cinco texturas. Al soltar el gesto o cambiar de dirección, la animación parte de la posición y velocidad actuales. El acercamiento reutiliza el búfer de dibujo y atenúa la luz de fondo. Las flechas y miniaturas usan una transición más corta. Tocar, arrastrar o usar la rueda reinicia la cuenta. Mover el puntero sobre la galería permite que siga avanzando. El botón entre las flechas pausa o reanuda el avance. La reproducción comienza automáticamente en PC y móvil, incluso con movimiento reducido. Se suspende al ocultar la pestaña o salir de la galería. Se puede arrastrar, deslizar el dedo, usar la rueda o las flechas y elegir una miniatura. «Abrir demo» despliega el panel curvo en un plano que ocupa la ventana. El encuadre final coincide con el de la portada de respaldo y se dibuja antes de navegar. El sitio solicita la precarga del documento en paralelo. Al volver con Atrás, la cámara recorre el mismo camino en sentido inverso y deja la demo seleccionada en el centro. El avance automático vuelve a contar seis segundos al terminar el recorrido y respeta la pausa manual. Escape permite omitir la animación de vuelta o cancelar el acercamiento. En navegadores con transiciones entre documentos, `entrada.css` funde el último fotograma con la demo. WebKit utiliza la imagen de respaldo para evitar fallos al capturar el lienzo. Las tarjetas del catálogo y los accesos de la ilustración se amplían desde su posición y vuelven a ella al regresar. Los diecinueve documentos públicos y sus fuentes de compilación incluyen la regla `@view-transition` en la cabecera. «Ver catálogo» y el enlace directo [#demos](https://cr1sdev.github.io/Demos-Web/#demos) permiten saltarse el recorrido. Con movimiento reducido la portada aparece mediante un fundido y la cámara no sigue al puntero. Los controles, los gestos y «Abrir demo» mantienen las transiciones. Sin WebGL se animan la portada, los cambios de demo y el viaje de cámara sobre la imagen del proyecto. Si el navegador no realiza la transición nativa, `entrada.js` usa la última imagen WebP o PNG guardada por la galería, el catálogo o el monitor de servicios. La pestaña conserva la URL de la imagen y la de origen durante el cambio de página. Las imágenes provienen de las propias demos. Los saltos de línea y colores de cada pantalla se ajustan en `sala.js`.

La ilustración generada para el sitio tiene tres accesos directos a Panadería Venecia, Farmacia Gaete y Fuego Rosa. Las fuentes locales DM Sans y Newsreader conservan sus licencias en `portada/`. La selección del rubro y la presentación se pueden compartir con un enlace, por ejemplo [servicios en lista](https://cr1sdev.github.io/Demos-Web/?rubro=Servicios&vista=lista#demos).

El enlace flotante de `entrada.js` indica «Volver a la galería» al abrir una demo desde esta portada. Si se llega desde el monitor o mediante un enlace directo, indica «Volver al computador 3D». Si no hay una entrada de la web de servicios en el historial, abre el monitor con la vista indicada por `data-monitor`, que corresponde al identificador de `screens` en `my-services/main.js`.

## Cómo agregar una nueva muestra

1. Crea una carpeta `<nombre-negocio>/` con su `index.html`, estilos, lógica y recursos en `./assets/`.
2. Registra la entrada en `DEMOS` en [`app.js`](./app.js) y añade su enlace en el bloque `noscript` de [`index.html`](./index.html).
3. Incluye `<meta name="robots" content="noindex,nofollow">` en la cabecera y el párrafo `#aviso-demo` como primer elemento del `<body>`, con el nombre del negocio. Copia ambos de otra demo. El estilo está en `entrada.css`. Si la cabecera usa `position: fixed`, añade la clase `sobre-cabecera` al aviso. En los proyectos con carpeta `-src`, cambia también su `index.html`.
4. Haz `git push` a `main` para publicarla automáticamente en GitHub Pages.
