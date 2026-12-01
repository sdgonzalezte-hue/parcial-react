import { Link } from 'react-router-dom'
import { useCart } from '../data/CartContext.jsx'

export function Stars({ rating }) {
  return (
    <>
      {[1, 2, 3, 4, 5].map((n) => (
        <i key={n} className={`${n <= rating ? 'text-warning' : 'text-muted'} fa fa-star`}></i>
      ))}
    </>
  )
}

const colorDots = ['red', 'blue', 'black', 'light', 'green']

// Tarjeta de producto (shop y productos relacionados)
export default function ProductCard({ product, className = 'mb-4' }) {
  const { addToCart } = useCart()
  const to = typeof product.id === 'number' ? `/shop/${product.id}` : '/shop/1'

  return (
    <div className={`card ${className} product-wap rounded-0`}>
      <div className="card rounded-0">
        <img className="card-img rounded-0 img-fluid" src={product.image} alt={product.name} />
        <div className="card-img-overlay rounded-0 product-overlay d-flex align-items-center justify-content-center">
          <ul className="list-unstyled">
            <li>
              <Link className="btn btn-success text-white mt-2" to={to}>
                <i className="far fa-eye"></i>
              </Link>
            </li>
            <li>
              <button
                type="button"
                className="btn btn-success text-white mt-2"
                onClick={() => addToCart(product)}
              >
                <i className="fas fa-cart-plus"></i>
              </button>
            </li>
          </ul>
        </div>
      </div>
      <div className="card-body">
        <Link to={to} className="h3 text-decoration-none">{product.name}</Link>
        <ul className="w-100 list-unstyled d-flex justify-content-between mb-0">
          <li>{product.sizes}</li>
          <li className="pt-2">
            {colorDots.map((c) => (
              <span key={c} className={`product-color-dot color-dot-${c} float-left rounded-circle ml-1`}></span>
            ))}
          </li>
        </ul>
        <ul className="list-unstyled d-flex justify-content-center mb-1">
          <li><Stars rating={product.rating} /></li>
        </ul>
        <p className="text-center mb-0">${Number(product.price).toFixed(3)}</p>
      </div>
    </div>
  )
}