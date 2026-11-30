import SectionBadge from '../../../components/SectionBadge.jsx'
import Reveal from '../../../components/Reveal.jsx'
import { VALUES } from '../../../data/about.js'

export default function Values() {
  return (
    <section className="values">
      <Reveal><SectionBadge>Our Values</SectionBadge></Reveal>
      <div className="vgrid">
        {VALUES.map((v, i) => (<Reveal key={v.title} delay={i * 110} className="vcard"><b>{v.title}</b><span>{v.text}</span></Reveal>))}
      </div>
    </section>
  )
}
