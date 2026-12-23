import PageHero from '../components/PageHero.jsx'
import { useLang } from '../context/LanguageContext.jsx'

export default function Privacy() {
  const { tx } = useLang()

  return (
    <>
      <PageHero title={tx('page.privacy')} crumbs={[{ label: tx('page.privacy') }]} />
      <div className="page-body">
        <div className="wrap prose">
          <p>{tx('privacy.body')}</p>
        </div>
      </div>
    </>
  )
}
