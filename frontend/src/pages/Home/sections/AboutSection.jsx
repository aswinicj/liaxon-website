import { Link } from 'react-router-dom'
import aboutImg from '../../../assets/about.jpg'
import { Arrow, Check } from '../../../components/Icons.jsx'
import Reveal from '../../../components/Reveal.jsx'
import { ABOUT_POINTS } from '../../../data/home.js'

export default function AboutSection() {
  return (
    <section id="about" className="about">
      <Reveal variant="left" className="about-img"><img src={aboutImg} alt="Liaxon team member" /></Reveal>
      <div className="about-text">
        <Reveal as="h2">About Liaxon Consulting</Reveal>
        <Reveal as="h3" delay={80}>Empowering businesses. Building systems. Transforming futures.</Reveal>
        <Reveal as="p" delay={160}>Liaxon Consulting Private Limited is a dynamic consulting firm dedicated to empowering organizations, entrepreneurs and individuals to reach their full potential. Based in Tholayavattam, Kanyakumari District, Tamil Nadu, we were built to bridge the gap between academic learning and real-world corporate execution.</Reveal>
        <ul>{ABOUT_POINTS.map((x, i) => (<Reveal as="li" key={x} variant="right" delay={220 + i * 110}><Check />{x}</Reveal>))}</ul>
        <Reveal className="btns" delay={560}>
          <Link to="/contact" className="btn solid sm plain">Contact Me</Link>
          <Link to="/about" className="btn outline sm plain">Our Story <Arrow /></Link>
        </Reveal>
      </div>
    </section>
  )
}
