import { useState } from 'react'
import ProductCard from '../components/ProductCard.jsx'
import { useProducts } from '../data/ProductsContext.jsx'

const sections = [
  { title: 'Gender', items: ['Men', 'Women'] },
  { title: 'Sale', items: ['Sport', 'Luxury'] },
  { title: 'Product', items: ['Bag', 'Sweather', 'Sunglass'] },
]

const noop = (e) => e.preventDefault()

export default function Shop() {
  const { products, loading } = useProducts()
  const [open, setOpen] = useState(null)

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-lg-3">
          <h1 className="h2 pb-4">Categories</h1>
          <ul className="list-unstyled templatemo-accordion">
            {sections.map((s, i) => (
              <li key={s.title} className="pb-3">
                <a className="collapsed d-flex justify-content-between h3 text-decoration-none" href="#" onClick={(e) => { e.preventDefault(); setOpen(i) }}>
                  {s.title}
                  <i className="fa fa-fw fa-chevron-circle-down mt-1"></i>
                </a>
                <ul className={`collapse list-unstyled pl-3 ${open === i ? 'show' : ''}`}>
                  {s.items.map((it) => (
                    <li key={it}><a className="text-decoration-none" href="#" onClick={noop}>{it}</a></li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-lg-9">
          <div className="row">
            <div className="col-md-6">
              <ul className="list-inline shop-top-menu pb-3 pt-1">
                <li className="list-inline-item"><a className="h3 text-dark text-decoration-none mr-3" href="#" onClick={noop}>All</a></li>
                <li className="list-inline-item"><a className="h3 text-dark text-decoration-none mr-3" href="#" onClick={noop}>Men's</a></li>
                <li className="list-inline-item"><a className="h3 text-dark text-decoration-none" href="#" onClick={noop}>Women's</a></li>
              </ul>
            </div>
          </div>

          <div className="row">
            {loading ? (
              <div className="col-12 py-4 text-center text-muted">Cargando productos...</div>
            ) : (
              products.map((p) => (
                <div key={p.id} className="col-md-4">
                  <ProductCard product={p} />
                </div>
              ))
            )}
          </div>

          <div className="row">
            <ul className="pagination pagination-lg justify-content-end">
              <li className="page-item disabled">
                <a className="page-link active rounded-0 mr-3 shadow-sm border-top-0 border-left-0" href="#" tabIndex="-1" onClick={noop}>1</a>
              </li>
              <li className="page-item">
                <a className="page-link rounded-0 mr-3 shadow-sm border-top-0 border-left-0 text-dark" href="#" onClick={noop}>2</a>
              </li>
              <li className="page-item">
                <a className="page-link rounded-0 shadow-sm border-top-0 border-left-0 text-dark" href="#" onClick={noop}>3</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
