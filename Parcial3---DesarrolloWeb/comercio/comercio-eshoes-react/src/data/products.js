const base = {
  sizes: 'S/M/L/X/XL',
  rating: 3,
  brand: 'Easy Wear',
  colors: 'White / Black',
  description:
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod temp incididunt ut labore et dolore magna aliqua. Quis ipsum suspendisse. Donec condimentum elementum convallis. Nunc sed orci a diam ultrices aliquet interdum quis nulla.',
  reviews: 36,
}

// Productos de la tienda (shop.html)
export const initialProducts = [
  { ...base, id: 1, name: 'Reloj Casio', price: 120, image: '/assets/img/category_img_01.jpg' },
  { ...base, id: 2, name: 'Zapatillas Nike', price: 210, image: '/assets/img/category_img_02.jpg' },
  { ...base, id: 3, name: 'Gafas de Sol', price: 85, image: '/assets/img/category_img_03.jpg' },
  { ...base, id: 4, name: 'Vestido Azul', price: 120, image: '/assets/img/leila-de-haan-0KPkdFFQjso-unsplash.jpg' },
  { ...base, id: 5, name: 'Converce', price: 210, image: '/assets/img/converse.jpg' },
  { ...base, id: 6, name: 'Leon Scott Kennedy', price: 80, image: '/assets/img/WhatsApp Image 2026-11-29 at 16.19.59.jpeg' },
  { ...base, id: 7, name: 'Zapatillas Rayo Mcqueen', price: 130, image: '/assets/img/WhatsApp Image 2026-11-29 at 16.24.30.jpeg' },
  { ...base, id: 8, name: 'Balon My Little Pony', price: 50, image: '/assets/img/WhatsApp Image 2026-11-29 at 16.26.19.jpeg' },
  { ...base, id: 9, name: 'Ropa Deportiva', price: 85, image: '/assets/img/WhatsApp Image 2026-11-29 at 16.28.58.jpeg' },
  
]

// Productos destacados del inicio (index.html)
export const featured = [
  { id: 'f1', name: 'Linterna', price: 240, rating: 3, reviews: 24, image: '/assets/img/feature_prod_01.jpg', text: 'Linterna LED de Alto Rendimiento – Compacta y Resistente Ilumina cualquier espacio con potencia y precisión.' },
  { id: 'f2', name: 'Reloj digital', price: 480, rating: 3, reviews: 48, image: '/assets/img/feature_prod_02.jpg', text: ' Consulta la hora local y la fecha actual de un vistazo gracias a nuestra interfaz limpia, rápida y adaptable a cualquier dispositivo.' },
  { id: 'f3', name: 'Camara Polaroid', price: 360, rating: 5, reviews: 74, image: '/assets/img/feature_prod_03.jpg', text: 'Esta cámara Polaroid combina el encanto clásico de la fotografía analógica con un uso sencillo para obtener copias físicas en segundos.' },
]

// Productos relacionados (shop-single.html)
const rel = [
  ['Red Clothing', 20, 4, 8], ['White Shirt', 25, 3, 9], ['Oupidatat non', 45, 5, 10], ['Black Fashion', 60, 3, 11],
  ['Oupidatat non', 80, 3, 8], ['Oupidatat non', 110, 3, 9], ['Oupidatat non', 125, 3, 10], ['Oupidatat non', 160, 3, 11],
  ['Oupidatat non', 180, 3, 8], ['Oupidatat non', 220, 3, 9], ['Oupidatat non', 250, 3, 10], ['Oupidatat non', 300, 3, 11],
]
export const related = rel.map(([name, price, rating, img], i) => ({
  id: `r${i + 1}`,
  name,
  price,
  rating,
  sizes: 'M/L/X/XL',
  image: `/assets/img/shop_${String(img).padStart(2, '0')}.jpg`,
}))
