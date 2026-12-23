import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { newsItems } from '../data/site.js'

export default function News() {
  const { tx } = useLang()

  return (
    <>
      <PageHero title={tx('page.news')} crumbs={[{ label: tx('page.news') }]} />
      <div className="page-body">
        <div className="wrap news-list">
          {newsItems.map((item) => (
            <Link className="news-row" to={`/news/${item.slug}`} key={item.slug}>
              <time>{item.date}</time>
              <span className="chip">{item.category}</span>
              <strong>{item.title}</strong>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}

export function NewsDetail() {
  const { slug } = useParams()
  const { tx } = useLang()
  const item = newsItems.find((entry) => entry.slug === slug)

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
        crumbs={[{ label: tx('page.news'), to: '/news' }, { label: item.title }]}
      />
      <div className="page-body">
        <div className="wrap prose">
          <p className="eyebrow">{item.date}</p>
          <p>{item.body}</p>
          <Link className="btn" to="/news">
            {tx('backList')}
          </Link>
        </div>
      </div>
    </>
  )
}
