import { solutions } from '../data/site'
import { Button, SectionTitle } from '../components/ui'

const solutionClass = title => `solution-card solution-card-${title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-')}`

export function SolutionsPage() {
  return <div className="page"><div className="shell page-hero"><span className="eyebrow">Soluções</span><h1>Energia solar para diferentes realidades.</h1><p>Projetos sob medida para residências, negócios, indústrias e propriedades rurais.</p></div><section className="section"><div className="shell"><SectionTitle eyebrow="Tipos de imóvel" title="Soluções para cada perfil de uso" text="Conheça as opções de projeto para diferentes imóveis e rotinas de consumo."/><div className="solution-grid solution-grid-large">{solutions.map(item => <article className={solutionClass(item.title)} key={item.title}><img src={item.image} alt={`Instalação solar para imóvel ${item.title.toLowerCase()}`} /><div><h3>{item.title}</h3><p>{item.text}</p><Button href="/contato" secondary>Conversar</Button></div></article>)}</div></div></section></div>
}
