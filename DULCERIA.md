# Flujo de dulcería

Esta guía explica el código de la experiencia de dulcería: selección de productos, cálculo del pedido, captura de datos, pago simulado y confirmación de recojo.

## Recorrido

1. La aplicación pasa desde la compra de entradas a la dulcería con ciudad y cine.
2. La persona agrega o quita productos del catálogo.
3. El resumen actualiza cantidad y total, y permite continuar.
4. Se revisan los datos de recojo, se ingresa nombre y correo, y se muestra el pedido.
5. Se confirma el pedido de demostración y se puede regresar al inicio.

La coordinación ocurre dentro de `Controlador`. Las pantallas reciben propiedades y funciones para leer o actualizar el estado que conserva el controlador.

## Entrada al flujo

### `src/App.js`

`App` guarda `pantallaDulceria`. Cuando termina la compra de entradas, `alDulceria` cambia ese estado y la aplicación renderiza `<Dulceria ciudad={ciudad} cine={cine} ... />`. Así el cine y la ciudad elegidos en la compra también sirven como lugar de recojo.

Al completar la dulcería, la función `onFinish` oculta esa pantalla y limpia la película seleccionada para regresar a Inicio.

### `src/pages/Dulceria.js`

Es una capa sencilla que recibe ubicación y callback de salida y los entrega a `ControladorDulceria`. No almacena cantidades ni implementa cálculos.

## El controlador y su estado

### `src/components/dulceria/Controlador/Controlador.js`

`Controlador` mantiene el estado de toda la experiencia mediante `useState`:

- `paso`: 1 para catálogo, 2 para datos y pago, 3 para confirmación.
- `carrito`: mapa de identificadores de producto a cantidades, por ejemplo `{ c1: 2, b3: 1 }`.
- `form`: los datos escritos en los campos, con `name` y `email`.

`CATALOG` es la fuente de productos. `items` se deriva a partir del carrito con `useMemo`: junta los productos de las secciones, conserva los que tienen cantidad mayor a cero y agrega la propiedad `qty` con su cantidad seleccionada.

```js
CATALOG.flatMap((section) => section.items)
  .filter((item) => carrito[item.id])
  .map((item) => ({ ...item, qty: carrito[item.id] }));
```

`count` suma las cantidades, mientras `total` multiplica el precio de cada producto (`p`) por su cantidad (`qty`). Al depender de `items`, ambos valores se actualizan cuando cambia el carrito.

`updateQuantity(id, quantity)` actualiza el mapa sin modificar el estado anterior. Si la cantidad es positiva, la guarda; si llega a cero, elimina ese producto. Esto mantiene el carrito compacto y hace que al quitar todas las unidades el producto deje de aparecer en el pedido.

`canPay` comprueba que existan ciudad, cine, nombre, correo con un formato básico y al menos un artículo. El resumen usa ese valor para habilitar o deshabilitar la confirmación del pago.

`go(nextStep)` cambia la etapa y desplaza la página al inicio. Los botones de `ResumenPedido` llaman esta función para continuar, volver al catálogo o confirmar.

## Catálogo, secciones e imágenes

### `src/data/dulceria.js`

`CATALOG` agrupa los productos por categorías: Combos, Canchita, Bebidas, Dulces y snacks y Extras. Cada sección puede marcarse con `highlight`. Cada producto aporta:

- `id`: identificador estable del carrito.
- `n`: nombre visible.
- `d`: descripción breve.
- `p`: precio numérico en soles.

Los valores de precios y descripciones se editan aquí. En el mismo módulo está `CITIES`, una lista de ubicaciones de dulcería disponible, aunque el flujo actual recibe ciudad y cine desde la compra anterior y no usa ese objeto para seleccionar ubicación.

### `src/components/dulceria/Catalogo/Catalogo.js`

`Catalogo` recorre categorías y productos para construir las tarjetas. El objeto `images` vincula cada ID del catálogo al nombre de imagen en `public/img/dulceria/`. La ruta se forma así:

```js
"/img/dulceria/" + images[it.id]
```

La tarjeta muestra imagen, nombre, descripción y precio. Los botones más y menos llaman `onQuantityChange`, que el controlador conecta con `updateQuantity`. El catálogo no tiene su propio carrito: recibe `cart` como propiedad y presenta la cantidad actual.

La función `money(n)` da formato visual a un precio como `S/ 12.50`; se reutiliza también en el resumen, pago y confirmación.

## Barra de resumen y avance

### `src/components/dulceria/ResumenPedido/ResumenPedido.js`

La barra inferior muestra el total de productos y su precio. En el paso 1 muestra «Continuar al pago» si hay productos o «Continuar sin dulcería» si el carrito está vacío. En el paso 2 ofrece volver o confirmar el pedido.

El callback `onContinue` decide el siguiente paso según el contenido del carrito: si hay artículos avanza a pago; si no, permite confirmar sin dulcería. `canPay` controla el botón de la etapa de pago.

### `src/components/dulceria/Encabezado/Encabezado.js`

Muestra el logotipo y las etiquetas «Dulcería», «Pago» y «Listo». Recibe `paso` para destacar la etapa activa. Es un indicador visual; la navegación real se administra en `Controlador`.

## Datos de cliente y pago

### `src/components/dulceria/Pago/Pago.js`

La pantalla de pago muestra el lugar de recojo, los campos de nombre y correo y un desglose de productos y total. El componente no guarda una copia local del formulario: al escribir, usa `onChange` para actualizar `form` en el controlador.

La sección de método de pago explica el límite central del prototipo: no procesa ningún cobro y no solicita datos de tarjeta. No existe conexión a una pasarela. La palabra «pago» representa el paso de revisión y confirmación de este pedido de muestra.

## Confirmación y salida

### `src/components/dulceria/Confirmacion/Confirmacion.js`

Muestra el cine y ciudad de recojo y el total calculado. Su botón ejecuta `onFinish`, entregado desde `App`, para regresar a Inicio.

El flujo no crea un número de pedido, ni guarda la transacción en un servidor, ni descuenta inventario. Es una demostración visual y de estado en memoria.

## Archivos importantes

| Archivo | Responsabilidad |
| --- | --- |
| `src/App.js` | Abre la dulcería después de entradas y la cierra al terminar. |
| `src/pages/Dulceria.js` | Pasa la ubicación y la acción de salida al controlador. |
| `src/components/dulceria/Controlador/Controlador.js` | Guarda etapa, carrito y datos; calcula subtotales y total; coordina las pantallas. |
| `src/data/dulceria.js` | Define categorías, productos y precios del catálogo. |
| `src/components/dulceria/Catalogo/Catalogo.js` | Presenta productos y permite ajustar cantidades. |
| `src/components/dulceria/ResumenPedido/ResumenPedido.js` | Muestra cantidad y total y controla el avance. |
| `src/components/dulceria/Pago/Pago.js` | Muestra recojo, datos del cliente y desglose del pedido. |
| `src/components/dulceria/Confirmacion/Confirmacion.js` | Muestra el resultado y permite regresar al inicio. |
| `src/components/dulceria/Encabezado/Encabezado.js` | Indica visualmente la etapa actual. |

## Límites actuales

- El carrito vive solo en memoria; recargar la página lo reinicia.
- Los productos, precios e imágenes están definidos localmente.
- Las cantidades no tienen un límite máximo ni validación de inventario.
- El correo se valida con una expresión sencilla en `Controlador`; no se verifica su existencia.
- No se solicitan datos de tarjeta y no se procesa un pago real.
- La confirmación no genera una orden persistente ni envía el pedido al cine.
- `CITIES` está definido en los datos de dulcería, pero la ubicación actual viene del flujo de compra y no se selecciona aquí.
