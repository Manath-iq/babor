import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/golos-text/cyrillic-400.css'
import '@fontsource/golos-text/latin-400.css'
import '@fontsource/cormorant-garamond/cyrillic-400-italic.css'
import { salon } from './salon'
import './styles.css'

type Panel = 'services' | 'booking' | 'contacts'
type PanelAction = { openPanel: (panel: Panel) => void }

function Star() {
  return <span className="star" aria-hidden="true" />
}

function Header({ openPanel }: PanelAction) {
  const menu = useRef<HTMLDivElement>(null)
  const closeMenu = () => menu.current?.hidePopover()
  const links = <>
    <a href="#about" onClick={closeMenu}>О нас</a>
    <button onClick={() => { closeMenu(); openPanel('services') }}>Услуги</button>
    <a href={salon.certificates}>Сертификаты</a>
    <button onClick={() => { closeMenu(); openPanel('contacts') }}>Контакты</button>
  </>
  return <header className="header">
    <a className="brand" href="#home" aria-label="BABOR — на главную"><img src="./images/logo.svg" alt="BABOR" /></a>
    <nav className="desktop-nav" aria-label="Основная навигация">{links}</nav>
    <button className="menu-toggle" popoverTarget="mobile-menu" aria-label="Меню"><span /><span /></button>
    <div ref={menu} className="mobile-menu" id="mobile-menu" popover="auto">
      <nav aria-label="Мобильная навигация">{links}</nav>
    </div>
  </header>
}

function Hero({ openPanel }: PanelAction) {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="backdrop" />
    <div className="hero-heading">
      <h1 id="hero-title">Институт <em>красоты</em></h1>
      <div className="specialties"><Star /><p>косметология<br />уход за лицом<br />эстетика тела</p></div>
    </div>
    <div className="thumbnails" aria-hidden="true">
      <img src="./images/body.webp" alt="" /><img src="./images/face.webp" alt="" />
    </div>
    <img className="portrait" src="./images/portrait.webp" width="2105" height="747" fetchPriority="high" alt="" />
    <div className="hero-action">
      <p>Уход за лицом и телом<br />на косметике BABOR</p>
      <button className="pill" onClick={() => openPanel('booking')}>Записаться</button>
    </div>
  </section>
}

function SalonPanel({ panel, onClose }: { panel: Panel, onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => { element.close() }
  }, [])
  return <dialog ref={dialog} className="panel" aria-labelledby="panel-title" onCancel={onClose}
    onClick={event => { if (event.target === dialog.current) onClose() }}>
    <div className="panel-inner">
      <button className="close" aria-label="Закрыть" onClick={onClose}>×</button>
      <Star />
      <h2 id="panel-title">{panel === 'services' ? 'Услуги' : panel === 'contacts' ? 'Контакты' : 'Запись в BABOR'}</h2>
      {panel === 'services' ? <div className="service-list">
        {salon.services.map(([name, url]) => <a href={url} key={url}>{name}<span aria-hidden="true">↗</span></a>)}
      </div> : <>
        <p className="address">{salon.address}<br />{salon.hours}</p>
        <a className="phone" href={salon.tel}>{salon.phone}</a>
        <div className="contact-links"><a href={salon.telegram}>Написать в Telegram ↗</a>
          {panel === 'contacts' && <a href={salon.contacts}>Как добраться ↗</a>}
        </div>
      </>}
    </div>
  </dialog>
}

function App() {
  const [panel, setPanel] = useState<Panel | null>(null)
  return <div id="home">
    <Header openPanel={setPanel} />
    <main>
      <Hero openPanel={setPanel} />
      <section id="about" className="about" aria-labelledby="about-title">
        <div><h2 id="about-title"><Star />О нас</h2>
          <p>В нашем салоне в Нижнекамске мы объединили косметологию, уход за телом, парикмахерский зал и ногтевой сервис.</p>
        </div>
        <img src="./images/face.webp" width="660" height="440" loading="lazy" alt="Уход за кожей лица" />
      </section>
    </main>
    {panel && <SalonPanel panel={panel} onClose={() => setPanel(null)} />}
  </div>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
