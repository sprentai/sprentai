import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { navPrimary } from '../data/site.js'

export default function Sitemap() {
  const { tx } = useLang()
  const extra = [
    { to: '/', key: 'nav.home' },
    { to: '/flow', key: 'nav.flow' },
    { to: '/contact', key: 'nav.contact' },
    { to: '/download', key: 'nav.download' },
    { to: '/privacy', key: 'nav.privacy' },
  ]

  return (
    <>
      <PageHero title={tx('page.sitemap')} crumbs={[{ label: tx('page.sitemap') }]} />
      <div className="page-body">
        <div className="wrap">
          <ul className="plain-list">
            {[...extra, ...navPrimary, { to: '/sitemap', key: 'nav.sitemap' }].map((item) => (
              <li key={item.to} style={{ padding: '10px 0', borderBottom: '1px solid var(--line)' }}>
                <Link to={item.to}>{tx(item.key)}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
