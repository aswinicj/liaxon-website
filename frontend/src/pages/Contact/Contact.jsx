import PageHeader from '../../components/PageHeader.jsx'
import Reveal from '../../components/Reveal.jsx'
import ContactForm from '../../components/ContactForm.jsx'
import ContactInfo from '../../components/ContactInfo.jsx'
import MapEmbed from './sections/MapEmbed.jsx'

export default function Contact() {
  return (
    <>
      <PageHeader title="Let's Connect" crumb="Contact Us" subtitle="We'd love to hear from you. Whether you have a question, a partnership idea, or want to know more about our services, we're here to help." />
      <section className="contact page-contact">
        <div className="split">
          <Reveal variant="left"><ContactInfo showHours /></Reveal>
          <Reveal variant="right"><ContactForm id="send" withPhone /></Reveal>
        </div>
      </section>
      <MapEmbed />
    </>
  )
}
