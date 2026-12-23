import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'

export default function NotFound() {
  const { tx } = useLang()

  return (
    <div className="page-hero">
      <div className="wrap">
        <h1>{tx('notFound')}</h1>
        <p style={{ marginTop: 24 }}>
          <Link className="btn" to="/">
            {tx('notFound.back')}
          </Link>
        </p>
      </div>
    </div>
  )
}
