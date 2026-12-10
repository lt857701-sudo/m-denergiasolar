import { Button } from '../components/ui'

export function ProjectsPage() {
  return <div className="page"><div className="shell page-hero"><span className="eyebrow">Projetos</span><h1>Experiência aplicada em cada detalhe.</h1><p>Conheça os contextos que orientam nossas decisões de engenharia.</p></div><section className="section"><div className="shell project-feature"><img src="/assets/equipe-tecnico.jpg" alt="Instalação de painel solar em telhado"/><div><span className="eyebrow">Nossa forma de trabalhar</span><h2>Clareza antes, durante e depois da instalação.</h2><p>Mapeamos o consumo, dimensionamos com critério e acompanhamos a implantação com responsabilidade. O resultado é um sistema que faz sentido no papel e na sua rotina.</p><Button href="/contato">Iniciar conversa</Button></div></div></section></div>
}
