# comercioEShoes (React)

Conversión de la plantilla Zay Shop (HTML/CSS/jQuery) a React con Vite y React Router.

## Cómo ejecutarlo

```bash
npm install
npm run dev      # servidor de desarrollo (http://localhost:5173)
npm run build    # versión de producción en /dist
```

## Estructura

```
public/assets/        CSS, imágenes y fuentes originales de la plantilla
src/
  main.jsx            punto de entrada (Router + ProductsProvider)
  App.jsx             rutas: / /about /shop /shop/:id /contact
  components/         Layout (menú, buscador, footer) y ProductCard
  pages/              Home, About, Shop, ShopSingle, Contact
  data/products.js    datos de los productos (antes escritos a mano en el HTML)
  data/ProductsContext.jsx   estado global `products` / `setProducts`
```

## Para el CRUD

La lista de productos vive en `ProductsContext` (`products` y `setProducts`).
Shop y ShopSingle ya leen de ahí, así que el CRUD (crear, editar, eliminar)
solo debe modificar ese estado o reemplazarlo por llamadas a una API.
