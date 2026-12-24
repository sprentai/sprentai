import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'

export default function ContactBand() {
  const { tx } = useLang()

  return (
    <section className="contact-band">
      <div className="wrap">
        <p className="eyebrow light">{tx('contact.label')}</p>
        <h2>{tx('contact.title')}</h2>
        <p className="contact-band__head">{tx('contact.head')}</p>
        <div className="contact-band__copy">
          <p>{tx('contact.p1')}</p>
          <p>{tx('contact.p2')}</p>
          <p>{tx('contact.p3')}</p>
        </div>
        <div className="contact-band__actions">
          <Link to="/flow" className="cta-card cta-card--flow">
            <span>Flow</span>
            <strong>{tx('nav.flow')}</strong>
          </Link>
          <Link to="/contact" className="cta-card cta-card--contact">
            <span>Contact</span>
            <strong>{tx('nav.contact')}</strong>
          </Link>
          <Link to="/download" className="cta-card cta-card--download">
            <span>Download</span>
            <strong>{tx('nav.download')}</strong>
          </Link>
        </div>
      </div>
    </section>
  )
}
