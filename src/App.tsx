import { Fragment, useCallback, useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import Intro from './Intro'
import { rememberIntro, shouldPlayIntro, useEditorialMotion } from './motion'
import { area, brands, city, directions, phone, phoneLink, products, services, shopStatus, whatsapp } from './shop'

const base = import.meta.env.BASE_URL
const navigation = [
  ['Products', '#products', '06'],
  ['Services', '#work', '04'],
  ['About', '#shop', null],
  ['Visit', '#contact', null],
] as const

const iconPaths = {
  right: 'M4 12h15m-6-6 6 6-6 6',
  external: 'M6 18 18 6M8 6h10v10',
  down: 'M12 4v15m-6-6 6 6 6-6',
  up: 'M12 20V5m-6 6 6-6 6 6',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  menu: 'M4 8h16M4 16h16',
  close: 'm6 6 12 12M18 6 6 18',
}

function Icon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  )
}

function Logo() {
  return (
    <a className="logo" href="#home" aria-label="AK Enterprises home">
      <img src={`${base}ak-mark.svg`} width="38" height="23" alt="" />
      <span>AK<br />Enterprises</span>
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

function LinkCopy({ text }: { text: string }) {
  return <span className="link-window"><span>{text}<span aria-hidden="true">{text}</span></span></span>
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  return (
    <header className="header gutter" data-enter onKeyDown={(event) => {
      if (menuOpen && event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }}>
      <Logo />
      <button className="menu-toggle" ref={menuButton} type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>
        <Icon name={menuOpen ? 'close' : 'menu'} />
      </button>
      <nav id="site-nav" className={`navigation${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
        {navigation.map(([name, href, count]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>
            <LinkCopy text={name} />
            {count && <sup aria-hidden="true">{count}</sup>}
          </a>
        ))}
      </nav>
    </header>
  )
}

function CurrentField({ footer = false }: { footer?: boolean }) {
  const id = useId()
  return (
    <div className={`current-field${footer ? ' current-field-footer' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1540 700" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`${id}-heat`} x2="0" y2="1">
            <stop offset="0" stopColor="#d52013" />
            <stop offset=".39" stopColor="#ff331c" />
            <stop offset=".78" stopColor="#ff2818" />
            <stop offset="1" stopColor="#9b110d" />
          </linearGradient>
          <filter id={`${id}-blur`} x="-.22" y="-.28" width="1.44" height="1.55">
            <feGaussianBlur stdDeviation="34" />
          </filter>
        </defs>
        <g filter={`url(#${id}-blur)`}>
          <path fill={`url(#${id}-heat)`} d="M-210-250H1780V465C1507 611 1368 456 1235 470C1085 487 1049 616 829 599C599 582 574 432 385 489C236 532 165 663-210 564Z" />
          <path fill="#ff391d" opacity=".72" d="M-155 332C68 354 137 435 285 416C542 379 600 464 755 504C880 537 1034 452 1191 386C1320 334 1424 439 1707 373V-140H-155Z" />
        </g>
      </svg>
    </div>
  )
}

function Hero() {
  const gradient = useId()
  return (
    <section className="hero" aria-labelledby="hero-title" data-field>
      <CurrentField />
      <h1 id="hero-title" className="sr-only">AK Enterprises</h1>
      <div className="hero-art" aria-hidden="true">
        <svg viewBox="0 0 1520 575" preserveAspectRatio="xMidYMin meet" className="hero-lettering">
          <defs>
            <linearGradient id={gradient} x1="0" x2=".15" y1="0" y2="1">
              <stop stopColor="#fff4e8" stopOpacity=".94" />
              <stop offset=".38" stopColor="#ffbc9b" stopOpacity=".76" />
              <stop offset=".76" stopColor="#ed513a" stopOpacity=".57" />
              <stop offset="1" stopColor="#841c16" stopOpacity=".63" />
            </linearGradient>
          </defs>
          <g fill={`url(#${gradient})`}>
            <text className="hero-ak" x="0" y="353" textLength="602" lengthAdjust="spacingAndGlyphs">AK</text>
            <path className="hero-cut" d="M810 345 1078 5h180l-268 340zm257 0 268-340h180l-268 340z" />
            <text className="hero-name" x="2" y="552" textLength="1505" lengthAdjust="spacingAndGlyphs">ENTERPRISES</text>
          </g>
        </svg>
      </div>
      <div className="hero-bottom gutter" data-enter>
        <p className="hero-tagline">Power for the road.<br />Backup for home.</p>
        <a className="inline-link hero-explore" href="#products"><LinkCopy text="Explore products" /><Icon name="down" /></a>
        <a className="hero-location" href={directions} target="_blank" rel="noreferrer">Chelavoor, Kozhikode <span aria-hidden="true">↗</span></a>
        <div className="hero-status">
          <HoursStatus />
        </div>
      </div>
    </section>
  )
}

function Words({ text, mark }: { text: string; mark?: string }) {
  return (
    <span className="words" aria-hidden="true">
      {text.split(' ').map((word, index) => (
        <Fragment key={index}>
          {index > 0 && ' '}
          <span className="word">
            {word}{word === mark && <img className="phrase-mark" src={`${base}ak-mark-dark.svg`} alt="" width="90" height="51" />}
          </span>
        </Fragment>
      ))}
    </span>
  )
}

function SectionTitle({ id, text }: { id: string; text: string }) {
  return <h2 id={id} className="section-title" aria-label={text} data-type><Words text={text} /></h2>
}

const campaigns: Record<string, { lines: string[]; paper: string; ink: string; position: string; edge?: string; size?: string }> = {
  'vehicle-batteries': { lines: ['Vehicle', 'batteries'], paper: '#d94328', ink: '#fff5de', position: '73% 50%' },
  'inverter-backup': { lines: ['Inverter', 'backup'], paper: '#b6c5cd', ink: '#152731', position: '72% 48%', edge: '57%', size: '15cqw' },
  'lithium-power': { lines: ['Lithium', 'power'], paper: '#36243e', ink: '#f5d8f6', position: '72% 46%' },
  'solar-panels': { lines: ['Rooftop', 'solar'], paper: '#e2b14f', ink: '#2e2014', position: '68% 49%', edge: '56%' },
  'bike-tyres': { lines: ['Bike', 'tyres'], paper: '#53653d', ink: '#f3eed9', position: '50% 55%' },
  'engine-oil': { lines: ['Engine', 'oil'], paper: '#bc6c36', ink: '#251609', position: '62% 51%' },
}

function Products() {
  return (
    <section id="products" className="products-section gutter" aria-labelledby="products-title">
      <div className="heading-row">
        <SectionTitle id="products-title" text="The catalogue" />
        <a className="inline-link" href={whatsapp()} target="_blank" rel="noreferrer" data-rise><LinkCopy text="Ask about stock" /><Icon name="external" /></a>
      </div>
      <div className="showcase">
        {products.map(({ name, category, description, image, imageAlt, enquiry }, index) => {
          const design = campaigns[image]
          const clip = `plate-${image}`
          return (
            <article className="showcase-item" key={image}>
              <div className="showcase-label" data-rise>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
              <a
                className="plate-link"
                href={whatsapp(`Hi AK Enterprises, I'd like to ask about ${enquiry}. Could you share the options and prices?`)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ask about ${name.toLowerCase()} on WhatsApp`}
                data-plate
                style={{
                  '--plate-paper': design.paper,
                  '--plate-ink': design.ink,
                  '--plate-clip': `url(#${clip})`,
                  '--photo-position': design.position,
                  '--photo-edge': design.edge,
                  '--plate-type': design.size,
                } as CSSProperties}
              >
                <svg className="clip-def" width="0" height="0" aria-hidden="true">
                  <defs><clipPath id={clip} clipPathUnits="objectBoundingBox"><path d="M.083,0 H.973 C.914,.32 .905,.66 .917,1 H.027 C.015,.66 .024,.32 .083,0 Z" /></clipPath></defs>
                </svg>
                <div className="plate-surface">
                  <div className="plate-picture"><img src={`${base}images/${image}.webp`} alt={imageAlt} width="1040" height="693" loading="lazy" /></div>
                  <div className="plate-print" aria-hidden="true">
                    <div className="plate-index"><span>{category}</span><span>{String(index + 1).padStart(2, '0')} / 06</span></div>
                    <p className="plate-name">{design.lines.map((line) => <span key={line}>{line}</span>)}</p>
                    <span className="plate-cta"><Icon name="external" /></span>
                  </div>
                </div>
              </a>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function About() {
  const statement = 'We’re AK Enterprises, a family-run shop in Chelavoor. We sell, fit and service batteries, inverters, bike tyres and rooftop solar.'
  return (
    <section id="shop" className="story paper-section gutter" aria-labelledby="about-title" data-paper>
      <p className="eyebrow" data-rise>About the shop</p>
      <h2 id="about-title" className="story-statement" aria-label={statement} data-type><Words text={statement} mark="Enterprises," /></h2>
      <div className="story-details" data-rise>
        <a className="inline-link" href="#contact"><LinkCopy text="Find the shop" /><Icon name="right" /></a>
        <p>Serving Chelavoor since 2018. Bring in your vehicle for a battery check, or talk to us about backup and solar for your home.</p>
      </div>
    </section>
  )
}

function Services() {
  const [selected, setSelected] = useState('')

  return (
    <section id="work" className="services-section gutter" aria-labelledby="services-title">
      <div className="services-heading">
        <SectionTitle id="services-title" text="In the workshop" />
        <p data-rise>Testing, fitting and home installations.</p>
      </div>
      <div className="service-list">
        {services.map(({ id, name, description, location, enquiry, imageAlt }, index) => {
          const active = selected === id
          return (
            <article className={`service${active ? ' is-active' : ''}`} key={id} data-rise style={{ '--enter-delay': `${index * 65}ms` } as CSSProperties}>
              <h3>
                <button type="button" className="service-toggle" aria-expanded={active} aria-controls={`panel-${id}`} onClick={() => setSelected(active ? '' : id)}>
                  <span className="service-thumb"><img src={`${base}images/${id}.webp`} alt="" width="1040" height="693" loading="lazy" /></span>
                  <span className="service-title">{name}<span>{location}</span></span>
                  <Icon name={active ? 'minus' : 'plus'} />
                </button>
              </h3>
              <div id={`panel-${id}`} className="service-panel" inert={!active}>
                <div>
                  <div className="service-content">
                    <img src={`${base}images/${id}.webp`} alt={imageAlt} width="1040" height="693" loading="lazy" />
                    <p>{description}</p>
                    <a className="inline-link" href={whatsapp(`Hi AK Enterprises, I'd like to ask about ${enquiry}.`)} target="_blank" rel="noreferrer"><LinkCopy text="Ask on WhatsApp" /><Icon name="external" /></a>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function Visit() {
  return (
    <section className="visit paper-section gutter" aria-labelledby="visit-title" data-paper>
      <div className="heading-row">
        <SectionTitle id="visit-title" text="Plan a visit" />
        <a className="inline-link" href={directions} target="_blank" rel="noreferrer" data-rise><LinkCopy text="Get directions" /><Icon name="external" /></a>
      </div>
      <div className="visit-grid" data-rise>
        <div>
          <p className="eyebrow">Address</p>
          <address>{area}<br />{city}</address>
        </div>
        <div>
          <p className="eyebrow">Opening hours</p>
          <dl className="opening-hours">
            <div><dt>Mon–Sat</dt><dd>9 AM–8 PM</dd></div>
            <div><dt>Sunday</dt><dd>10 AM–8 PM</dd></div>
          </dl>
          <HoursStatus />
        </div>
        <div>
          <p className="eyebrow">Before you come</p>
          <p>Call or send us your vehicle model or inverter details to check stock and fitting.</p>
          <a className="inline-link" href={phoneLink}><LinkCopy text="Call the shop" /><Icon name="external" /></a>
        </div>
      </div>
    </section>
  )
}

function Brands() {
  return (
    <section id="brands" className="brands-section gutter" aria-labelledby="brands-title">
      <div className="heading-row">
        <SectionTitle id="brands-title" text="Brands we stock" />
      </div>
      <ul className="brands">
        {brands.map(([name, category], index) => (
          <li key={name} data-rise style={{ '--enter-delay': `${(index % 4) * 70}ms` } as CSSProperties}>
            <span>{name}</span>
            <span className="eyebrow">{category}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title" data-field>
      <CurrentField footer />
      <div className="contact-lead gutter">
        <SectionTitle id="contact-title" text="Let’s talk power." />
        <p data-rise>Ask us about a replacement, a new installation or what’s in stock.</p>
      </div>
      <div className="contact-body gutter">
        <a className="contact-phone" href={phoneLink} data-type aria-label={`Call ${phone}`}><Words text={phone} /></a>
        <a className="inline-link" href={whatsapp()} target="_blank" rel="noreferrer" data-rise><LinkCopy text="Message on WhatsApp" /><Icon name="external" /></a>
        <div className="contact-details" data-rise>
          <div><p className="eyebrow">The shop</p><address>{area}<br />{city}</address></div>
          <div><p className="eyebrow">Opening hours</p><p>Mon–Sat 9 AM–8 PM<br />Sunday 10 AM–8 PM</p></div>
          <div><p className="eyebrow">Get in touch</p><a href={directions} target="_blank" rel="noreferrer">Get directions <span aria-hidden="true">↗</span></a><a href={phoneLink}>Call the shop <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="footer-end">
          <Logo />
          <small>© {new Date().getFullYear()} AK Enterprises</small>
          <a className="inline-link" href="#home"><LinkCopy text="Back to top" /><Icon name="up" /></a>
        </div>
      </div>
    </footer>
  )
}

type IntroPhase = 'counting' | 'leaving' | 'ready'

export default function App() {
  const root = useRef<HTMLDivElement>(null)
  const [intro, setIntro] = useState<IntroPhase>(() => shouldPlayIntro() ? 'counting' : 'ready')
  const reveal = useCallback(() => {
    setIntro('leaving')
    rememberIntro()
  }, [])
  const finish = useCallback(() => setIntro('ready'), [])

  useEditorialMotion(root)

  useEffect(() => {
    if (intro !== 'counting') return
    document.documentElement.classList.add('intro-active')
    return () => document.documentElement.classList.remove('intro-active')
  }, [intro])

  return (
    <>
      {intro !== 'ready' && <Intro leaving={intro === 'leaving'} reveal={reveal} finish={finish} />}
      <div id="home" className="site" ref={root} data-intro={intro} inert={intro === 'counting'}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <div className="editorial">
            <Products />
            <About />
            <Services />
            <Visit />
            <Brands />
          </div>
        </main>
        <Footer />
      </div>
    </>
  )
}
