import { Check, MapPin } from 'lucide-react'
import { Button, SectionTitle } from '../components/ui'
import { FAQSection } from '../components/FAQSection'

const localContent = {
  '/energia-solar-campos-novos-sc': {
    city: 'Campos Novos-SC',
    title: 'Energia solar em Campos Novos-SC',
    intro: 'Projetos fotovoltaicos para casas, empresas e propriedades rurais de Campos Novos, com avaliação do consumo, do imóvel e do objetivo de cada cliente.',
    detail: 'A primeira conversa ajuda a entender como a energia é usada no imóvel e quais informações precisam entrar no dimensionamento. A equipe pode avaliar a conta de energia, a localização e as condições da instalação antes de indicar um caminho.',
    image: '/assets/residencial.jpg'
  },
  '/energia-solar-nova-alvorada-do-sul-ms': {
    city: 'Nova Alvorada do Sul-MS',
    title: 'Energia solar em Nova Alvorada do Sul-MS',
    intro: 'Soluções fotovoltaicas para residências, negócios e propriedades de Nova Alvorada do Sul, partindo do consumo e da rotina de cada imóvel.',
    detail: 'Um projeto bem dimensionado começa com dados reais. A M&D organiza as informações do imóvel, avalia o perfil de consumo e apresenta uma proposta compatível com a necessidade que será atendida.',
    image: '/assets/rural.jpg'
  }
}

export function LocalPage({ path }) {
  const content = localContent[path] || localContent['/energia-solar-campos-novos-sc']
  const faqs = [
    { question: `A M&D faz avaliação de energia solar em ${content.city}?`, answer: `A página apresenta atendimento da M&D em ${content.city}. Envie os dados do imóvel para confirmar o escopo do seu projeto e os próximos passos.` },
    { question: 'Quais imóveis podem receber uma proposta?', answer: 'A avaliação pode considerar imóveis residenciais, comerciais, industriais e rurais, conforme a estrutura, o consumo e o objetivo do cliente.' },
    { question: 'A estimativa da calculadora substitui a visita técnica?', answer: 'Não. A calculadora orienta a primeira conversa. A proposta depende da análise técnica do imóvel e das informações de consumo.' }
  ]
  return <div className="page local-page"><div className="shell page-hero local-hero"><span className="eyebrow"><MapPin size={14}/> Atendimento regional</span><h1>{content.title}</h1><p>{content.intro}</p><div className="hero-actions"><Button href="/contato">Solicitar avaliação</Button><Button href="/simulador" secondary>Simular economia</Button></div></div><section className="section"><div className="shell local-feature"><img src={content.image} alt={`Energia solar para imóvel em ${content.city}`} /><div><SectionTitle eyebrow="Projeto a partir da realidade" title="A decisão começa com as informações certas" text={content.detail}/><div className="check-list"><span><Check size={18}/> Análise do consumo</span><span><Check size={18}/> Dimensionamento conforme o imóvel</span><span><Check size={18}/> Orientação sobre os próximos passos</span></div></div></div></section><section className="section section-muted"><div className="shell"><SectionTitle eyebrow="Soluções" title="Para diferentes tipos de uso" text={`A M&D pode avaliar soluções para diferentes perfis de imóvel em ${content.city}.`}/><div className="local-solution-list"><article><strong>Residencial</strong><p>Para casas que buscam produzir a própria energia de acordo com seu consumo.</p></article><article><strong>Comercial</strong><p>Para negócios que precisam entender o impacto da energia na operação.</p></article><article><strong>Rural</strong><p>Para propriedades que usam energia em produção, bombeamento ou expansão.</p></article></div></div></section><FAQSection items={faqs} local/><section className="section cta-section"><div className="shell cta-card"><div><span className="eyebrow">Próximo passo em {content.city}</span><h2>Conte como é o seu imóvel.</h2><p>Com essas informações, a equipe consegue orientar a avaliação inicial.</p></div><Button href="/contato">Falar com a equipe</Button></div></section></div>
}
