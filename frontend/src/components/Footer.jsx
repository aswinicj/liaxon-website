import { Link } from 'react-router-dom'
import { COMPANY } from '../data/company.js'
import { FOOTER_COMPANY, FOOTER_SERVICES } from '../data/navigation.js'

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-grid">
        <div>
          <h5>Liaxon Consulting</h5>
          <p>{COMPANY.tagline}</p>
          <p className="dim">A business and startup consulting firm based in Tholayavattam, Kanyakumari District, Tamil Nadu.</p>
          <p className="social"><a href={COMPANY.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={COMPANY.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
        </div>
        <div><h5>Company</h5>{FOOTER_COMPANY.map((l) => (<Link key={l.label} to={l.to}>{l.label}</Link>))}</div>
        <div><h5>Services</h5>{FOOTER_SERVICES.map((s) => (<Link key={s.label} to={s.to}>{s.label}</Link>))}</div>
        <div>
          <h5>Contact Us</h5>
          <a href={COMPANY.phoneLink}>{COMPANY.phone}</a>
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          <p className="dim">{COMPANY.name} {COMPANY.address}</p>
          <h5>Office Hours</h5>
          <p className="dim">{COMPANY.hours[0]}<br />{COMPANY.hours[1]}</p>
        </div>
      </div>
      <p className="copy">©{new Date().getFullYear()} {COMPANY.name} All rights reserved.</p>
    </footer>
  )
}
