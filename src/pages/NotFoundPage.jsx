import { Button } from '../components/ui'

export function NotFoundPage() {
  return <div className="page not-found-page"><div className="shell page-hero"><span className="eyebrow">Página não encontrada</span><h1>Esse caminho não existe.</h1><p>Volte à página inicial para continuar navegando pelo site.</p><Button href="/">Voltar ao início</Button></div></div>
}
