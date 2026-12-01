import { useState } from 'react'

const services = [
  { icon: 'fa fa-truck fa-lg', label: 'Delivery Services' },
  { icon: 'fas fa-exchange-alt', label: 'Shipping & Return' },
  { icon: 'fa fa-percent', label: 'Promotion' },
  { icon: 'fa fa-user', label: '24 Hours Service' },
]

function BrandsCarousel() {
  const [index, setIndex] = useState(0)
  const total = 3
  const go = (i) => setIndex((i + total) % total)
  return (
    <div className="col-lg-9 m-auto tempaltemo-carousel">
      <div className="row d-flex flex-row">
        <div className="col-1 align-self-center">
          <a className="h1" role="button" onClick={() => go(index - 1)} style={{ cursor: 'pointer' }}><i className="text-light fas fa-chevron-left"></i></a>
        </div>
        <div className="col">
          <div className="carousel slide carousel-multi-item pt-2 pt-md-0">
            <div className="carousel-inner product-links-wap" role="listbox">
              {Array.from({ length: total }).map((_, s) => (
                <div key={s} className={`carousel-item ${s === index ? 'active' : ''}`}>
                  <div className="row">
                    {[1, 2, 3, 4].map((b) => (
                      <div key={b} className="col-3 p-md-5">
                        <a href="#" onClick={(e) => e.preventDefault()}><img className="img-fluid brand-img" src={`/assets/img/brand_0${b}.png`} alt="Brand Logo" /></a>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="col-1 align-self-center">
          <a className="h1" role="button" onClick={() => go(index + 1)} style={{ cursor: 'pointer' }}><i className="text-light fas fa-chevron-right"></i></a>
        </div>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <>
      <section className="bg-success py-5">
        <div className="container">
          <div className="row align-items-center py-5">
            <div className="col-md-8 text-white">
              <h1>About Us</h1>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>
            <div className="col-md-4"><img src="/assets/img/about-hero.svg" alt="About Hero" /></div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row text-center pt-5 pb-3">
          <div className="col-lg-6 m-auto">
            <h1 className="h1">Our Services</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod Lorem ipsum dolor sit amet.</p>
          </div>
        </div>
        <div className="row">
          {services.map((s) => (
            <div key={s.label} className="col-md-6 col-lg-3 pb-5">
              <div className="h-100 py-5 services-icon-wap shadow">
                <div className="h1 text-success text-center"><i className={s.icon}></i></div>
                <h2 className="h5 mt-4 text-center">{s.label}</h2>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-light py-5">
        <div className="container my-4">
          <div className="row text-center py-3">
            <div className="col-lg-6 m-auto">
              <h1 className="h1">Our Brands</h1>
              <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod Lorem ipsum dolor sit amet.</p>
            </div>
            <BrandsCarousel />
          </div>
        </div>
      </section>
    </>
  )
}
