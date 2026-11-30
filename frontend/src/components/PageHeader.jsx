import { Link } from 'react-router-dom'

export default function PageHeader({ title, subtitle, crumb }) {
  return (
    <section className="page-head">
      <p className="crumb"><Link to="/">Home</Link> / {crumb || title}</p>
      <h1>{title}</h1>
      {subtitle && <h2>{subtitle}</h2>}
    </section>
  )
}
