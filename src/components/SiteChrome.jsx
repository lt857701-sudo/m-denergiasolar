import { useEffect, useState } from 'react'
import { ArrowRight, Menu, MessageCircle, X } from 'lucide-react'
import { navItems } from '../data/site'
import { go } from '../lib/navigation'

export function SiteHeader() {
  const [path, setPath] = useState(window.location.pathname)
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => { const onPop = () => setPath(window.location.pathname); window.addEventListener('popstate', onPop); return () => window.removeEventListener('popstate', onPop) }, [])
  useEffect(() => { document.documentElement.dataset.theme = 'light'; localStorage.removeItem('md-theme') }, [])
  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = event => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        document.getElementById('site-menu-trigger')?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])
  const navigate = (event, href) => {
    event.preventDefault(); setMenuOpen(false)
    if (href.includes('#')) {
      const [route, hash] = href.split('#')
      if (route && route !== window.location.pathname) { go(route || '/'); setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 50) }
      else document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
    } else { go(href); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  }
  return <header className="site-header"><div className="shell header-inner">
    <a href="/" onClick={event => navigate(event, '/')} className="brand"><img src="/assets/logo-160.webp" alt="M&D Energia Solar" /><span>M&D <b>Energia Solar</b></span></a>
    <nav id="site-navigation" className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Navegação principal">{navItems.map(item => <a key={item.href} href={item.href} onClick={event => navigate(event, item.href)} className={path === item.href ? 'active' : ''} aria-current={path === item.href ? 'page' : undefined}>{item.label}</a>)}<a href="/contato" onClick={event => navigate(event, '/contato')} className="nav-cta">Solicitar avaliação <ArrowRight size={16} aria-hidden="true" /></a></nav>
    <div className="header-actions"><button id="site-menu-trigger" className="icon-button menu-trigger" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="site-navigation">{menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}</button></div>
  </div></header>
}

export function SiteFooter() {
  const navigate = (event, href) => { event.preventDefault(); go(href); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return <footer className="site-footer"><div className="shell footer-grid"><div><a href="/" onClick={event => navigate(event, '/')} className="brand footer-brand"><img src="/assets/logo-160.webp" alt="" /><span>M&D <b>Energia Solar</b></span></a><p>Energia solar planejada para a sua realidade.</p></div><div><strong>Navegação</strong>{navItems.slice(0, 4).map(item => <a key={item.href} href={item.href} onClick={event => navigate(event, item.href)}>{item.label}</a>)}</div><div><strong>Fale com a equipe</strong><span className="footer-contact-note"><MessageCircle size={15}/> Atendimento por formulário</span><a href="/contato" onClick={event => navigate(event, '/contato')}>Solicitar avaliação</a></div></div><div className="shell footer-bottom"><span>© {new Date().getFullYear()} M&D Energia Solar</span><span>Projetos com clareza, técnica e cuidado.</span></div></footer>
}
