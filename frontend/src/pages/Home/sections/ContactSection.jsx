import { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionBadge from '../../../components/SectionBadge.jsx'
import Reveal from '../../../components/Reveal.jsx'
import { Arrow } from '../../../components/Icons.jsx'
import ContactForm from '../../../components/ContactForm.jsx'
import ContactInfo from '../../../components/ContactInfo.jsx'
import { CONTACT_CARDS } from '../../../data/home.js'

export default function ContactSection() {
  const [topic, setTopic] = useState('General Enquiry')
  const pickTopic = (t) => { setTopic(t); document.getElementById('send')?.scrollIntoView({ behavior: 'smooth' }) }
  return (
    <section id="contact" className="contact">
      <Reveal><SectionBadge>Contact Us</SectionBadge></Reveal>
      <Reveal as="h2" className="connect" delay={80}>Let's <em>Connect</em></Reveal>
      <Reveal as="p" className="sub" delay={140}>We'd love to hear from you. Whether you have a question, a partnership idea,<br />or want to know more about our services, we're here to help.</Reveal>

      <div className="cards">
        {CONTACT_CARDS.map((c, i) => {
          const body = (<><span className="ico">{c.icon}</span><b>{c.title}</b><span>{c.text} <Arrow /></span></>)
          return c.to
            ? <Reveal key={c.title} delay={i * 120}><Link to={c.to} className="ccard">{body}</Link></Reveal>
            : <Reveal key={c.title} delay={i * 120}><button className="ccard" onClick={() => pickTopic(c.topic)}>{body}</button></Reveal>
        })}
      </div>

      <div className="split">
        <Reveal variant="left"><ContactInfo /></Reveal>
        <Reveal variant="right"><ContactForm id="send" topic={topic} /></Reveal>
      </div>
    </section>
  )
}
