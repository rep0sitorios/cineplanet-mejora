# Flujo de compra de entradas

Esta guía documenta exclusivamente el proceso de compra de entradas de Cineplanet, desde que se elige una película hasta que se presenta la confirmación y se pasa a dulcería.

## Recorrido de la compra

1. La persona elige una película en la cartelera o en el carrusel.
2. La aplicación abre la pantalla de compra con los datos de esa película.
3. Se eligen ciudad, cine, fecha y una función disponible para esa película.
4. Se indica la cantidad y el tipo de entradas.
5. Se seleccionan asientos disponibles.
6. Se completan los campos del pago simulado.
7. Se muestra un resumen de la compra y se permite pasar a dulcería.

El estado de la compra se mantiene en `PaginaCompra`. Sus componentes hijos reciben los datos y notifican los cambios mediante funciones callback. Así, la selección de una función, el total y los asientos se comparten entre las pantallas y el resumen.

## Cómo entra el flujo de compra

### `src/App.js`

`App` mantiene el estado general de la aplicación: `peliculaSeleccionada`, ciudad, cine y si está abierta la dulcería. Cuando la persona elige comprar desde Inicio, `alComprar={setPeliculaSeleccionada}` guarda el objeto de película. La condición `peliculaSeleccionada ? <Compra ... />` reemplaza Inicio por el flujo de compra y le pasa la película y las ubicaciones iniciales.

Al volver desde la primera pantalla se ejecuta `volverAlInicio`, que limpia la película seleccionada. Cuando se termina la compra, la aplicación muestra Dulcería; al finalizar esa sección, regresa al inicio.

### `src/pages/Compra.js`

`Compra` es una capa de paso: recibe la película, la ciudad, el cine y las acciones de navegación desde `App`, y se los pasa a `PaginaCompra`. La lógica de compra se concentra en el componente de página, no se duplica aquí.

## La pantalla que coordina los pasos

### `src/components/compra/PaginaCompra/PaginaCompra.js`

`PaginaCompra` es el componente principal. Guarda las elecciones del usuario con React `useState`:

- `paso`: número de pantalla activa, del 1 al 5.
- `ciudad`, `cine` y `fecha`: ubicación y día de la función.
- `funcion`: horario y formato seleccionados, o `null` si falta elegirlos.
- `entradas`: cantidades por categoría, en el objeto `{ general, ninos, mayores }`.
- `asientos`: identificadores de asientos seleccionados, por ejemplo `A1`.
- `codigo`: código generado para la confirmación.

El paso determina qué pantalla se muestra. En el paso 1 aparece `SeleccionFuncion`; en el 2, `SeleccionEntradas`; en el 3, `SeleccionAsientos`; en el 4, `Pago`; y en el 5, `Confirmacion`. `IndicadorPasos` muestra el avance y `ResumenCompra` presenta los datos acumulados y el botón para continuar.

Los totales se calculan a partir de `tiposEntrada`, que contiene el precio de cada categoría:

```js
const totalEntradas = tiposEntrada.reduce(
  (suma, tipo) => suma + entradas[tipo.id],
  0,
);
const total = tiposEntrada.reduce(
  (suma, tipo) => suma + entradas[tipo.id] * tipo.precio,
  0,
);
```

`puedeContinuar` evita avanzar sin cumplir los requisitos del paso: una función elegida en el paso 1, al menos una entrada en el paso 2 y un asiento por cada entrada en el paso 3.

`cambiarEntrada(id, cambio)` suma o resta una entrada. Impide cantidades negativas y aplica el límite definido en `maximoEntradas`. `alternarAsiento(id)` añade o quita un asiento, y no permite escoger más asientos que entradas.

Los efectos `useEffect` ayudan a conservar selecciones coherentes: cambiar de cine o de fecha borra la función elegida; cambiar la cantidad de entradas borra los asientos seleccionados; avanzar de paso desplaza la pantalla hacia arriba.

## Datos de película, formatos y funciones

### `src/data/peliculas.js`

Este archivo es la fuente de datos de cada película. Cada registro incluye su identificador, nombre, género, duración, imagen, tráiler y lista `funciones`. Una función relaciona la hora con el formato:

```js
funciones: [
  { hora: "14:00", formato: "2D Doblada" },
  { hora: "16:30", formato: "2D Subtitulada" },
  { hora: "19:00", formato: "3D Doblada" },
]
```

El objeto de película seleccionado viaja desde Inicio a `PaginaCompra`. Esa misma propiedad `funciones` alimenta la cartelera y la selección de horarios, para que la compra corresponda a la película escogida.

### `src/components/compra/SeleccionFuncion/SeleccionFuncion.js`

Esta pantalla permite seleccionar ciudad, cine, fecha y función. La lista de ciudades y cines viene de `src/data/cines.js`; las próximas fechas se calculan con `generarFechas()` en `src/data/compra.js`.

Los formatos disponibles para presentar grupos de horarios se obtienen de la propia película:

```js
[...new Set(pelicula.funciones.map((funcion) => funcion.formato))]
```

Después, cada grupo filtra `pelicula.funciones` por formato y muestra sus horarios. Al elegir una hora, `alElegirFuncion` actualiza `funcion` en `PaginaCompra`. Si cambia el cine o la fecha, el estado de la página descarta la función anterior.

## Entradas y asientos

### `src/components/compra/SeleccionEntradas/SeleccionEntradas.js`

Muestra las categorías definidas en `tiposEntrada` dentro de `src/data/compra.js`. Cada control de más o menos llama `alCambiar(tipo.id, cambio)`, que modifica el estado central de entradas. La pantalla presenta los precios y el aviso del máximo por compra.

### `src/components/compra/SeleccionAsientos/SeleccionAsientos.js`

Dibuja la sala combinando `filasAsientos` y `columnasAsientos`. El identificador se forma con la letra de fila y el número de columna (`A1`, `A2`, etc.). `asientosOcupados` identifica los asientos deshabilitados; los seleccionados reciben una clase visual distinta. La cantidad de asientos permitida depende de la cantidad total de entradas.

Estas listas son datos fijos del prototipo; no se consulta el estado real de una sala de cine.

## Resumen y navegación

### `src/components/compra/ResumenCompra/ResumenCompra.js`

Resume cine, fecha, hora y formato, cantidad de entradas, asientos y total. El botón cambia de texto según el paso (`textosBoton` en `PaginaCompra`) y se deshabilita cuando faltan elecciones. Al pulsarlo, aumenta el paso activo.

### `src/components/compra/IndicadorPasos/IndicadorPasos.js`

Muestra los cuatro nombres de etapa: Función, Entradas, Asientos y Pago. Marca la etapa actual y las que ya se completaron. La confirmación es el resultado final, por eso no forma parte de esos cuatro pasos.

## Pago y confirmación

### `src/components/compra/Pago/Pago.js`

El formulario mantiene los valores de tarjeta en su propio estado y exige que los campos estén completos. Muestra el total y el aviso de que el pago es simulado. Cuando el formulario pasa esa validación, llama `alPagar`; en `PaginaCompra`, `pagar()` genera un código `CP` seguido de seis dígitos y muestra el paso de confirmación.

**El formulario es una simulación:** no procesa tarjetas, no se comunica con una pasarela de pago y no cobra dinero. Los campos no están conectados a un servidor de pagos.

### `src/components/compra/Confirmacion/Confirmacion.js`

Presenta la película, el cine, la fecha, la función, los asientos, el total y el código generado. El botón «Elegir dulcería» activa la navegación que `App` utiliza para abrir la sección de dulcería.

## Información visible de la película

### `src/components/compra/InfoPelicula/InfoPelicula.js`

Muestra título, género, duración, clasificación cuando existe, imagen del afiche y enlace al tráiler. La clasificación se omite si el registro de película no la contiene.

## Archivos clave

| Archivo | Responsabilidad |
| --- | --- |
| `src/App.js` | Conserva película y ubicación, abre compra, regreso e ingreso a dulcería. |
| `src/pages/Compra.js` | Transmite las propiedades del flujo de compra. |
| `src/components/compra/PaginaCompra/PaginaCompra.js` | Coordina estado, validaciones, pasos, resumen y navegación. |
| `src/data/peliculas.js` | Datos compartidos de películas y funciones disponibles en el prototipo. |
| `src/components/compra/SeleccionFuncion/SeleccionFuncion.js` | Elige ubicación, fecha, formato y horario. |
| `src/components/compra/SeleccionEntradas/SeleccionEntradas.js` | Cantidad, tipo y precio de entradas. |
| `src/components/compra/SeleccionAsientos/SeleccionAsientos.js` | Distribución y selección de asientos. |
| `src/components/compra/Pago/Pago.js` | Formulario y validación local de pago simulado. |
| `src/components/compra/ResumenCompra/ResumenCompra.js` | Resumen de selección y control para avanzar. |
| `src/components/compra/Confirmacion/Confirmacion.js` | Confirmación final y datos de la compra. |
| `src/data/compra.js` | Precios, límites, asientos y generación de fechas. |
| `src/data/cines.js` | Lista de cines por ciudad. |

## Límites de los datos actuales

- Las funciones y sus formatos son datos estáticos de demostración. No se actualizan según la ciudad, el cine o la fecha elegida.
- Los horarios mostrados son los mismos durante todos los días disponibles.
- Los asientos ocupados son una lista fija, no un inventario compartido en tiempo real.
- Los precios son valores configurados localmente en `src/data/compra.js`.
- El pago y la confirmación son simulados; no crean una reserva real en Cineplanet.
