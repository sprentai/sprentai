import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useLang } from '../context/LanguageContext.jsx'
import { navPrimary } from '../data/site.js'
import Logo from './Logo.jsx'

export default function Header() {
  const { tx } = useLang()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const onHero = location.pathname === '/' && !scrolled && !open

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <>
      <header className={`site-header ${onHero ? 'is-hero' : 'is-solid'} ${open ? 'is-open' : ''}`}>
        <div className="site-header__inner">
          <Logo light={onHero} />
          <div className="site-header__actions">
            <button
              className={`menu-toggle ${open ? 'is-open' : ''}`}
              type="button"
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="menu-toggle__label">MENU</span>
              <span className={`menu-btn ${open ? 'is-open' : ''}`}>
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div className={`menu-panel ${open ? 'is-open' : ''}`} hidden={!open}>
        <div className="menu-panel__inner">
          <p className="menu-panel__cta">{tx('cta.trial')}</p>
          <nav>
            <ul>
              {navPrimary.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to}>{tx(item.key)}</NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="menu-panel__links">
            <NavLink to="/flow">{tx('nav.flow')}</NavLink>
            <NavLink to="/contact">{tx('nav.contact')}</NavLink>
            <NavLink to="/download">{tx('nav.download')}</NavLink>
          </div>
        </div>
      </div>
    </>
  )
}
