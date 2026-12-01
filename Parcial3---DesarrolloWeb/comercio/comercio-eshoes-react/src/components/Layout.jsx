import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useCart } from '../data/CartContext.jsx'

function TopNav() {
  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-light d-none d-lg-block" id="templatemo_nav_top">
      <div className="container text-light">
        <div className="w-100 d-flex justify-content-between">
          <div>
            <i className="fa fa-envelope mx-2"></i>
            <a className="navbar-sm-brand text-light text-decoration-none" href="mailto:info@company.com">info@company.com</a>
            <i className="fa fa-phone mx-2"></i>
            <a className="navbar-sm-brand text-light text-decoration-none" href="tel:010-020-0340">010-020-0340</a>
          </div>
          <div>
            <a className="text-light" href="https://fb.com/templatemo" target="_blank" rel="noreferrer"><i className="fab fa-facebook-f fa-sm fa-fw me-2"></i></a>
            <a className="text-light" href="https://www.instagram.com/" target="_blank" rel="noreferrer"><i className="fab fa-instagram fa-sm fa-fw me-2"></i></a>
            <a className="text-light" href="https://twitter.com/" target="_blank" rel="noreferrer"><i className="fab fa-twitter fa-sm fa-fw me-2"></i></a>
            <a className="text-light" href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><i className="fab fa-linkedin fa-sm fa-fw"></i></a>
          </div>
        </div>
      </div>
    </nav>
  )
}

function SearchModal({ open, onClose }) {
  if (!open) return null
  return (
    <>
      <div className="modal fade bg-white show" style={{ display: 'block' }} tabIndex="-1" role="dialog" aria-modal="true" onClick={onClose}>
        <div className="modal-dialog modal-lg" role="document" onClick={(e) => e.stopPropagation()}>
          <div className="w-100 pt-1 mb-5 text-right">
            <button type="button" className="btn-close" aria-label="Close" onClick={onClose}></button>
          </div>
          <form className="modal-content modal-body border-0 p-0" onSubmit={(e) => { e.preventDefault(); onClose() }}>
            <div className="input-group mb-2">
              <input type="text" className="form-control" name="q" placeholder="Search ..." autoFocus />
              <button type="submit" className="input-group-text bg-success text-light">
                <i className="fa fa-fw fa-search text-white"></i>
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { pathname } = useLocation()
  const { totalItems } = useCart()
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light shadow">
        <div className="container d-flex justify-content-between align-items-center">
          <Link className="navbar-brand text-success logo h1 align-self-center" to="/">Zay</Link>

          <button className="navbar-toggler border-0" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`align-self-center collapse navbar-collapse flex-fill d-lg-flex justify-content-lg-between ${menuOpen ? 'show' : ''}`} id="templatemo_main_nav">
            <div className="flex-fill">
              <ul className="nav navbar-nav d-flex justify-content-between mx-lg-auto">
                <li className="nav-item"><NavLink className="nav-link" to="/" end>Home</NavLink></li>
                <li className="nav-item"><NavLink className="nav-link" to="/about">About</NavLink></li>
                <li className="nav-item"><NavLink className="nav-link" to="/shop">Shop</NavLink></li>
                <li className="nav-item"><NavLink className="nav-link" to="/contact">Contact</NavLink></li>
                <li className="nav-item"><NavLink className="nav-link" to="/admin">Admin</NavLink></li>
              </ul>
            </div>
            <div className="navbar align-self-center d-flex">
              <div className="d-lg-none flex-sm-fill mt-3 mb-4 col-7 col-sm-auto pr-3">
                <div className="input-group">
                  <input type="text" className="form-control" placeholder="Search ..." />
                  <div className="input-group-text"><i className="fa fa-fw fa-search"></i></div>
                </div>
              </div>
              <a className="nav-icon d-none d-lg-inline" href="#" onClick={(e) => { e.preventDefault(); setSearchOpen(true) }}>
                <i className="fa fa-fw fa-search text-dark mr-2"></i>
              </a>
              <Link className="nav-icon position-relative text-decoration-none" to="/cart">
                <i className="fa fa-fw fa-cart-arrow-down text-dark mr-1"></i>
                <span className="position-absolute top-0 left-100 translate-middle badge rounded-pill bg-light text-dark">
                  {totalItems}
                </span>
              </Link>
              <a className="nav-icon position-relative text-decoration-none" href="#" onClick={(e) => e.preventDefault()}>
                <i className="fa fa-fw fa-user text-dark mr-3"></i>
                <span className="position-absolute top-0 left-100 translate-middle badge rounded-pill bg-light text-dark">+99</span>
              </a>
            </div>
          </div>
        </div>
      </nav>
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      {searchOpen && <div className="modal-backdrop fade show" onClick={() => setSearchOpen(false)}></div>}
    </>
  )
}

const productLinks = ['Luxury', 'Sport Wear', "Men's Shoes", "Women's Shoes", 'Popular Dress', 'Gym Accessories', 'Sport Shoes']
const infoLinks = [['Home', '/'], ['About Us', '/about'], ['Shop Locations', '/shop'], ['FAQs', '/about'], ['Contact', '/contact']]

function Footer() {
  return (
    <footer className="bg-dark" id="tempaltemo_footer">
      <div className="container">
        <div className="row">
          <div className="col-md-4 pt-5">
            <h2 className="h2 text-success border-bottom pb-3 border-light logo">Zay Shop</h2>
            <ul className="list-unstyled text-light footer-link-list">
              <li><i className="fas fa-map-marker-alt fa-fw"></i> 123 Consectetur at ligula 10660</li>
              <li><i className="fa fa-phone fa-fw"></i> <a className="text-decoration-none" href="tel:010-020-0340">010-020-0340</a></li>
              <li><i className="fa fa-envelope fa-fw"></i> <a className="text-decoration-none" href="mailto:info@company.com">info@company.com</a></li>
            </ul>
          </div>
          <div className="col-md-4 pt-5">
            <h2 className="h2 text-light border-bottom pb-3 border-light">Products</h2>
            <ul className="list-unstyled text-light footer-link-list">
              {productLinks.map((p) => <li key={p}><Link className="text-decoration-none" to="/shop">{p}</Link></li>)}
            </ul>
          </div>
          <div className="col-md-4 pt-5">
            <h2 className="h2 text-light border-bottom pb-3 border-light">Further Info</h2>
            <ul className="list-unstyled text-light footer-link-list">
              {infoLinks.map(([label, to]) => <li key={label}><Link className="text-decoration-none" to={to}>{label}</Link></li>)}
            </ul>
          </div>
        </div>

        <div className="row text-light mb-4">
          <div className="col-12 mb-3"><div className="w-100 my-3 border-top border-light"></div></div>
          <div className="col-auto me-auto">
            <ul className="list-inline text-left footer-icons">
              {[['facebook-f', 'http://facebook.com/'], ['instagram', 'https://www.instagram.com/'], ['twitter', 'https://twitter.com/'], ['linkedin', 'https://www.linkedin.com/']].map(([icon, url]) => (
                <li key={icon} className="list-inline-item border border-light rounded-circle text-center">
                  <a className="text-light text-decoration-none" target="_blank" rel="noreferrer" href={url}><i className={`fab fa-${icon} fa-lg fa-fw`}></i></a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-auto">
            <label className="sr-only" htmlFor="subscribeEmail">Email address</label>
            <div className="input-group mb-2">
              <input type="text" className="form-control bg-dark border-light" id="subscribeEmail" placeholder="Email address" />
              <div className="input-group-text btn-success text-light">Subscribe</div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-100 bg-black py-3">
        <div className="container">
          <div className="row pt-2">
            <div className="col-12">
              <p className="text-left text-light">
                Copyright &copy; 2021 Company Name | Designed by <a rel="noreferrer" href="https://templatemo.com" target="_blank">TemplateMo</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <>
      <TopNav />
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}
