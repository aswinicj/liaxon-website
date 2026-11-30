import { Link } from 'react-router-dom'
import { Arrow } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function CtaBand({ title, text, to = '/contact', label = 'Contact Us' }) {
  return (
    <section className="visit">
      <Reveal variant="zoom" className="touch wide">
        <h4>{title}</h4>
        <p>{text}</p>
        <Link to={to} className="btn outline sm plain">{label} <Arrow /></Link>
      </Reveal>
    </section>
  )
}
