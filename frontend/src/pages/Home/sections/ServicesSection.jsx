import { Link } from 'react-router-dom'
import { Arrow, Chevron } from '../../../components/Icons.jsx'
import Reveal from '../../../components/Reveal.jsx'
import { SOLUTIONS } from '../../../data/solutions.js'

export default function ServicesSection() {
  return (
    <section id="services" className="services">
      <Reveal as="h2">Business Consulting and Support<br />Services in Kanyakumari, Tamil Nadu</Reveal>
      <Reveal as="p" className="lead" delay={100}>From your first registration to your next stage of growth,<br />Liaxon provides everything a business needs under one roof.</Reveal>
      <div className="blobs">
        {SOLUTIONS.slice(0, 3).map((s, i) => (
          <Reveal as="article" variant="zoom" key={s.slug} delay={i * 140} className={`blob b${i}`}>
            <h4>{s.title}</h4><p>{s.summary}</p>
            <Link className="learn" to={`/solutions#${s.slug}`}>Learn more <Chevron /></Link>
          </Reveal>
        ))}
      </div>
      <Reveal delay={200}><Link to="/solutions" className="btn solid sm plain all-link">View all solutions <Arrow /></Link></Reveal>
    </section>
  )
}
