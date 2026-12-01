import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard, { Stars } from '../components/ProductCard.jsx'
import { useProducts } from '../data/ProductsContext.jsx'
import { related } from '../data/products.js'

const gallery = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `/assets/img/product_single_0${n}.jpg`)
const gallerySlides = [gallery.slice(0, 3), gallery.slice(3, 6), gallery.slice(6, 9)]
const sizes = ['S', 'M', 'L', 'XL']
const specs = ['Lorem ipsum dolor sit', 'Amet, consectetur', 'Adipiscing elit,set', 'Duis aute irure', 'Ut enim ad minim', 'Dolore magna aliqua', 'Excepteur sint']

function useWindowWidth() {
  const [w, setW] = useState(window.innerWidth)
  useEffect(() => {
    const onResize = () => setW(window.innerWidth)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return w
}

function RelatedProducts() {
  const width = useWindowWidth()
  const perView = width > 1024 ? 4 : width > 600 ? 3 : 2
  const pages = Math.ceil(related.length / perView)
  const [page, setPage] = useState(0)
  const current = Math.min(page, pages - 1)
  const items = related.slice(current * perView, current * perView + perView)

  return (
    <section className="py-5">
      <div className="container">
        <div className="row text-left p-2 pb-3"><h4>Related Products</h4></div>
        <div className="row">
          {items.map((p) => (
            <div key={p.id} className={`p-2 pb-3 ${perView === 4 ? 'col-3' : perView === 3 ? 'col-4' : 'col-6'}`}>
              <ProductCard product={p} className="" />
            </div>
          ))}
        </div>
        <ul className="carousel-dots">
          {Array.from({ length: pages }).map((_, i) => (
            <li key={i}><button type="button" aria-label={`Page ${i + 1}`} className={i === current ? 'active' : ''} onClick={() => setPage(i)}></button></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function ShopSingle() {
  const { id } = useParams()
  const { products } = useProducts()
  const product = products.find((p) => String(p.id) === id)

  const [mainImage, setMainImage] = useState(product?.image || '/assets/img/shop_01.jpg')
  const [slide, setSlide] = useState(0)
  const [size, setSize] = useState('S')
  const [qty, setQty] = useState(1)

  useEffect(() => {
    if (product?.image) setMainImage(product.image)
  }, [product?.image])

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h1 className="h2">Product not found</h1>
        <Link to="/shop" className="btn btn-success mt-3">Back to Shop</Link>
      </div>
    )
  }

  const go = (i) => setSlide((i + gallerySlides.length) % gallerySlides.length)

  return (
    <>
      <section className="bg-light">
        <div className="container pb-5">
          <div className="row">
            <div className="col-lg-5 mt-5">
              <div className="card mb-3">
                <img className="card-img img-fluid" src={mainImage} alt={product.name} />
              </div>
            </div>

            <div className="col-lg-7 mt-5">
              <div className="card">
                <div className="card-body">
                  <h1 className="h2">{product.name}</h1>
                  <p className="h3 py-2">${Number(product.price).toFixed(2)}</p>
                  <p className="py-2">
                    <Stars rating={product.rating} />
                    <span className="list-inline-item text-dark"> Rating 4.8 | {product.reviews} Comments</span>
                  </p>
                  <ul className="list-inline">
                    <li className="list-inline-item"><h6>Brand:</h6></li>
                    <li className="list-inline-item"><p className="text-muted"><strong>{product.brand}</strong></p></li>
                  </ul>
                  <h6>Description:</h6>
                  <p>{product.description}</p>
                  <ul className="list-inline">
                    <li className="list-inline-item"><h6>Avaliable Color :</h6></li>
                    <li className="list-inline-item"><p className="text-muted"><strong>{product.colors}</strong></p></li>
                  </ul>
                  <h6>Specification:</h6>
                  <ul className="list-unstyled pb-3">
                    {specs.map((s) => <li key={s}>{s}</li>)}
                  </ul>

                  <form onSubmit={(e) => e.preventDefault()}>
                    <div className="row">
                      <div className="col-auto">
                        <ul className="list-inline pb-3">
                          <li className="list-inline-item">Size :</li>
                          {sizes.map((s) => (
                            <li key={s} className="list-inline-item">
                              <span role="button" className={`btn btn-size ${s === size ? 'btn-secondary' : 'btn-success'}`} onClick={() => setSize(s)}>{s}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="col-auto">
                        <ul className="list-inline pb-3">
                          <li className="list-inline-item text-right">Quantity</li>
                          <li className="list-inline-item"><span role="button" className="btn btn-success" onClick={() => setQty(Math.max(1, qty - 1))}>-</span></li>
                          <li className="list-inline-item"><span className="badge bg-secondary">{qty}</span></li>
                          <li className="list-inline-item"><span role="button" className="btn btn-success" onClick={() => setQty(qty + 1)}>+</span></li>
                        </ul>
                      </div>
                    </div>
                    <div className="row pb-3">
                      <div className="col d-grid"><button type="submit" className="btn btn-success btn-lg">Buy</button></div>
                      {/* <div className="col d-grid"><button type="submit" className="btn btn-success btn-lg">Add To Cart</button></div> */}
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RelatedProducts />
    </>
  )
}
