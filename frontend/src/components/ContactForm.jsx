import { useEffect, useState } from 'react'
import { Arrow } from './Icons.jsx'
import { sendContact } from '../services/api.js'

export default function ContactForm({ id, topic = 'General Enquiry', withPhone = false, title = 'Send Us a Message', intro = "Fill out the form below and we'll get back to you as soon as possible." }) {
  const empty = { name: '', email: '', phone: '', message: '', topic }
  const [form, setForm] = useState(empty)
  const [state, setState] = useState({ status: 'idle', msg: '', errors: {} })
  useEffect(() => { setForm((f) => ({ ...f, topic })) }, [topic])
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const { errors } = state

  const submit = async (e) => {
    e.preventDefault()
    setState({ status: 'sending', msg: '', errors: {} })
    try {
      const data = await sendContact(form)
      if (data.ok) { setState({ status: 'ok', msg: data.message, errors: {} }); setForm({ ...empty, topic: form.topic }) }
      else setState({ status: 'error', msg: 'Please fix the highlighted fields.', errors: data.errors || {} })
    } catch {
      setState({ status: 'error', msg: 'Could not reach the server. Please try again.', errors: {} })
    }
  }

  return (
    <form id={id} className="send" onSubmit={submit} noValidate>
      <span className="bar" />
      <h3>{title}</h3>
      <p className="small">{intro}</p>
      <div className="row">
        <div><input placeholder="Your Name" value={form.name} onChange={set('name')} className={errors.name ? 'err' : ''} />{errors.name && <small>{errors.name}</small>}</div>
        <div><input type="email" placeholder="Your Email" value={form.email} onChange={set('email')} className={errors.email ? 'err' : ''} />{errors.email && <small>{errors.email}</small>}</div>
      </div>
      {withPhone && <div className="row one"><div><input type="tel" placeholder="Your Phone (optional)" value={form.phone} onChange={set('phone')} /></div></div>}
      <textarea rows="3" placeholder="Your Message" value={form.message} onChange={set('message')} className={errors.message ? 'err' : ''} />
      {errors.message && <small>{errors.message}</small>}
      <button className="btn solid sm" disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Sending…' : 'Send Message'} <span className="circ sm"><Arrow /></span></button>
      {state.msg && <p className={`note ${state.status}`} role="status">{state.msg}</p>}
    </form>
  )
}
