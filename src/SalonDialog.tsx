import { useEffect, useRef } from 'react'
import { directions, procedures, salon, type DirectionId } from './salon'
import { Star } from './Sections'

export type Panel = { kind: 'booking' | 'gift' } | { kind: 'prices', id: DirectionId }

function PriceList({ id }: { id: DirectionId }) {
  const rows = procedures[id]
  const groups = [...new Set(rows.map(row => row.group))]
  return <div className="price-groups">
    {groups.map(group => <section key={group} className="price-group">
      <h3>{group}</h3>
      <ul>{rows.filter(row => row.group === group).map(row =>
        <li key={row.source + row.name}>
          <div><a href={'https://babor-nk.ru/' + row.source} aria-label={'Описание процедуры «' + row.name + '» на сайте салона'}>{row.name}</a>
            {row.time && <small>{row.time}</small>}</div>
          <span>{row.price}</span>
        </li>)}</ul>
    </section>)}
  </div>
}

export function SalonDialog({ panel, onClose, onBook }: { panel: Panel, onClose: () => void, onBook: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    const element = dialog.current!
    element.showModal()
    return () => element.close()
  }, [])
  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [panel])
  const isPrices = panel.kind === 'prices'
  return <dialog ref={dialog} className={'panel' + (isPrices ? ' price-dialog' : '')} aria-labelledby="panel-title" onCancel={onClose}
    onClick={event => { if (event.target === dialog.current) onClose() }}>
    <div className="panel-inner">
      <button className="close" aria-label="Закрыть" onClick={onClose}>×</button><Star />
      <h2 id="panel-title" ref={heading} tabIndex={-1}>{panel.kind === 'prices' ? directions.find(item => item.id === panel.id)!.name : panel.kind === 'gift' ? 'Заказать сертификат' : 'Запись в BABOR'}</h2>
      {panel.kind === 'prices' ? <>
        <p className="price-note">Цены по данным салона. Уточните стоимость и свободное время при записи.</p>
        <PriceList id={panel.id} /><button className="pill dark-pill" onClick={onBook}>Записаться</button>
      </> : <>
        {panel.kind === 'gift' && <p className="gift-note">Позвоните или напишите администратору, чтобы выбрать сумму или услугу и договориться о получении.</p>}
        <p className="address">{salon.address}<br />{salon.hours}</p>
        <a className="phone" href={salon.tel}>{salon.phone}</a>
        <div className="contact-links"><a href={salon.telegram}>Написать в Telegram ↗</a></div>
      </>}
    </div>
  </dialog>
}
