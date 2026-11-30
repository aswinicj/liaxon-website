import { Link } from 'react-router-dom'
import { Arrow, Check } from '../../../components/Icons.jsx'
import Reveal from '../../../components/Reveal.jsx'
import { SOLUTIONS } from '../../../data/solutions.js'

export default function ServiceList() {
  return (
    <section className="svc-list">
      {SOLUTIONS.map((s, i) => (
        <div key={s.slug} id={s.slug} className={`svc-row ${i % 2 ? 'rev' : ''}`}>
          <Reveal as="article" variant={i % 2 ? 'right' : 'left'} className={`blob b${i % 3}`}>
            <h4>{s.title}</h4>
            <p>{s.summary}</p>
          </Reveal>
          <Reveal variant={i % 2 ? 'left' : 'right'} delay={120} className="svc-body">
            <h3>{s.title}</h3>
            <ul>{s.points.map((p) => (<li key={p}><Check />{p}</li>))}</ul>
            <Link to="/contact" className="btn solid sm plain">Talk to us <Arrow /></Link>
          </Reveal>
        </div>
      ))}
    </section>
  )
}
