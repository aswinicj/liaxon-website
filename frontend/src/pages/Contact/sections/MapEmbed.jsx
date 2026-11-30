import Reveal from '../../../components/Reveal.jsx'
import { COMPANY } from '../../../data/company.js'

export default function MapEmbed() {
  const q = encodeURIComponent('Aalumoodu Junction, Tholayavattam, Kanyakumari, Tamil Nadu 629171')
  return (
    <section className="map">
      <Reveal as="h3" className="h-bar center">Visit Our Office</Reveal>
      <Reveal as="p" className="map-addr" delay={80}>{COMPANY.address}</Reveal>
      <Reveal variant="zoom" delay={120} className="map-frame">
        <iframe title="Liaxon Consulting office location" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${q}&output=embed`} />
      </Reveal>
    </section>
  )
}
