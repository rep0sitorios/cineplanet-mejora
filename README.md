# Cineplanet Mejora

Aplicación web de demostración para explorar películas, consultar avances y recorrer un flujo de compra de entradas y productos de dulcería. Está construida con React y Create React App.

## Requisitos

- Node.js y npm instalados.
- Dependencias instaladas desde la raíz del proyecto:

```bash
npm install
```

## Desarrollo local

Inicia el servidor de desarrollo:

```bash
npm start
```

Abre [http://localhost:3000](http://localhost:3000). La aplicación recarga la página cuando se guardan cambios en el código.

## Funciones principales

- **Inicio:** cabecera con selección de ciudad y cine, carrusel de películas, cartelera con modal, próximos estrenos con modal, promoción y sección Club Cineplanet.
- **Compra de entradas:** selección de película, función y formato, entradas, asientos, pago simulado y confirmación.
- **Dulcería:** selección de productos, resumen del pedido, datos de recojo y confirmación simulada.

La cartelera, funciones, precios, ubicaciones y productos utilizan datos locales de demostración. La aplicación no está conectada al sistema de reservas, inventario o pagos de Cineplanet. Los enlaces a tráileres abren contenido externo.

## Documentación del proyecto

- [INICIO.md](./INICIO.md): estructura y componentes de la página principal.
- [COMPRA.md](./COMPRA.md): flujo de compra de entradas y componentes principales.
- [DULCERIA.md](./DULCERIA.md): catálogo, carrito y confirmación de dulcería.

## Organización del código

```text
src/
├── components/
│   ├── compra/
│   ├── dulceria/
│   └── inicio/
├── data/
│   ├── cines.js
│   ├── compra.js
│   ├── dulceria.js
│   ├── inicio.js
│   └── peliculas.js
├── pages/
├── App.js
└── index.js

public/
└── img/     # Pósteres, fondos, imágenes de dulcería e íconos
```

Los datos compartidos de películas están en `src/data/peliculas.js`. `src/data/inicio.js` los organiza para la cartelera y el carrusel. Las imágenes locales viven en `public/img/` y se referencian mediante rutas como `/img/Spider-Man.jpg`.

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm start` | Inicia el servidor local de desarrollo. |
| `npm test` | Ejecuta las pruebas con Jest y React Testing Library en modo interactivo. |
| `npm run build` | Genera la versión optimizada en `build/`. |
| `npm run eject` | Expone la configuración interna de Create React App. Es una acción irreversible dentro de este proyecto. |

Para ejecutar las pruebas una sola vez en modo no interactivo:

```bash
npm test -- --watchAll=false
```

## Compilación de producción

```bash
npm run build
```

El resultado listo para desplegar se genera en `build/`. La configuración de servidor y dominio dependerá del entorno donde se publique el sitio.
