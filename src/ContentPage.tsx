import { About, Contacts, Gift, Method } from './Sections'
import { Icon } from './Icon'
import { directions, salon } from './salon'
import { pages, type PageId } from './pages'
import { homeUrl, imageUrl, pageUrl, serviceUrl } from './paths'

export function ContentPage({ id, onBook, onGift }: { id: PageId, onBook: () => void, onGift: () => void }) {
  const page = pages.find(item => item.id === id)!
  return <div className={'content-page page-' + id}>
    <div className="page-heading">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <a href={homeUrl}>Главная</a><span aria-hidden="true">/</span><span aria-current="page">{page.name}</span>
      </nav>
      <h1>{page.name}</h1>
      <p>{id === 'services' ? 'Выберите направление — внутри процедуры, длительность и стоимость.' : page.description}</p>
      {id === 'services' && <nav className="catalog-index" aria-label="Быстрый выбор направления">
        {directions.map(item => <a key={item.id} href={serviceUrl(item.id)}>{item.name}</a>)}
      </nav>}
    </div>
    {id === 'services' && <section className="service-catalog section-space" aria-label="Направления услуг">
      {directions.map(item => <a className="catalog-item" key={item.id} href={serviceUrl(item.id)}>
        <div className="photo-window"><img src={imageUrl(item.image + '.webp')} alt={item.alt} width="1152" height="864" loading="lazy" /></div>
        <div className="catalog-title"><h2>{item.name}</h2><Icon name="arrow-up-right" /></div>
        <p>{item.description}</p><span className="text-link">Процедуры и цены</span>
      </a>)}
    </section>}
    {id === 'services' && <div className="catalog-help section-space"><p>Не знаете, какую процедуру выбрать?</p>
      <button className="text-link" onClick={onBook}>Спросить администратора</button></div>}
    {id === 'about' && <><About /><Method />
      <section className="page-next section-space"><h2 className="section-title">Найдите <em>свой уход</em></h2>
        <a className="pill dark-pill" href={pageUrl('services')}>Выбрать услугу</a></section>
    </>}
    {id === 'certificate' && <><Gift onGift={onGift} />
      <section className="certificate-details section-space" aria-labelledby="certificate-details-title">
        <h2 className="section-title" id="certificate-details-title">Как <em>подарить</em></h2>
        <ol><li><h3>Выберите подарок</h3><p>Сертификат можно оформить на услугу или любую сумму.</p></li>
          <li><h3>Свяжитесь с салоном</h3><p>Администратор расскажет об оформлении, оплате и получении сертификата.</p></li>
          <li><h3>Уточните условия</h3><p>Перед покупкой уточните срок действия и правила использования.</p></li></ol>
        <button className="pill dark-pill" onClick={onGift}>Заказать сертификат</button>
      </section>
    </>}
    {id === 'contacts' && <><Contacts />
      <section className="page-next section-space"><div><h2 className="section-title">Выберите <em>удобное время</em></h2>
        <p>Позвоните или напишите администратору — он поможет с выбором услуги и записью.</p></div>
        <button className="pill dark-pill" onClick={onBook}>Записаться</button></section>
      <section className="contact-details section-space" aria-label="Информация о салоне"><p>ООО «Медицинский центр Бабор» · Лицензия ЛО-16-01-007569</p>
        <a className="text-link" href={salon.privacy}>Политика конфиденциальности <Icon name="arrow-up-right" /></a></section>
    </>}
  </div>
}
