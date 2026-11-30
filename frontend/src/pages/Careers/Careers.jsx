import PageHeader from '../../components/PageHeader.jsx'
import Reveal from '../../components/Reveal.jsx'
import ContactForm from '../../components/ContactForm.jsx'
import { CAREER_PATHS } from '../../data/careers.js'

export default function Careers() {
  return (
    <>
      <PageHeader title="Careers at Liaxon" subtitle="Explore career opportunities and join our growing team." />
      <section className="careers">
        <div className="vgrid three">
          {CAREER_PATHS.map((c, i) => (
            <Reveal key={c.title} delay={i * 120} className="vcard"><b>{c.title}</b><span>{c.text}</span></Reveal>
          ))}
        </div>
      </section>
      <section className="contact page-contact">
        <Reveal variant="zoom" className="apply">
          <ContactForm id="apply" topic="Careers & Recruitment" withPhone title="Apply or Enquire" intro="Tell us about yourself and the role or internship you are interested in. Mention your skills and attach links to your work or resume in the message." />
        </Reveal>
      </section>
    </>
  )
}
