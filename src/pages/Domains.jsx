import PageHero from '../components/PageHero.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { domains } from '../data/site.js'

export default function Domains() {
  const { tx } = useLang()

  return (
    <>
      <PageHero title={tx('page.domains')} crumbs={[{ label: tx('page.domains') }]} />
      <div className="page-body">
        <div className="wrap">
          <p className="lead">{tx('domains.lead')}</p>
          <div className="domain-grid" style={{ marginTop: 40 }}>
            {domains.map((item, index) => (
              <article className={`domain-card${index === 0 ? ' domain-card--visual' : ''}${index === 1 ? ' domain-card--visual-2' : ''}${index === 2 ? ' domain-card--visual-3' : ''}${index === 3 ? ' domain-card--visual-4' : ''}`} key={item.slug} id={item.slug}>
                <div className={`thumb t${index + 1}${index === 0 ? ' thumb--visual' : ''}${index === 1 ? ' thumb--visual-2' : ''}${index === 2 ? ' thumb--visual-3' : ''}${index === 3 ? ' thumb--visual-4' : ''}`} />
                <div className="card-body">
                  <p className="en">{item.label}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
