import { Link } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'
import { company } from '../data/site.js'
import Logo from './Logo.jsx'
import SocialLinks from './SocialLinks.jsx'

export default function Footer() {
  const { tx } = useLang()

  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div>
          <Logo light stacked />
          <p className="site-footer__legal">{company.legalName}</p>
          <p>{company.address}</p>
          <p>
            TEL : <a href={company.phoneHref}>{company.phone}</a>
          </p>
          <p>
            MAIL : <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          <div className="site-footer__social">
            <p className="eyebrow">{tx('footer.social')}</p>
            <SocialLinks />
          </div>
        </div>
        <div>
          <p className="eyebrow">{tx('footer.contents')}</p>
          <div className="site-footer__cols">
            <ul>
              <li><Link to="/technology">{tx('nav.technology')}</Link></li>
              <li><Link to="/services">{tx('nav.services')}</Link></li>
              <li><Link to="/movies">{tx('nav.movies')}</Link></li>
              <li><Link to="/cases">{tx('nav.cases')}</Link></li>
              <li><Link to="/domains">{tx('nav.domains')}</Link></li>
            </ul>
            <ul>
              <li><Link to="/company">{tx('nav.company')}</Link></li>
              <li><Link to="/faq">{tx('nav.faq')}</Link></li>
              <li><Link to="/flow">{tx('nav.flow')}</Link></li>
              <li><Link to="/download">{tx('nav.download')}</Link></li>
              <li><Link to="/news">{tx('nav.news')}</Link></li>
              <li><Link to="/column">{tx('nav.column')}</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="site-footer__bottom">
        <div className="site-footer__mini">
          <Link to="/contact">{tx('nav.contact')}</Link>
          <Link to="/download">{tx('nav.download')}</Link>
          <Link to="/privacy">{tx('nav.privacy')}</Link>
          <Link to="/sitemap">{tx('nav.sitemap')}</Link>
        </div>
        <p>©2026 {company.legalName}</p>
      </div>
    </footer>
  )
}
