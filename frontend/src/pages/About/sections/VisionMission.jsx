import { Check } from '../../../components/Icons.jsx'
import Reveal from '../../../components/Reveal.jsx'
import { MISSION } from '../../../data/about.js'

export default function VisionMission() {
  return (
    <section className="vm">
      <Reveal as="article" variant="zoom" className="blob v1">
        <h4>Our Vision</h4>
        <p>To be a trusted global partner in driving innovation, business growth and sustainable impact, creating a better future for businesses and communities.</p>
      </Reveal>
      <article className="vm-mission">
        <Reveal as="h4">Our Mission</Reveal>
        <ul>{MISSION.map((m, i) => (<Reveal as="li" variant="right" key={m} delay={i * 110}><Check />{m}</Reveal>))}</ul>
        <Reveal as="p" className="note-s" delay={450}>We also work to empower aspiring professionals through industry-oriented internship and talent development programs.</Reveal>
      </article>
    </section>
  )
}
