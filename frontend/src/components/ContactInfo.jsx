import { COMPANY } from '../data/company.js'

export default function ContactInfo({ showHours = false }) {
  return (
    <aside className="touch">
      <h4>Get in Touch</h4>
      <p className="small">Our team is always ready to assist you.<br />Reach out to us through any of the options below.</p>
      <h5>Email Us</h5><a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a><hr />
      <h5>Call Us</h5><a href={COMPANY.phoneLink}>{COMPANY.phone}</a>
      <hr className="r" />
      <h5>Our Office</h5><b>{COMPANY.name} {COMPANY.address}</b>
      {showHours && (<><h5>Office Hours</h5><p className="small">{COMPANY.hours[0]}<br />{COMPANY.hours[1]}</p></>)}
    </aside>
  )
}
