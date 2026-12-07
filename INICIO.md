# Página de inicio

Esta guía documenta la página principal de Cineplanet y las partes del proyecto que no están cubiertas por `COMPRA.md` ni `DULCERIA.md`: cabecera, selección de cine, carrusel, cartelera, próximos estrenos, promoción, Club Cineplanet, pie de página y datos visuales compartidos.

## Estructura general

### `src/pages/Inicio.js`

`Inicio` compone la página en su orden visible: `Cabecera`, contenido principal y `Footer`. Dentro de `<main>` organiza el carrusel, la cartelera, próximos estrenos, promoción y beneficios del Club Cineplanet.

También actúa como puente para algunas propiedades que controla `App`:

- `ciudad` y `cine` permiten mostrar la ubicación actual.
- `alCambiarCiudad` y `alCambiarCine` modifican la ubicación global.
- `alComprar` entrega a `App` la película elegida y abre el flujo descrito en `COMPRA.md`.

Los componentes visuales de Inicio se encuentran en `src/components/inicio/`; cada área tiene su JSX y CSS en su propia carpeta.

## Estado de la aplicación y ubicación

### `src/App.js`

Aunque `App` conecta todas las secciones principales, aquí se describe únicamente su papel relacionado con Inicio. Conserva ciudad y cine con estado de React, y entrega setters a `Inicio`. También mantiene `peliculaSeleccionada`: cuando el carrusel o la cartelera llaman `alComprar(pelicula)`, `App` guarda esa película y muestra la pantalla de compra.

El valor inicial de ciudad es Lima. El valor inicial de cine debe coincidir con las opciones de Lima de `src/data/cines.js`; el selector de la cabecera permite elegir una opción válida.

### `src/data/cines.js`

Exporta `cines`, un objeto cuyas claves son ciudades y cuyos valores son listas de locales. El selector de ciudad recorre las claves; el selector de cine usa la lista asociada a la ciudad seleccionada. Este objeto es la fuente de opciones que usa tanto la cabecera como el paso de selección de función de la compra.

## Cabecera

### `src/components/inicio/Cabecera/Cabecera.js`

La cabecera presenta el logotipo, selectores de ciudad y cine, campo de búsqueda y accesos a Promociones, Club Cineplanet e inicio de sesión.

`cambiarCiudad(evento)` toma la ciudad seleccionada, avisa al componente padre mediante `alCambiarCiudad` y elige el primer cine disponible para esa ciudad con `alCambiarCine`. Cambiar el cine directamente llama solamente al callback de cine.

Los enlaces «Promociones» y «Club Cineplanet» navegan a las secciones locales mediante los identificadores `#promociones` y `#club`. El campo de búsqueda y el botón de sesión son actualmente elementos visuales: no tienen lógica de filtrado ni autenticación conectada.

El diseño de la cabecera está en `Cabecera.css`.

## Carrusel de películas destacadas

### `src/components/inicio/Carrusel/Carrusel.js`

El carrusel lee `peliculasCarrusel` desde `src/data/inicio.js`. Conserva el índice visible en el estado `actual`; los botones laterales seleccionan película anterior o siguiente, y los indicadores inferiores permiten elegir una película directamente.

Un efecto `useEffect` configura un intervalo que avanza el índice cada cinco segundos y limpia el intervalo cuando el componente se actualiza o desmonta. La película seleccionada provee el fondo, el título, subtítulo, frase, descripción y enlace al tráiler.

El botón «Comprar entradas» llama `onComprar(pelicula)`, por lo que envía el objeto entero y conserva los datos de la película en el resto de la aplicación. «Ver tráiler» es un enlace externo que abre YouTube en otra pestaña. El aspecto, las animaciones y los controles del carrusel se definen en `Carrusel.css`.

## Cartelera

### `src/components/inicio/Cartelera/Cartelera.js`

La cartelera usa `peliculasCartelera`, también exportado desde `src/data/inicio.js`, para representar cada película con `TarjetaPelicula`. La lista visible y la lista del modal se crean con la misma función `renderPeliculas()`, de modo que título, afiche, tráiler, horarios y acción de compra coincidan.

«Ver toda la cartelera» abre un cuadro de diálogo. El modal se cierra con su botón, al hacer clic en el fondo o con Escape. Mientras está abierto, bloquea el desplazamiento del documento y mueve el foco al botón para cerrar; al cerrarse, restaura el foco anterior.

La compra desde una tarjeta llama a `comprar(pelicula)`: primero cierra el modal y luego pasa el objeto al callback `onComprar`. La sección visual tiene el identificador `cartelera`.

### `src/components/inicio/TarjetaPelicula/TarjetaPelicula.js`

Representa la unidad de la cartelera. Muestra póster enlazado al tráiler, nombre, género, formatos, horarios y botón «Ver funciones». Las funciones vienen en pares de hora y formato. La tarjeta puede derivar sus formatos y horarios a partir de `funciones`, lo que ayuda a mostrar los mismos datos que se utilizan en el proceso de compra.

### Estilos

`TarjetaPelicula.css` define apariencia de las tarjetas, pósteres, etiquetas de formato, horas y botones. `Cartelera.css` define la cuadrícula principal y el diseño del modal.

## Próximos estrenos

### `src/components/inicio/ProximosEstrenos/ProximosEstrenos.js`

La sección usa la lista `proximosEstrenos` de `src/data/inicio.js` y representa sus elementos mediante `TarjetaEstreno`. «Ver próximos estrenos» abre un modal que presenta nuevamente la lista. El comportamiento de cerrar, Escape, bloqueo temporal de scroll y restauración del foco sigue el mismo patrón que el modal de cartelera.

### `src/components/inicio/TarjetaEstreno/TarjetaEstreno.js`

Muestra el nombre, imagen promocional y fecha o etiqueta de lanzamiento. El contenido de la tarjeta enlaza al tráiler externo.

Los datos de esta sección están pensados como anuncios promocionales. Las fechas aparecen como «Próximamente» porque una fecha de estreno local puede variar y no se configura aquí como cartelera confirmada.

### Estilos

`ProximosEstrenos.css` controla cuadrícula, encabezado y modal; `TarjetaEstreno.css`, cada tarjeta de estreno.

## Promoción principal

### `src/components/inicio/Promocion/Promocion.js`

La sección lee `promocionPrincipal` desde `src/data/inicio.js` y presenta el título, descripción, precio e imagen del combo. El identificador `promociones` hace funcionar el enlace correspondiente de la cabecera.

`Promocion.css` controla su presentación. La información no se carga desde un servicio comercial: se edita en el objeto local `promocionPrincipal`.

## Club Cineplanet

### `src/components/inicio/ClubCineplanet/ClubCineplanet.js`

Presenta el mensaje del programa, beneficios de puntos y descuentos y el botón «Únete al Club». El identificador `club` permite llegar a la sección desde la navegación.

Los íconos provienen de `public/img/icons/beneficio-puntos.svg` y `public/img/icons/beneficio-descuentos.svg`. El botón actualmente es informativo; no abre un formulario ni crea una afiliación. El estilo se encuentra en `ClubCineplanet.css`.

## Pie de página

### `src/components/inicio/Footer/Footer.js`

Muestra el logotipo y enlaces de ayuda, información, Club Cineplanet y redes sociales. Algunos enlaces apuntan a identificadores internos, pero no hay secciones de ayuda, nosotros o redes con esos identificadores implementadas actualmente. Su presentación está en `Footer.css`.

## Catálogo compartido de películas

### `src/data/peliculas.js`

Contiene los objetos base de películas que se usan en el carrusel y la cartelera. Cada registro puede incluir título, texto destacado, géneros, afiche local, imagen de fondo, tráiler, descripción y funciones.

### `src/data/inicio.js`

Transforma esos registros en dos vistas sin duplicar la información de cada filme:

- `peliculasCarrusel` agrega `imagen: pelicula.fondo`.
- `peliculasCartelera` agrega `imagen: pelicula.afiche` y prepara formatos y horarios visibles desde las funciones.

El mismo módulo define `proximosEstrenos` y `promocionPrincipal`. Para actualizar películas o funciones, los datos de cartelera se editan en `peliculas.js`; para cambiar la lista promocional de estrenos o el combo, se editan los objetos correspondientes de `inicio.js`.

Las imágenes locales se sirven desde `public/img/`. Por ejemplo, las imágenes del carrusel están en `public/img/carrusel/`, los pósteres en `public/img/` y los íconos en `public/img/icons/`. Las rutas que empiezan con `/img/` apuntan a esa carpeta pública.

## Inicio de React y estilos generales

### `src/index.js`

Crea el punto de montaje de React en el elemento `root` de `public/index.html`, importa los estilos globales `src/index.css` y representa `App` bajo `React.StrictMode`.

### `src/index.css`, `src/App.css` y `public/index.html`

`index.css` define reglas globales como fuente, colores, márgenes base y estilos compartidos de botones y enlaces. `App.css` contiene el marco general de la aplicación. `public/index.html` declara idioma, título, descripción y favicon antes de cargar React.

## Árbol de carpetas de Inicio

```text
src/
├── data/
│   ├── cines.js
│   ├── inicio.js
│   └── peliculas.js
├── pages/
│   └── Inicio.js
└── components/inicio/
    ├── Cabecera/
    ├── Carrusel/
    ├── Cartelera/
    ├── ClubCineplanet/
    ├── Footer/
    ├── Promocion/
    ├── ProximosEstrenos/
    ├── TarjetaEstreno/
    └── TarjetaPelicula/
```

La compra de entradas y la dulcería tienen guías independientes: consulta `COMPRA.md` y `DULCERIA.md` para su lógica interna.

## Funciones que todavía son visuales

La búsqueda, el inicio de sesión, la afiliación al club y algunos enlaces del pie no están conectados a operaciones reales. La selección de ciudad y cine sí actualiza el estado de la aplicación. Las películas, horarios, anuncios e imágenes provienen de archivos locales y no se sincronizan automáticamente con un sistema de cartelera de Cineplanet.
