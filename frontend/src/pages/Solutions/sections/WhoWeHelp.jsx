import SectionBadge from '../../../components/SectionBadge.jsx'
import Reveal from '../../../components/Reveal.jsx'
import { WHO_WE_HELP } from '../../../data/solutions.js'

export default function WhoWeHelp() {
  return (
    <section className="who">
      <Reveal><SectionBadge>Who We Help</SectionBadge></Reveal>
      <div className="vgrid three">
        {WHO_WE_HELP.map((w, i) => (<Reveal key={w} delay={i * 110} className="vcard center"><b>{w}</b></Reveal>))}
      </div>
    </section>
  )
}
