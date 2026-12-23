import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import { useLang } from '../context/LanguageContext.jsx'

export default function Download() {
  const { tx } = useLang()
  const [sent, setSent] = useState(false)

  return (
    <>
      <PageHero title={tx('page.download')} crumbs={[{ label: tx('page.download') }]} />
      <div className="page-body">
        <div className="wrap">
          <p className="lead">{tx('download.lead')}</p>
          <form
            className="form"
            style={{ marginTop: 32 }}
            onSubmit={(event) => {
              event.preventDefault()
              setSent(true)
            }}
          >
            <label>
              {tx('form.name')}
              <input name="name" required />
            </label>
            <label>
              {tx('form.company')}
              <input name="company" required />
            </label>
            <label>
              {tx('form.email')}
              <input type="email" name="email" required />
            </label>
            <button className="btn orange" type="submit">
              {tx('nav.download')}
            </button>
            {sent && <p>{tx('form.sent')}</p>}
          </form>
        </div>
      </div>
    </>
  )
}
