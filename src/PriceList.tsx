import { procedures, type DirectionId } from './salon'

export function PriceList({ id }: { id: DirectionId }) {
  const rows = procedures[id]
  const groups = [...new Set(rows.map(row => row.group))]

  return <div className="price-groups">
    {groups.map((group, index) => <section key={group} className="price-group">
      <h3 id={`price-${id}-${index}`} tabIndex={-1}>{group}</h3>
      <ul>{rows.filter(row => row.group === group).map(row =>
        <li key={row.source + row.name}>
          <div>
            <a href={'https://babor-nk.ru/' + row.source} aria-label={'Описание процедуры «' + row.name + '» на сайте салона'}>{row.name}</a>
            {row.time && <small>{row.time}</small>}
          </div>
          <span>{row.price}</span>
        </li>)}</ul>
    </section>)}
  </div>
}
