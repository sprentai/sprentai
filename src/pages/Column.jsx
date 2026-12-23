import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { columnItems } from '../data/site.js'

export default function Column() {
  const { tx } = useLang()

  return (
    <>
      <PageHero title={tx('page.column')} crumbs={[{ label: tx('page.column') }]} />
      <div className="page-body">
        <div className="wrap column-list">
          {columnItems.map((item) => (
            <Link className="column-row" to={`/column/${item.slug}`} key={item.slug}>
              <time>{item.date}</time>
              <span className="chip">{item.tags[0]}</span>
              <strong>{item.title}</strong>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}

export function ColumnDetail() {
  const { slug } = useParams()
  const { tx } = useLang()
  const item = columnItems.find((entry) => entry.slug === slug)

  if (!item) {
    return (
      <div className="page-body">
        <div className="wrap">
          <p>{tx('notFound')}</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <PageHero
        title={item.title}
        crumbs={[{ label: tx('page.column'), to: '/column' }, { label: item.title }]}
      />
      <div className="page-body">
        <div className="wrap prose">
          <p className="eyebrow">{item.date}</p>
          <p>{item.excerpt}</p>
          <p>
            This article is a public explainer. Client names and project figures are published only with permission.
          </p>
          <Link className="btn" to="/column">
            {tx('backList')}
          </Link>
        </div>
      </div>
    </>
  )
}
