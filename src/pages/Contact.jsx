import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import { useLang } from '../context/LanguageContext.jsx'
import { company } from '../data/site.js'
import SocialLinks from '../components/SocialLinks.jsx'

export default function Contact() {
  const { tx } = useLang()
  const [sent, setSent] = useState(false)

  function onSubmit(event) {
    event.preventDefault()
    setSent(true)
  }

  return (
    <>
      <PageHero title={tx('page.contact')} crumbs={[{ label: tx('page.contact') }]} />
      <div className="page-body">
        <div className="wrap split">
          <div className="prose">
            <p>
              TEL : <a href={company.phoneHref}>{company.phone}</a>
            </p>
            <p>
              MAIL : <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
            <p>{company.hours}</p>
            <div className="contact-social">
              <p className="eyebrow">{tx('footer.social')}</p>
              <SocialLinks />
            </div>
          </div>
          <form className="form" onSubmit={onSubmit}>
            <label>
              {tx('form.name')}
              <input name="name" required />
            </label>
            <label>
              {tx('form.company')}
              <input name="company" />
            </label>
            <label>
              {tx('form.email')}
              <input type="email" name="email" required />
            </label>
            <label>
              {tx('form.phone')}
              <input name="phone" />
            </label>
            <label>
              {tx('form.type')}
              <select name="type" defaultValue="pilot">
                <option value="pilot">{tx('form.types.pilot')}</option>
                <option value="project">{tx('form.types.project')}</option>
                <option value="recruit">{tx('form.types.recruit')}</option>
                <option value="other">{tx('form.types.other')}</option>
              </select>
            </label>
            <label>
              {tx('form.message')}
              <textarea name="message" required />
            </label>
            <button className="btn orange" type="submit">
              {tx('form.send')}
            </button>
            {sent && <p>{tx('form.sent')}</p>}
          </form>
        </div>
      </div>
    </>
  )
}
