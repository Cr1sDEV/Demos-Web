# Farmacia Gaete

[Demo en San Javier de Loncomilla](https://cr1sdev.github.io/Demos-Web/farmacia-gaete/) con una maqueta que se gira con el dedo, el mouse o las flechas. El visor Three.js se carga al solicitarlo o al enfocar su botón. Si WebGL 2 no está disponible se muestra una ilustración estática.

## Ejecución

Usa Node.js 24 y npm en esta carpeta.

```sh
npm ci
npm run dev
```

- `npm run build` regenera la carpeta pública `../farmacia-gaete/`. Publica juntos el código y esa carpeta.
- `npm run portable` incorpora los recursos en `portable/index.html` para presentar la demo sin servidor. Los enlaces externos necesitan conexión.
- `src/data.js` contiene las vías de contacto, las categorías y los horarios de referencia. `src/Shop.jsx` construye la fachada en tres dimensiones.

## Datos de la demostración

El número y la dirección proporcionados para la demo coinciden con [Cybo](https://es.cybo.com/CL-biz/farmacia-gaete-san-javier) y [TodosNegocios](https://cl.todosnegocios.com/farmacia-gaete-san-javier-73-232-1902). Ambos publican 09:15 a 20:00 de lunes a viernes y 09:30 a 14:30 los sábados. [Plan Isapre](https://www.planisapre.com/centros-de-salud/farmacias/maule/san-javier/) señala otra apertura para el lunes. El sitio muestra la referencia de los dos directorios, marca el día según la hora de Santiago y recomienda confirmar por teléfono. No afirma que la farmacia esté abierta ni de turno.

El enlace para buscar una farmacia de turno procede de [ChileAtiende](https://www.chileatiende.gob.cl/fichas/15574-busca-tu-farmacia). La consulta de la Farmacia Comunitaria se enlaza por separado desde [Salud San Javier](https://saludsanjavier.cl/web/). No se atribuyen sus datos a Farmacia Gaete.

La identidad visual, las ilustraciones de campaña, la maqueta y los 16 artículos son propuestas para la demo. La lista permanece en memoria mientras la página está abierta. El archivo de texto se genera en el dispositivo. No se recopilan recetas ni se procesan ventas o reservas. Antes de usar el sitio como canal oficial se deben validar la identidad visual, la fachada, el horario y el surtido con la farmacia.
