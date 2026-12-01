import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Stars } from '../components/ProductCard.jsx'
import { featured } from '../data/products.js'

const slides = [
  {
    img: '/assets/img/banner_img_01.jpg',
    title: (<h1 className="h1 text-success"><b>Zay</b> eCommerce</h1>),
    subtitle: 'Tiny and Perfect eCommerce Template',
    text: (
      <>
        Zay Shop is an eCommerce HTML5 CSS template with latest version of Bootstrap 5 (beta 1). This template is 100% free provided by{' '}
        <a rel="noreferrer" className="text-success" href="https://templatemo.com" target="_blank">TemplateMo</a> website. Image credits go to{' '}
        <a rel="noreferrer" className="text-success" href="https://stories.freepik.com/" target="_blank">Freepik Stories</a>,{' '}
        <a rel="noreferrer" className="text-success" href="https://unsplash.com/" target="_blank">Unsplash</a> and{' '}
        <a rel="noreferrer" className="text-success" href="https://icons8.com/" target="_blank">Icons 8</a>.
      </>
    ),
  },
  {
    img: '/assets/img/banner_img_02.jpg',
    title: <h1 className="h1">Proident occaecat</h1>,
    subtitle: 'Aliquip ex ea commodo consequat',
    text: (
      <>
        You are permitted to use this Zay CSS template for your commercial websites. You are <strong>not permitted</strong> to re-distribute the template ZIP file in any kind of template collection websites.
      </>
    ),
  },
  {
    img: '/assets/img/banner_img_03.jpg',
    title: <h1 className="h1">Repr in voluptate</h1>,
    subtitle: 'Ullamco laboris nisi ut',
    text: 'We bring you 100% free CSS templates for your websites. If you wish to support TemplateMo, please make a small contribution via PayPal or tell your friends about our website. Thank you.',
  },
]

function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const go = (i) => setIndex((i + slides.length) % slides.length)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000)
    return () => clearInterval(t)
  }, [index])

  return (
    <div className="carousel slide">
      <ol className="carousel-indicators">
        {slides.map((_, i) => (
          <li key={i} className={i === index ? 'active' : ''} onClick={() => go(i)}></li>
        ))}
      </ol>
      <div className="carousel-inner">
        {slides.map((s, i) => (
          <div key={i} className={`carousel-item ${i === index ? 'active' : ''}`}>
            <div className="container">
              <div className="row p-5">
                <div className="mx-auto col-md-8 col-lg-6 order-lg-last">
                  <img className="img-fluid" src={s.img} alt="" />
                </div>
                <div className="col-lg-6 mb-0 d-flex align-items-center">
                  <div className="text-align-left align-self-center">
                    {s.title}
                    <h3 className="h2">{s.subtitle}</h3>
                    <p>{s.text}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <a className="carousel-control-prev text-decoration-none w-auto ps-3" role="button" onClick={() => go(index - 1)}>
        <i className="fas fa-chevron-left"></i>
      </a>
      <a className="carousel-control-next text-decoration-none w-auto pe-3" role="button" onClick={() => go(index + 1)}>
        <i className="fas fa-chevron-right"></i>
      </a>
    </div>
  )
}

const categories = [
  { name: 'Watches', img: '/assets/img/category_img_01.jpg' },
  { name: 'Shoes', img: '/assets/img/category_img_02.jpg' },
  { name: 'Accessories', img: '/assets/img/category_img_03.jpg' },
]

export default function Home() {
  return (
    <>
      <HeroCarousel />

      <section className="container py-5">
        <div className="row text-center pt-3">
          <div className="col-lg-6 m-auto">
            <h1 className="h1">Categories of The Month</h1>
            <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
          </div>
        </div>
        <div className="row">
          {categories.map((c) => (
            <div key={c.name} className="col-12 col-md-4 p-5 mt-3">
              <Link to="/shop"><img src={c.img} className="rounded-circle img-fluid border" alt={c.name} /></Link>
              <h2 className="h5 text-center mt-3 mb-3">{c.name}</h2>
              <p className="text-center"><Link to="/shop" className="btn btn-success">Go Shop</Link></p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-light">
        <div className="container py-5">
          <div className="row text-center py-3">
            <div className="col-lg-6 m-auto">
              <h1 className="h1">Featured Product</h1>
              <p>Reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.</p>
            </div>
          </div>
          <div className="row">
            {featured.map((p) => (
              <div key={p.id} className="col-12 col-md-4 mb-4">
                <div className="card h-100">
                  <Link to="/shop/1"><img src={p.image} className="card-img-top" alt={p.name} /></Link>
                  <div className="card-body">
                    <ul className="list-unstyled d-flex justify-content-between">
                      <li><Stars rating={p.rating} /></li>
                      <li className="text-muted text-right">${p.price.toFixed(2)}</li>
                    </ul>
                    <Link to="/shop/1" className="h2 text-decoration-none text-dark">{p.name}</Link>
                    <p className="card-text">{p.text}</p>
                    <p className="text-muted">Reviews ({p.reviews})</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
