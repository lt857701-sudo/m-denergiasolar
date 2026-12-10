import { useEffect, useState } from 'react'
import { Layout } from '../components/Layout'
import { SeoHead } from '../components/SeoHead'
import { SiteSchema } from '../components/SiteSchema'
import { AboutPage } from '../pages/AboutPage'
import { ContactPage } from '../pages/ContactPage'
import { HomePage } from '../pages/HomePage'
import { LocalPage } from '../pages/LocalPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { ProjectsPage } from '../pages/ProjectsPage'
import { SimulatorPage } from '../pages/SimulatorPage'
import { SolutionsPage } from '../pages/SolutionsPage'

const localRoutes = new Set(['/energia-solar-campos-novos-sc', '/energia-solar-nova-alvorada-do-sul-ms'])

export function App() {
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => { const onPop = () => setPath(window.location.pathname); window.addEventListener('popstate', onPop); return () => window.removeEventListener('popstate', onPop) }, [])
  const page = path === '/' ? <HomePage />
    : path === '/solucoes' ? <SolutionsPage />
      : path === '/projetos' ? <ProjectsPage />
        : path === '/sobre' ? <AboutPage />
          : path === '/contato' ? <ContactPage />
            : path === '/simulador' ? <SimulatorPage />
              : localRoutes.has(path) ? <LocalPage path={path} />
                : <NotFoundPage />
  return <><SeoHead path={path} /><SiteSchema /><Layout>{page}</Layout></>
}
