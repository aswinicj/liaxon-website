import Reveal from '../../../components/Reveal.jsx'

export default function Story() {
  return (
    <section className="story">
      <Reveal as="h3" className="h-bar">Our Story</Reveal>
      <Reveal as="p" delay={80}>Most founders are great at their product or service but struggle with the systems behind it: registrations, processes, branding, sales tracking and technology. Liaxon was created to fill that gap. Our team combines hands-on business operations experience with a consulting mindset, offering end-to-end support across company formation, operations, branding and sales.</Reveal>
      <Reveal as="p" className="pull" delay={160}>At Liaxon, we don't just consult. We partner in your journey to success.</Reveal>
    </section>
  )
}
