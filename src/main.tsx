import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/golos-text/cyrillic-400.css'
import '@fontsource/golos-text/latin-400.css'
import '@fontsource/cormorant-garamond/cyrillic-400-italic.css'
import '@fontsource/cormorant-garamond/latin-400-italic.css'
import '@fontsource/cormorant-garamond/cyrillic-500.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import { About, Contacts, Footer, Gift, Method, Services, Star } from './Sections'
import { SalonDialog, type Panel } from './SalonDialog'
import './styles.css'
import './sections.css'

const navLinks = [['about','О нас'],['services','Услуги'],['certificate','Сертификаты'],['contacts','Контакты']]

function Header() {
  const menu = useRef<HTMLDivElement>(null)
  const links = navLinks.map(([id, name]) => <a key={id} href={'#' + id} onClick={() => menu.current?.hidePopover()}>{name}</a>)
  return <header className="header">
    <a className="brand" href="#home" aria-label="BABOR — на главную"><img src="./images/logo.svg" alt="BABOR" /></a>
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
      <img src="./images/body.webp" alt="" /><img src="./images/face.webp" alt="" />
    </div>
    <img className="portrait" src="./images/portrait.webp" width="2105" height="747" fetchPriority="high" alt="" />
    <div className="hero-action">
      <p>Уход за лицом и телом<br />в Нижнекамске</p>
      <button className="pill" onClick={onBook}>Записаться</button>
    </div>
  </section>
}

function App() {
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
    main.current.querySelectorAll('[data-reveal]').forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [])
  const onBook = () => setPanel({ kind: 'booking' })
  return <div id="home">
    <Header />
    <main ref={main}>
      <Hero onBook={onBook} />
      <About /><Services onPrices={id => setPanel({ kind: 'prices', id })} />
      <Method /><Gift onGift={() => setPanel({ kind: 'gift' })} /><Contacts />
    </main>
    <Footer />
    {panel && <SalonDialog panel={panel} onBook={onBook} onClose={() => setPanel(null)} />}
  </div>
}
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
