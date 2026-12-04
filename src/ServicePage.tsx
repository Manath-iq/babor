import { directions, procedures, salon, type DirectionId } from './salon'
import { homeUrl, imageUrl, pageUrl, serviceUrl } from './paths'
import { PriceList } from './PriceList'
import { Icon } from './Icon'

export function ServicePage({ id, onBook }: { id: DirectionId, onBook: () => void }) {
  const direction = directions.find(item => item.id === id)!
  const groups = [...new Set(procedures[id].map(row => row.group))]

  return <>
    <section className="service-intro" aria-labelledby="service-title">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <a href={homeUrl}>Главная</a><span aria-hidden="true">/</span>
        <a href={pageUrl('services')}>Услуги</a><span aria-hidden="true">/</span>
        <span aria-current="page">{direction.name}</span>
      </nav>
      <div className="service-intro-grid">
        <div className="service-intro-copy">
          <h1 id="service-title">{direction.name}</h1>
          <p>{direction.description}</p>
          <div className="service-actions">
            <button className="pill dark-pill" onClick={onBook}>Записаться</button>
            <a className="text-link" href="#prices">Смотреть цены <Icon name="arrow-down" /></a>
          </div>
        </div>
        <div className="service-intro-photo photo-window">
          <img src={imageUrl(direction.image + '.webp')} alt={direction.alt} width="1152" height="864" fetchPriority="high" />
        </div>
      </div>
    </section>
    <section className="service-prices section-space" id="prices" aria-labelledby="prices-title">
      <div className="price-intro">
        <h2 className="section-title" id="prices-title">Процедуры <em>и цены</em></h2>
        <p>Цены по данным салона. Уточните стоимость, длительность и свободное время у администратора.</p>
        <a className="text-link" href={salon.tel}>{salon.phone}</a>
        <button className="text-link price-help" onClick={onBook}>Помочь с выбором процедуры</button>
        {groups.length > 1 && <nav className="price-index" aria-label="Категории прайса">
          {groups.map((group, index) => <a key={group} href={`#price-${id}-${index}`}>{group}</a>)}
        </nav>}
        <p className="price-source-note">Названия процедур ведут к подробному описанию на сайте салона babor-nk.ru.</p>
      </div>
      <PriceList id={id} />
    </section>
    <section className="service-booking section-space" aria-labelledby="booking-title">
      <div data-reveal>
        <h2 className="section-title" id="booking-title">Запись <em>в BABOR</em></h2>
        <p>Позвоните или напишите администратору, чтобы выбрать процедуру и время. Для медицинских процедур необходима консультация специалиста.</p>
      </div>
      <button className="pill dark-pill" onClick={onBook}>Записаться</button>
    </section>
    <section className="related-services section-space" aria-labelledby="related-title">
      <h2 id="related-title">Другие направления</h2>
      <nav aria-label="Другие услуги">
        {directions.filter(item => item.id !== id).map(item =>
          <a key={item.id} href={serviceUrl(item.id)}>{item.name}<Icon name="arrow-up-right" /></a>)}
      </nav>
    </section>
  </>
}
