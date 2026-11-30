import Person from '../../../components/Person.jsx'
import Reveal from '../../../components/Reveal.jsx'
import { LEADERS, TEAM } from '../../../data/about.js'

export default function People() {
  return (
    <section className="people">
      <Reveal as="h3" className="h-bar center">Leadership</Reveal>
      <div className="pgrid three">{LEADERS.map((p, i) => (<Reveal key={p.name} variant="zoom" delay={i * 120}><Person {...p} /></Reveal>))}</div>
      <Reveal as="h3" className="h-bar center" style={{ marginTop: 60 }}>Our Core Team</Reveal>
      <div className="pgrid four">{TEAM.map((p, i) => (<Reveal key={p.name} variant="zoom" delay={i * 110}><Person {...p} /></Reveal>))}</div>
    </section>
  )
}
