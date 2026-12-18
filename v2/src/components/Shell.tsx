import { useState } from 'react'
import { Button } from 'react-aria-components'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ContactMenu, Logo, ThemeSwitch } from './HeaderControls'

// Four items in the header plus the "Let's work together" pill; the rest stay in the footer.
const main = [
  { label: 'Work', to: '/work' },
  { label: 'How I lead', to: '/lead' },
  { label: 'Field Notes', to: '/notes' },
  { label: 'About', to: '/about' },
]
const foot = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'How I lead', to: '/lead' },
  { label: 'Workbench', to: '/workbench' },
  { label: 'Field Notes', to: '/notes' },
  { label: 'Toolkit', to: '/toolkit' },
  { label: 'Path', to: '/path' },
  { label: 'About', to: '/about' },
  { label: 'Work with me', to: '/work-with-me' },
]

export function Header() {
  const { pathname } = useLocation()
  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" to="/" aria-label="Ramamoorthy Kumar, home">
          <Logo />
        </Link>
        <div className="top-tools">
          <nav aria-label="Main">
            <ul>
              {main.map((i) => (
                <li key={i.label}>
                  <NavLink to={i.to} aria-current={pathname === i.to || pathname.startsWith(i.to + '/') ? 'page' : undefined}>
                    {i.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <ContactMenu />
          <ThemeSwitch />
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  const [status, setStatus] = useState('')
  const email = 'ramuxer@gmail.com'
  const copy = () => {
    const fallback = () => setStatus('Select the address and press Ctrl+C or Cmd+C to copy')
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(email).then(() => setStatus('Copied'), fallback)
    else fallback()
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>If the software is hard and the trust matters, let&rsquo;s talk.</h2>
        <p className="fine max-w-[60ch]">
          Open to design leadership roles, advisory work with teams building AI-native B2B products, and conversations about compliance UX.
        </p>
        <div className="contact">
          <span className="email">{email}</span>
          <Button className="btn ghost" onPress={copy}>
            Copy email
          </Button>
          <a className="btn ghost" href="https://www.linkedin.com/in/ramuxer/" target="_blank" rel="noopener">
            LinkedIn
          </a>
          <Link className="btn ghost" to="/about#resume">
            Résumé
          </Link>
          <span className="copied" role="status" aria-live="polite">
            {status}
          </span>
        </div>
        <ul className="foot-nav">
          {foot.map((i) => (
            <li key={i.label}><Link to={i.to}>{i.label}</Link></li>
          ))}
        </ul>
        <p className="fine">Ramamoorthy Kumar · Chennai, India · Every number on this site is labelled by how it was verified.</p>
      </div>
    </footer>
  )
}
