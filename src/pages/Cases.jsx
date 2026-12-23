import PageHero from '../components/PageHero.jsx'
import { useLang } from '../context/LanguageContext.jsx'

export default function Cases() {
  const { tx } = useLang()

  return (
    <>
      <PageHero title={tx('page.cases')} crumbs={[{ label: tx('page.cases') }]} />
      <div className="page-body">
        <div className="wrap">
          <p className="lead">{tx('cases.body')}</p>
          <article className="case-card" style={{ marginTop: 40 }}>
            <h3>{tx('cases.soon')}</h3>
            <p>{tx('cases.soonSub')}</p>
          </article>
        </div>
      </div>
    </>
  )
}
