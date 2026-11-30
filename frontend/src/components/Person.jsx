import SafeImg from './SafeImg.jsx'

const slug = (n) => n.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '')

/* Photo order: your own file in public/team/<slug>.webp|jpg  ->  original website photo  ->  initials */
export default function Person({ name, role, photo }) {
  const initials = name.split(' ').slice(0, 2).map((w) => w[0]).join('')
  const srcs = [`/team/${slug(name)}.webp`, photo, `/team/${slug(name)}.jpg`].filter(Boolean)
  return (
    <figure className="person">
      <div className="avatar">
        <SafeImg srcs={srcs} alt={`${name}, ${role}`} fallback={<span>{initials}</span>} />
      </div>
      <figcaption><b>{name}</b><span>{role}</span></figcaption>
    </figure>
  )
}
