import { useEffect, useState } from 'react'
import heroImg from '../../../assets/hero.jpg'
import { Arrow } from '../../../components/Icons.jsx'
import { scrollToId } from '../../../utils/scroll.js'

export default function Hero() {
  const [slide, setSlide] = useState(0)
  useEffect(() => { const i = setInterval(() => setSlide((s) => (s + 1) % 3), 4500); return () => clearInterval(i) }, [])
  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <span className="tag">Innovate • Consult • Transform</span>
        <h1>Driving Digital<br />Transformation<br /><em>Together</em></h1>
        <p>Smart Consulting. Innovative Solutions.<br />A Growth Partner for Your Business.</p>
        <div className="btns">
          <button className="btn solid" onClick={() => scrollToId('services')}>Explore Our Services <Arrow /></button>
          <button className="btn outline" onClick={() => scrollToId('about')}>Know More</button>
        </div>
        <div className="dots">
          {[0, 1, 2].map((i) => (<i key={i} className={slide === i ? 'on' : ''} onClick={() => setSlide(i)} />))}
        </div>
      </div>
      <svg className="chev" width="46" height="46" viewBox="0 0 46 46" fill="none" stroke="#1c1a6e" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 6l17 17L6 40M24 6l17 17-17 17" /></svg>
      <div className="hero-img">
        <svg className="swirl" viewBox="0 0 90 110" fill="none" stroke="#1c1a6e" strokeWidth="1.6"><path pathLength="1" d="M50 4C20 10 18 40 40 38c20-2 6-26-12-14C14 34 30 78 80 82M80 82l-12-8M80 82l-10 10" /></svg>
        <div className="frame"><img src={heroImg} alt="Liaxon consultant" /></div>
        <div className="vdots"><i /><i /><i /><i className="on" /><i /></div>
      </div>
    </section>
  )
}
