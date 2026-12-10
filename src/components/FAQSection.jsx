import { useEffect } from 'react'
import { SectionTitle } from './ui'

export const faqs = [
  { question: 'A M&D atende residências e empresas?', answer: 'Sim. A avaliação pode considerar imóveis residenciais, comerciais, industriais e rurais, de acordo com a estrutura e o objetivo do projeto.' },
  { question: 'O que preciso enviar para começar uma avaliação?', answer: 'A conta de energia, a cidade do imóvel e algumas informações sobre o tipo de uso já ajudam a orientar a primeira conversa.' },
  { question: 'A calculadora informa o projeto definitivo?', answer: 'Não. A calculadora apresenta uma estimativa inicial. O dimensionamento final depende do consumo, da localização, do telhado, da estrutura e da solução escolhida.' },
  { question: 'Em quais cidades a M&D trabalha?', answer: 'O site apresenta atendimento em Campos Novos-SC e Nova Alvorada do Sul-MS. Outras localidades devem ser confirmadas pela equipe antes do envio de uma proposta.' }
]

export function FAQSection({ items = faqs, local = false }) {
  useEffect(() => {
    const scriptId = local ? 'md-faq-jsonld-local' : 'md-faq-jsonld'
    document.getElementById(scriptId)?.remove()
    const script = document.createElement('script')
    script.id = scriptId
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(item => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) })
    document.head.appendChild(script)
    return () => script.remove()
  }, [items, local])

  return <section className="section faq-section" id="faq"><div className="shell"><SectionTitle eyebrow="Dúvidas frequentes" title="Informação clara antes de decidir" text="Veja as respostas para as perguntas que costumam aparecer no início de um projeto solar."/><div className="faq-grid">{items.map(item => <details className="faq-item" key={item.question}><summary><span>{item.question}</span></summary><p>{item.answer}</p></details>)}</div></div></section>
}
