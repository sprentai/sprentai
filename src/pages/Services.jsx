import PageHero from '../components/PageHero.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { services } from '../data/site.js'

export default function Services() {
  const { tx } = useLang()

  return (
    <>
      <PageHero title={tx('page.services')} crumbs={[{ label: tx('page.services') }]} />
      <div className="page-body">
        <div className="wrap">
          <p className="lead">{tx('products.body')}</p>
          <div className="service-grid" style={{ marginTop: 40 }}>
            {services.map((item, index) => (
              <article className="service-card" key={item.slug} id={item.slug}>
                <div className={`thumb t${index + 2}`} />
                <div className="card-body">
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
          <section className="block">
            <h2>How delivery is structured</h2>
            <p className="lead">
              Delivery is designed as one line from labeling through evaluation, software, and operating improvement.
            </p>
          </section>
        </div>
      </div>
    </>
  )
}
