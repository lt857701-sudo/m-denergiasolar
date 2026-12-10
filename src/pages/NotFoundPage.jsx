import { Button } from '../components/ui'

export function NotFoundPage() {
  return <div className="page"><div className="shell page-hero"><span className="eyebrow">Página não encontrada</span><h1>Esse caminho não existe.</h1><p>Volte para a página inicial ou fale com a equipe M&D sobre o seu projeto.</p><Button href="/">Voltar ao início</Button></div></div>
}
