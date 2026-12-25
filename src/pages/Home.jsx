import { Link } from 'react-router-dom'
import AboutUsSlider from '../components/AboutUsSlider.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { columnItems, domains, newsItems, services } from '../data/site.js'

export default function Home() {
  const { tx } = useLang()

  return (
    <>
      <section className="hero">
        <div className="hero__scene">
          <img
            className="hero__banner"
            src="/hero-banner.png"
            alt=""
            width="1672"
            height="941"
          />
        </div>
        <div className="wrap hero__copy">
          <h1>{tx('hero.kicker')}</h1>
          <div className="hero__row">
            <div className="hero__jp">
              <div>{tx('hero.line1')}</div>
              <div>{tx('hero.line2')}</div>
              <p className="eyebrow light">{tx('hero.en')}</p>
            </div>
            <p className="hero__with">
              <em>with Training</em>
            </p>
          </div>
          <p className="hero__sub">{tx('hero.sub')}</p>
        </div>
      </section>

      <section className="about">
        <div className="about__visual-frame">
          <img
            className="about__visual"
            src="/about-visual.png"
            alt=""
            width="1217"
            height="1292"
          />
          <div className="about__lead">
            <h2>
              {tx('about.title1')}
              <br />
              {tx('about.title2')}
            </h2>
            <p className="about__sub">
              Innovation Begins <em>with Training</em>
            </p>
          </div>
        </div>
        <div className="about__copy">
          {['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8', 'p9'].map((key) => (
            <p key={key}>{tx(`about.${key}`)}</p>
          ))}
        </div>
      </section>

      <section className="section cream">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{tx('strength.label')}</p>
            <h2>{tx('strength.title')}</h2>
          </div>
          <div className="strength-intro">
            <h3>{tx('strength.head')}</h3>
            <p className="lead">{tx('strength.lead')}</p>
          </div>
          <div className="strength-list">
            <article className="strength-card">
              <div className="num">01</div>
              <div>
                <h3>{tx('strength.1.title')}</h3>
                <p>{tx('strength.1.body')}</p>
                <ul>
                  <li>{tx('strength.1.b1')}</li>
                  <li>{tx('strength.1.b2')}</li>
                  <li>{tx('strength.1.b3')}</li>
                </ul>
                <Link className="btn" to="/technology">
                  {tx('strength.1.link')}
                </Link>
              </div>
            </article>
            <article className="strength-card">
              <div className="num">02</div>
              <div>
                <h3>{tx('strength.2.title')}</h3>
                <p>{tx('strength.2.body')}</p>
                <p>{tx('strength.2.body2')}</p>
              </div>
            </article>
            <article className="strength-card">
              <div className="num">03</div>
              <div>
                <h3>{tx('strength.3.title')}</h3>
                <p>{tx('strength.3.body')}</p>
                <p>{tx('strength.3.body2')}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section numbers">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{tx('numbers.label')}</p>
            <h2>{tx('numbers.title')}</h2>
            <p className="lead">{tx('numbers.lead')}</p>
          </div>
          <div className="number-grid">
            {[1, 2, 3, 4].map((n) => (
              <article
                className={`number-card${n === 1 ? ' number-card--visual' : ''}${n === 2 ? ' number-card--visual-2' : ''}${n === 3 ? ' number-card--visual-3' : ''}${n === 4 ? ' number-card--visual-4' : ''}`}
                key={n}
              >
                <span>
                  （0{n}） {tx(`numbers.${n}.en`)}
                </span>
                <strong>
                  {tx(`numbers.${n}.value`)}
                  <em>{tx(`numbers.${n}.unit`)}</em>
                </strong>
              </article>
            ))}
          </div>
          <p className="note">{tx('numbers.note')}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{tx('business.label')}</p>
            <h2>{tx('business.title')}</h2>
            <p className="lead">{tx('business.lead')}</p>
          </div>
          <div className="business-grid">
            {[1, 2, 3, 4].map((n) => (
              <article className={`biz-card${n === 1 ? ' biz-card--visual' : ''}${n === 2 ? ' biz-card--visual-2' : ''}${n === 3 ? ' biz-card--visual-3' : ''}${n === 4 ? ' biz-card--visual-4' : ''}`} key={n}>
                <p className="kicker">0{n}</p>
                <p className="en">{tx(`business.${n}.kicker`)}</p>
                <h3>{tx(`business.${n}.title`)}</h3>
                <p>{tx(`business.${n}.body`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cream cases-section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{tx('cases.label')}</p>
            <h2>{tx('cases.title')}</h2>
            <p className="lead">{tx('cases.body')}</p>
            <Link className="btn" to="/cases">
              {tx('cases.more')}
            </Link>
          </div>
          <article className="case-card">
            <h3>{tx('cases.soon')}</h3>
            <p>{tx('cases.soonSub')}</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{tx('domains.label')}</p>
            <h2>{tx('domains.title')}</h2>
            <p className="lead">{tx('domains.lead')}</p>
          </div>
          <div className="domain-grid">
            {domains.map((item, index) => (
              <Link className={`domain-card${index === 0 ? ' domain-card--visual' : ''}${index === 1 ? ' domain-card--visual-2' : ''}${index === 2 ? ' domain-card--visual-3' : ''}${index === 3 ? ' domain-card--visual-4' : ''}`} to="/domains" key={item.slug}>
                <div className={`thumb t${index + 1}${index === 0 ? ' thumb--visual' : ''}${index === 1 ? ' thumb--visual-2' : ''}${index === 2 ? ' thumb--visual-3' : ''}${index === 3 ? ' thumb--visual-4' : ''}`} />
                <div className="card-body">
                  <p className="en">{item.label}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{tx('products.label')}</p>
            <h2>{tx('products.title')}</h2>
            <h3>{tx('products.head')}</h3>
            <p className="lead">{tx('products.body')}</p>
            <Link className="btn" to="/services">
              {tx('products.more')}
            </Link>
          </div>
          <div className="service-grid">
            {services.map((item, index) => (
              <Link className={`service-card${index === 0 ? ' service-card--visual' : ''}${index === 1 ? ' service-card--visual-2' : ''}${index === 2 ? ' service-card--visual-3' : ''}${index === 3 ? ' service-card--visual-4' : ''}`} to="/services" key={item.slug}>
                <div className={`thumb t${index + 2}${index === 0 ? ' thumb--service' : ''}${index === 1 ? ' thumb--service-2' : ''}${index === 2 ? ' thumb--service-3' : ''}${index === 3 ? ' thumb--service-4' : ''}`} />
                <div className="card-body">
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap banner-grid">
          <Link className="banner-card banner-card--company" to="/company">
            <p className="eyebrow light">{tx('companyBanner.kicker')}</p>
            <h2>{tx('companyBanner.title')}</h2>
          </Link>
          <Link className="banner-card banner-card--faq" to="/faq">
            <p className="eyebrow light">{tx('faqBanner.kicker')}</p>
            <h2>{tx('faqBanner.title')}</h2>
          </Link>
        </div>
      </section>

      <section className="section cream">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{tx('news.label')}</p>
            <h2>{tx('news.title')}</h2>
          </div>
          <div className="news-list">
            {newsItems.slice(0, 3).map((item) => (
              <Link className="news-row" to={`/news/${item.slug}`} key={item.slug}>
                <time>{item.date}</time>
                <span className="chip">{item.category}</span>
                <strong>{item.title}</strong>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 24 }}>
            <Link className="btn" to="/news">
              {tx('news.more')}
            </Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{tx('column.label')}</p>
            <h2>{tx('column.title')}</h2>
          </div>
          <div className="column-list">
            {columnItems.slice(0, 4).map((item) => (
              <Link className="column-row" to={`/column/${item.slug}`} key={item.slug}>
                <time>{item.date}</time>
                <span className="chip">{item.tags[0]}</span>
                <strong>{item.title}</strong>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: 24 }}>
            <Link className="btn" to="/column">
              {tx('column.more')}
            </Link>
          </p>
        </div>
      </section>

      <section className="section cream team-section">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{tx('team.label')}</p>
            <h2>{tx('team.title')}</h2>
            <p className="lead">{tx('team.lead')}</p>
          </div>
          <AboutUsSlider />
        </div>
      </section>
    </>
  )
}
