import { SOLUTIONS } from './solutions.js'

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/#services' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
]
export const FOOTER_COMPANY = [
  { label: 'Home', to: '/' }, { label: 'About Us', to: '/about' }, { label: 'Solutions', to: '/solutions' },
  { label: 'Careers', to: '/careers' }, { label: 'Contact Us', to: '/contact' },
]
export const FOOTER_SERVICES = SOLUTIONS.map((s) => ({ label: s.title, to: `/solutions#${s.slug}` }))
