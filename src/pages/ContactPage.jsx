import { useState } from 'react'
import { ArrowRight, Mail, MapPin, MessageCircle } from 'lucide-react'
import { contactInfo, localLinks } from '../data/site'

export function ContactPage() {
  const [status, setStatus] = useState('')
  const recipient = import.meta.env.VITE_CONTACT_EMAIL?.trim() || contactInfo.email

  const handleSubmit = event => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const subject = `Solicitação de avaliação — ${formData.get('nome')}`
    const body = [`Nome: ${formData.get('nome')}`, `WhatsApp: ${formData.get('whatsapp')}`, `Cidade: ${formData.get('cidade')}`, `Tipo de projeto: ${formData.get('projeto')}`, `Mensagem: ${formData.get('mensagem') || 'Não informada'}`].join('\n')
    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus(`Seu aplicativo de e-mail deve abrir com a mensagem endereçada a ${recipient}. Revise e envie por lá.`)
  }

  return <div className="page">
    <div className="shell page-hero"><span className="eyebrow">Contato</span><h1>Conte um pouco sobre o seu projeto.</h1><p>Fale diretamente com a equipe ou preencha os dados para preparar uma solicitação de avaliação.</p></div>
    <section className="section"><div className="shell contact-grid">
      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="contact-name">Nome<input id="contact-name" name="nome" autoComplete="name" placeholder="Como podemos chamar você?" required /></label>
        <label htmlFor="contact-whatsapp">Seu WhatsApp<input id="contact-whatsapp" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" required /></label>
        <label htmlFor="contact-city">Cidade do projeto<input id="contact-city" name="cidade" autoComplete="address-level2" placeholder="Onde será o projeto?" required /></label>
        <label htmlFor="contact-project">Tipo de projeto<select id="contact-project" name="projeto" defaultValue="" required><option value="" disabled>Selecione uma opção</option><option>Residencial</option><option>Comercial</option><option>Industrial</option><option>Rural</option></select></label>
        <label htmlFor="contact-message">Mensagem<textarea id="contact-message" name="mensagem" placeholder="O que você gostaria de resolver com energia solar?" rows="5" /></label>
        <button className="button" type="submit">Preparar solicitação <ArrowRight size={17} aria-hidden="true" /></button>
        {status && <p className="contact-status" role="status">{status}</p>}
      </form>
      <aside className="contact-aside">
        <span className="eyebrow">Contato direto</span><h2>Fale com a equipe.</h2>
        <div className="contact-direct-links">
          <a href={contactInfo.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden="true"/><span><strong>WhatsApp</strong><small>{contactInfo.phoneDisplay}</small></span></a>
          <a href={contactInfo.phoneLink}><MessageCircle size={18} aria-hidden="true"/><span><strong>Telefone</strong><small>{contactInfo.phoneDisplay}</small></span></a>
          <a href={`mailto:${contactInfo.email}`}><Mail size={18} aria-hidden="true"/><span><strong>E-mail</strong><small>{contactInfo.email}</small></span></a>
        </div>
        <div className="contact-locations"><strong>Áreas de atendimento</strong>{localLinks.map(location => <a key={location.href} href={location.href}><MapPin size={17} aria-hidden="true"/>{location.label}</a>)}</div>
        <p>O formulário prepara a solicitação no aplicativo de e-mail do seu dispositivo para você revisar e enviar.</p>
      </aside>
    </div></section>
  </div>
}
