import { ArrowRight } from 'lucide-react'
import { go } from '../lib/navigation'

export function Button({ children, href = '/contato', secondary = false }) {
  return <a className={`button ${secondary ? 'button-secondary' : ''}`} href={href} onClick={event => {
    if (href.startsWith('/')) {
      event.preventDefault()
      go(href)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }}>{children}<ArrowRight size={17} /></a>
}

export function SectionTitle({ eyebrow, title, text }) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}
