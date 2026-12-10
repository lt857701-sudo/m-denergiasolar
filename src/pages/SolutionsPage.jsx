import { solutions } from '../data/site'
import { Button } from '../components/ui'

export function SolutionsPage() {
  return <div className="page"><div className="shell page-hero"><span className="eyebrow">Soluções</span><h1>Energia solar para diferentes realidades.</h1><p>Projetos sob medida para residências, negócios, indústrias e propriedades rurais.</p></div><section className="section"><div className="shell solution-grid solution-grid-large">{solutions.map(item => <article className="solution-card" key={item.title}><img src={item.image} alt={item.title}/><div><h3>{item.title}</h3><p>{item.text}</p><Button href="/contato" secondary>Conversar</Button></div></article>)}</div></section></div>
}
