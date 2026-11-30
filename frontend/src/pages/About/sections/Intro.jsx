import aboutImg from '../../../assets/about.jpg'
import Reveal from '../../../components/Reveal.jsx'
import SafeImg from '../../../components/SafeImg.jsx'
import { FOUNDER_PHOTO } from '../../../data/about.js'

export default function Intro() {
  return (
    <section className="about intro">
      <Reveal variant="left" className="about-img founder">
        <SafeImg srcs={['/team/founder.webp', FOUNDER_PHOTO, aboutImg]} alt="Riya Max M, Founder of Liaxon Consulting, speaking at an event" />
      </Reveal>
      <div className="about-text">
        <Reveal as="p">Liaxon Consulting Private Limited is a dynamic consulting firm dedicated to empowering organizations, entrepreneurs and individuals to reach their full potential. Based in Tholayavattam, Kanyakumari District, Tamil Nadu, we were built to bridge the gap between academic learning and real-world corporate execution.</Reveal>
        <Reveal as="p" delay={120}>We work with early-stage founders and growing businesses to bring structure, strategy and sustainable systems to their operations, turning classroom knowledge into corporate excellence.</Reveal>
      </div>
    </section>
  )
}
