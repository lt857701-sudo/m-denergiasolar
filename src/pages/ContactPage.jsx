import { useState } from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'

export function ContactPage() {
  const [status, setStatus] = useState('')
  const recipient = import.meta.env.VITE_CONTACT_EMAIL?.trim()

  const handleSubmit = event => {
    event.preventDefault()
    if (!recipient) {
      setStatus('O formulário está validado, mas ainda não tem um endereço de atendimento configurado. Defina VITE_CONTACT_EMAIL para habilitar o envio por e-mail.')
      return
    }
    const formData = new FormData(event.currentTarget)
    const subject = `Solicitação de avaliação — ${formData.get('nome')}`
    const body = [`Nome: ${formData.get('nome')}`, `WhatsApp: ${formData.get('whatsapp')}`, `Cidade: ${formData.get('cidade')}`, `Tipo de projeto: ${formData.get('projeto')}`, `Mensagem: ${formData.get('mensagem') || 'Não informada'}`].join('\n')
    window.location.href = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('Seu aplicativo de e-mail deve abrir com os dados preenchidos. Revise e envie a mensagem por lá.')
  }

  return <div className="page"><div className="shell page-hero"><span className="eyebrow">Contato</span><h1>Conte um pouco sobre o seu projeto.</h1><p>Preencha os dados para preparar uma solicitação de avaliação.</p></div><section className="section"><div className="shell contact-grid"><form className="contact-form" onSubmit={handleSubmit}><label htmlFor="contact-name">Nome<input id="contact-name" name="nome" autoComplete="name" placeholder="Como podemos chamar você?" required /></label><label htmlFor="contact-whatsapp">WhatsApp<input id="contact-whatsapp" name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" required /></label><label htmlFor="contact-city">Cidade<input id="contact-city" name="cidade" autoComplete="address-level2" placeholder="Onde será o projeto?" required /></label><label htmlFor="contact-project">Tipo de projeto<select id="contact-project" name="projeto" defaultValue="" required><option value="" disabled>Selecione uma opção</option><option>Residencial</option><option>Comercial</option><option>Industrial</option><option>Rural</option></select></label><label htmlFor="contact-message">Mensagem<textarea id="contact-message" name="mensagem" placeholder="O que você gostaria de resolver com energia solar?" rows="5" /></label><button className="button" type="submit">Preparar solicitação <ArrowRight size={17} aria-hidden="true" /></button>{status && <p className="contact-status" role="status">{status}</p>}</form><div className="contact-aside"><MessageCircle size={28} aria-hidden="true"/><h2>Sobre o envio</h2><p>Com um endereço de atendimento configurado, o botão prepara uma mensagem no aplicativo de e-mail do seu dispositivo. Você poderá revisar e enviar a solicitação por lá.</p></div></div></section></div>
}
