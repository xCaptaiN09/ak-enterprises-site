import { useEffect, useRef, useState } from 'react'
import { area, brands, city, directions, phone, phoneLink, products, services, shopStatus, whatsapp } from './shop'

const base = import.meta.env.BASE_URL
const navigation = [
  ['Products', '#products'],
  ['Services', '#work'],
  ['About', '#shop'],
  ['Visit us', '#contact'],
]

const iconPaths = {
  right: 'M4 12h15m-6-6 6 6-6 6',
  external: 'M6 18 18 6M8 6h10v10',
  down: 'M12 4v15m-6-6 6 6 6-6',
  up: 'M12 20V5m-6 6 6-6 6 6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  menu: 'M4 8h16M4 16h16',
  close: 'm6 6 12 12M18 6 6 18',
  pin: 'M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z m-5 0a2 2 0 1 0-4 0 2 2 0 0 0 4 0Z',
  phone: 'M7 3 4 4c-1 6 7 15 13 16l3-2-3-4-3 2c-2-1-5-4-6-6l2-3-3-4Z',
}

function Icon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  )
}

function Logo() {
  return (
    <a className="logo" href="#home" aria-label="AK Enterprises home">
      <img src={`${base}ak-mark.svg`} width="41" height="34" alt="" />
      <span>AK<span className="logo-name"> Enterprises</span></span>
    </a>
  )
}

function HoursStatus() {
  const [status, setStatus] = useState(shopStatus)

  useEffect(() => {
    const update = () => setStatus(shopStatus())
    const timer = window.setInterval(update, 30_000)
    window.addEventListener('focus', update)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('focus', update)
    }
  }, [])

  return (
    <span className="shop-status">
      <span className={`status-dot${status.open ? ' is-open' : ''}`} aria-hidden="true" />
      {status.label}
    </span>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  return (
    <header className="header" onKeyDown={(event) => {
      if (menuOpen && event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <div className="shell header-inner">
        <Logo />
        <button
          className="menu-toggle"
          ref={menuButton}
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav id="site-nav" className={`navigation${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          {navigation.map(([name, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{name}</a>
          ))}
        </nav>
        <a className="header-call" href={phoneLink} aria-label="Call the shop"><span>Call<span className="header-call-label"> the shop</span></span> <Icon name="external" /></a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <picture className="hero-picture">
        <source media="(max-width: 700px)" srcSet={`${base}images/hero-mobile.webp`} />
        <img src={`${base}images/hero.webp`} alt="" width="1600" height="900" fetchPriority="high" />
      </picture>
      <div className="shell hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-location"><Icon name="pin" /> Chelavoor, Kozhikode</p>
          <h1 id="hero-title">Power for<br /> the everyday<span>.</span></h1>
          <p className="hero-description">Batteries, inverters, bike tyres and solar. Sales, fitting and service from your local shop in Chelavoor.</p>
          <a className="button button-accent" href="#products">Explore products <Icon name="down" /></a>
        </div>
        <div className="hero-meta">
          <HoursStatus />
          <a className="text-link" href={directions} target="_blank" rel="noreferrer">Get directions <Icon name="external" /></a>
        </div>
      </div>
    </section>
  )
}

function Products() {
  return (
    <section id="products" className="section shell" aria-labelledby="products-title">
      <div className="section-heading">
        <div>
          <h2 id="products-title">What we stock</h2>
        </div>
        <p>Browse by category and ask us about prices, availability or the right fit on WhatsApp.</p>
      </div>
      <div className="catalogue">
        {products.map(({ name, category, description, image, imageAlt, enquiry }) => (
          <article className="product" key={name}>
            <a className="product-link" href={whatsapp(`Hi AK Enterprises, I'd like to ask about ${enquiry}. Could you share the options and prices?`)} target="_blank" rel="noreferrer" aria-label={`Ask about ${name.toLowerCase()} on WhatsApp`}>
              <div className="product-media">
                <img src={`${base}images/${image}.webp`} alt={imageAlt} width="900" height="600" loading="lazy" />
              </div>
              <div className="product-copy">
                <div>
                  <p className="eyebrow">{category}</p>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </div>
                <span className="product-arrow"><Icon name="external" /></span>
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="shop" className="about" aria-labelledby="about-title">
      <div className="shell about-inner">
        <div className="about-aside">
          <p className="eyebrow">About the shop</p>
          <img src={`${base}ak-mark-dark.svg`} alt="" width="92" height="75" loading="lazy" />
        </div>
        <div>
          <h2 id="about-title">Family-run in Chelavoor <em>since 2018.</em></h2>
          <p>From a battery check before you get back on the road to an inverter or solar setup for your home, we’ll help you pick the right equipment and get it fitted.</p>
          <a className="text-link" href="#contact">Plan your visit <Icon name="right" /></a>
        </div>
      </div>
    </section>
  )
}

function Services() {
  const [selected, setSelected] = useState(services[0].id)
  const service = services.find(({ id }) => id === selected)

  return (
    <section id="work" className="section shell" aria-labelledby="services-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Fitting & maintenance</p>
          <h2 id="services-title">How we can help</h2>
        </div>
        <p>Visit us for vehicle checks and fitting, or get in touch about an installation at home.</p>
      </div>
      <div className="services-layout">
        <div className="service-list">
          {services.map(({ id, name, description, location, enquiry, imageAlt }) => {
            const active = selected === id
            return (
              <div className={`service${active ? ' is-active' : ''}`} key={id}>
                <h3>
                  <button type="button" className="service-toggle" aria-expanded={active} aria-controls={`panel-${id}`} onClick={() => setSelected(active ? '' : id)}>
                    <span>{name}</span>
                    <Icon name={active ? 'minus' : 'plus'} />
                  </button>
                </h3>
                <div id={`panel-${id}`} className="service-panel" hidden={!active}>
                  <p className="eyebrow">{location}</p>
                  <p>{description}</p>
                  <a className="text-link" href={whatsapp(`Hi AK Enterprises, I'd like to ask about ${enquiry}.`)} target="_blank" rel="noreferrer">Ask on WhatsApp <Icon name="external" /></a>
                  {active && <img className="service-mobile" src={`${base}images/${id}.webp`} alt={imageAlt} width="900" height="600" loading="lazy" />}
                </div>
              </div>
            )
          })}
        </div>
        {service && (
          <figure className="service-photo" key={service.id}>
            <img src={`${base}images/${service.id}.webp`} alt={service.imageAlt} width="900" height="600" loading="lazy" />
          </figure>
        )}
      </div>
    </section>
  )
}

function Brands() {
  return (
    <section id="brands" className="brands-section" aria-labelledby="brands-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="brands-title">Brands we stock</h2>
        </div>
        <ul className="brands">
          {brands.map(([name, category]) => (
            <li key={name}>
              <span>{name}</span>
              <span className="eyebrow">{category}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title">
      <div className="shell">
        <div className="contact-layout">
          <div>
            <p className="eyebrow">East Moozhikkal, Chelavoor</p>
            <h2 id="contact-title">Visit the shop<span>.</span></h2>
            <div className="contact-actions">
              <a className="button button-accent" href={directions} target="_blank" rel="noreferrer">Get directions <Icon name="external" /></a>
              <a className="button button-outline" href={whatsapp()} target="_blank" rel="noreferrer">WhatsApp <Icon name="external" /></a>
            </div>
          </div>
          <div className="contact-details">
            <div>
              <p className="eyebrow">Find us</p>
              <address>{area}<br />{city}</address>
              <a className="text-link" href={phoneLink}><Icon name="phone" /> {phone}</a>
            </div>
            <div>
              <p className="eyebrow">Opening hours</p>
              <dl className="opening-hours">
                <div><dt>Mon–Sat</dt><dd>9 AM–8 PM</dd></div>
                <div><dt>Sunday</dt><dd>10 AM–8 PM</dd></div>
              </dl>
              <HoursStatus />
            </div>
          </div>
        </div>
        <div className="footer-end">
          <Logo />
          <small>© {new Date().getFullYear()} AK Enterprises</small>
          <a className="text-link" href="#home">Back to top <Icon name="up" /></a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div id="home">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <Products />
        <About />
        <Services />
        <Brands />
      </main>
      <Footer />
    </div>
  )
}
