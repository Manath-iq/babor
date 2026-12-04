import { useState } from 'react'
import { Icon } from './Icon'
import { directions, ritual, salon, type DirectionId } from './salon'
import { imageUrl, pageUrl, serviceUrl } from './paths'
import { pages } from './pages'

export function Star() {
  return <span className="star" aria-hidden="true" />
}

export function About() {
  return <section id="about" className="about" aria-labelledby="about-title">
    <h2 id="about-title"><Star />О нас</h2>
    <div className="about-copy" data-reveal>
      <p>Салон красоты и&nbsp;бутик профессиональной косметики на&nbsp;Чишмале.</p>
      <p>Косметолог подберёт уход для лица и тела, а в бутике можно выбрать средства для дома. В салоне также работают парикмахеры и мастера ногтевого сервиса.</p>
      <details className="brand-note"><summary>О косметике BABOR</summary>
        <p>История немецкой марки началась в 1956 году. Средства для салонного и домашнего ухода BABOR разрабатывает в собственных лабораториях в Ахене.</p>
        <a href="https://babor-nk.ru/safety">О безопасности продуктов <Icon name="arrow-up-right" /></a>
      </details>
    </div>
    <div className="about-photo photo-window" data-reveal><img src={imageUrl('about-care.webp')} alt="" width="1152" height="864" loading="lazy" /></div>
  </section>
}

export function Services() {
  const [selected, select] = useState<DirectionId | null>('face')
  const [imageId, setImage] = useState<DirectionId>('face')
  const current = directions.find(item => item.id === imageId)!
  return <section className="services section-space" id="services" aria-labelledby="services-title">
    <div className="section-heading-row"><h2 className="section-title" id="services-title" data-reveal>Услуги <em>и цены</em></h2>
       <a className="text-link" href={pageUrl('services')}>Все направления <Icon name="arrow-up-right" /></a></div>
    <div className="service-layout">
      <div className="service-photo photo-window" data-reveal><img key={current.id} className="swap-photo" src={imageUrl(current.image + '.webp')} alt={current.alt} width="1152" height="864" loading="lazy" /></div>
      <div className="direction-list">
        {directions.map(item => {
          const active = selected === item.id
          return <div key={item.id} className="direction" data-active={active}>
            <h3><button aria-expanded={active} aria-controls={'direction-' + item.id}
              onClick={() => { select(active ? null : item.id); if (!active) setImage(item.id) }}>
              {item.name}<span className="plus" aria-hidden="true" />
            </button></h3>
            <div className="direction-body" id={'direction-' + item.id} inert={!active}>
              <div><p>{item.description}</p><a className="text-link" href={serviceUrl(item.id)}>Процедуры и цены <Icon name="arrow-up-right" /></a></div>
            </div>
          </div>
        })}
      </div>
    </div>
  </section>
}

export function Method() {
  const [step, setStep] = useState(0)
  return <section className="method section-space" aria-labelledby="method-title">
    <div className="method-photo photo-window" data-reveal>
      <img src={imageUrl('boutique.webp')} loading="lazy" alt="Стеклянные ампулы с сывороткой на светлом камне" width="1152" height="864" />
    </div>
    <div className="method-copy">
      <h2 className="section-title" id="method-title" data-reveal>Метод <em>BABOR</em></h2>
      <p className="intro">В основе фирменного ухода за лицом — пять этапов. Косметолог подбирает средства индивидуально.</p>
      <div className="step-controls">
        <span className="step-count">Этап {step + 1} из {ritual.length}</span>
        <div>
          <button aria-label="Предыдущий этап" onClick={() => setStep((step + ritual.length - 1) % ritual.length)}><Icon name="arrow-left" /></button>
          <button aria-label="Следующий этап" onClick={() => setStep((step + 1) % ritual.length)}><Icon name="arrow-right" /></button>
        </div>
      </div>
      <div className="step-track" aria-hidden="true"><span style={{ transform: 'translateX(' + step * 100 + '%)' }} /></div>
      <div className="step-text" aria-live="polite" aria-atomic="true">
        <div key={step}><h3>{ritual[step][0]}</h3><p>{ritual[step][1]}</p></div>
      </div>
    </div>
  </section>
}

export function Gift({ onGift }: { onGift: () => void }) {
  return <section className="gift" id="certificate" aria-labelledby="gift-title">
    <div className="gift-copy">
      <Star />
      <h2 className="section-title" id="gift-title" data-reveal>Подарочный <em>сертификат</em></h2>
      <p>Выберите услугу или любую сумму. Сертификатом можно оплатить процедуры в салоне и косметику в бутике BABOR.</p>
      <button className="pill" onClick={onGift}>Заказать сертификат</button>
    </div>
    <div className="gift-photo photo-window"><img src={imageUrl('certificate.webp')} width="1152" height="864" loading="lazy" alt="Подарочный конверт с атласной лентой" /></div>
  </section>
}

export function Contacts() {
  return <section className="contacts section-space" id="contacts" aria-labelledby="contacts-title">
    <div>
      <h2 className="section-title" id="contacts-title" data-reveal>Ждём <em>в гости</em></h2>
      <address><p>{salon.address}<br />{salon.hours}</p>
        <a className="contact-phone" href={salon.tel}>{salon.phone}</a>
        <a href={'mailto:' + salon.email}>{salon.email}</a>
      </address>
      <a className="text-link" href={salon.map}>Открыть на карте <Icon name="arrow-up-right" /></a>
      <div className="social"><a href={salon.telegram}>Telegram</a><a href={salon.vk}>ВКонтакте</a><a href={salon.reviews}>Отзывы в 2ГИС</a><a href={salon.map + 'reviews/'}>Отзывы на Яндексе</a></div>
    </div>
    <div className="contact-photo photo-window" data-reveal><img src={imageUrl('visit.webp')} width="1152" height="864" alt="" loading="lazy" /></div>
  </section>
}

export function Footer() {
  return <footer><div><img src={imageUrl('logo.svg')} alt="BABOR" width="96" height="38" loading="lazy" /><p>ООО «Медицинский центр Бабор»<br />Лицензия ЛО-16-01-007569</p></div>
    <p>Для медицинских процедур имеются противопоказания. Необходима консультация специалиста.</p>
    <div className="footer-links"><nav aria-label="Разделы сайта">{pages.map(page => <a key={page.id} href={pageUrl(page.id)}>{page.name}</a>)}</nav>
      <a href={salon.privacy}>Политика конфиденциальности</a><a href="#home">Наверх <Icon name="arrow-up" /></a></div>
  </footer>
}
