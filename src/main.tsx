import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { flushSync } from 'react-dom'
import '@fontsource/golos-text/cyrillic-400.css'
import '@fontsource/golos-text/latin-400.css'
import '@fontsource/cormorant-garamond/cyrillic-400-italic.css'
import '@fontsource/cormorant-garamond/latin-400-italic.css'
import '@fontsource/cormorant-garamond/cyrillic-500.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import { About, Contacts, Footer, Gift, Method, Services, Star } from './Sections'
import { SalonDialog, type Panel } from './SalonDialog'
import { ServicePage } from './ServicePage'
import { ContentPage } from './ContentPage'
import { pages } from './pages'
import { directions } from './salon'
import { homeUrl, imageUrl, pageUrl, serviceUrl } from './paths'
import './styles.css'
import './sections.css'
import './service-page.css'

function Header() {
  const menu = useRef<HTMLDivElement>(null)
  const path = window.location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
  const links = pages.map(({id, name}) => <a key={id} href={pageUrl(id)}
    aria-current={path === pageUrl(id) ? 'page' : undefined}
    data-active={path.startsWith(pageUrl(id))}
    onClick={() => menu.current?.hidePopover?.()}>{name}</a>)
  return <header className="header">
    <a className="brand" href={homeUrl} aria-label="BABOR — на главную"><img src={imageUrl('logo.svg')} alt="BABOR" /></a>
    <nav className="desktop-nav" aria-label="Основная навигация">{links}</nav>
    <button className="menu-toggle" popoverTarget="mobile-menu" aria-label="Меню"><span /><span /></button>
    <div ref={menu} className="mobile-menu" id="mobile-menu" popover="auto">
      <nav aria-label="Мобильная навигация">{links}</nav>
    </div>
  </header>
}

function Hero({ onBook }: { onBook: () => void }) {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="backdrop" />
    <div className="hero-heading">
      <h1 id="hero-title"><span className="title-line"><span>Институт</span></span>{' '}<em className="title-line"><span>красоты</span></em></h1>
      <div className="specialties"><Star /><p>косметология<br />уход за лицом<br />эстетика тела</p></div>
    </div>
    <div className="thumbnails" aria-hidden="true">
      <img src={imageUrl('body.webp')} alt="" /><img src={imageUrl('face.webp')} alt="" />
    </div>
    <img className="portrait" src={imageUrl('portrait.webp')} width="2105" height="747" fetchPriority="high" alt="" />
    <div className="hero-action">
      <p>Уход за лицом и телом<br />в Нижнекамске</p>
      <button className="pill" onClick={onBook}>Записаться</button>
    </div>
  </section>
}

function App() {
  const path = window.location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
  const direction = directions.find(item => path === serviceUrl(item.id))
  const page = pages.find(item => path === pageUrl(item.id))
  const [panel, setPanel] = useState<Panel | null>(null)
  const main = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!main.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: .12 })
    const elements = main.current.querySelectorAll<HTMLElement>('[data-reveal]')
    elements.forEach(node => {
      // Only arm offscreen content; initial content and restored scroll stay visible.
      if (node.getBoundingClientRect().top >= window.innerHeight) node.classList.add('reveal-pending')
      observer.observe(node)
    })
    return () => {
      observer.disconnect()
      elements.forEach(node => node.classList.remove('reveal-pending', 'in-view'))
    }
  }, [])
  useEffect(() => {
    if (direction) document.title = `${direction.name} — услуги и цены | BABOR Нижнекамск`
    if (page) document.title = `${page.name} | BABOR Нижнекамск`
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
  }, [direction, page])
  const onBook = () => setPanel({ kind: 'booking' })
  return <div id="home">
    <a className="skip-link" href="#main-content">Перейти к содержимому</a>
    <Header />
    <main ref={main} id="main-content">
      {direction ? <ServicePage id={direction.id} onBook={onBook} /> : page ?
        <ContentPage id={page.id} onBook={onBook} onGift={() => setPanel({ kind: 'gift' })} /> : <>
      <Hero onBook={onBook} />
      <About /><Services />
      <Method /><Gift onGift={() => setPanel({ kind: 'gift' })} /><Contacts />
      </>}
    </main>
    <Footer />
    {panel && <SalonDialog panel={panel} onClose={() => setPanel(null)} />}
  </div>
}
// Commit the above-the-fold DOM before the render-blocking entry module finishes.
flushSync(() => createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>))
