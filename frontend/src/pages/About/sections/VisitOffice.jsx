import { Link } from 'react-router-dom'
import { Arrow } from '../../../components/Icons.jsx'
import Reveal from '../../../components/Reveal.jsx'
import { COMPANY } from '../../../data/company.js'

export default function VisitOffice() {
  return (
    <section className="visit">
      <Reveal variant="zoom" className="touch wide">
        <h4>Visit Our Office</h4>
        <p>{COMPANY.address}</p>
        <Link to="/contact" className="btn outline sm plain">Contact Us <Arrow /></Link>
      </Reveal>
    </section>
  )
}
