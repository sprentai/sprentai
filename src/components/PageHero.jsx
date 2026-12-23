import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'

export default function PageHero({ title, crumbs = [] }) {
  const { tx } = useLang()

  return (
    <section className="page-hero">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">{tx('nav.home')}</Link>
          {crumbs.map((crumb) => (
            <span key={crumb.label}>
              <span>/</span>
              {crumb.to ? <Link to={crumb.to}>{crumb.label}</Link> : crumb.label}
            </span>
          ))}
        </nav>
        <h1>{title}</h1>
      </div>
    </section>
  )
}
