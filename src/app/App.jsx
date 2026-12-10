import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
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
gsap.registerPlugin(ScrollTrigger, useGSAP)

const revealSelector = [
  '.hero-image',
  '.page-hero > *',
  '.section-title > *',
  '.solution-card',
  '.why-grid > *',
  '.step',
  '.project-preview-grid > *',
  '.project-feature > *',
  '.local-feature > *',
  '.local-solution-list > *',
  '.faq-item',
  '.about-grid > *',
  '.contact-grid > *',
  '.simulator > *',
  '.calculator-layout > *',
  '.cta-card > *',
].join(',')

export function App() {
  const [path, setPath] = useState(window.location.pathname)
  const mainRef = useRef(null)

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useGSAP(() => {
    const root = mainRef.current
    if (!root) return undefined

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const heroItems = Array.from(root.querySelectorAll('.hero-content > *'))
      if (heroItems.length) {
        gsap.fromTo(heroItems, {
          autoAlpha: 0,
          y: 34,
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.92,
          delay: 0.14,
          stagger: 0.18,
          ease: 'power3.out',
          clearProps: 'opacity,visibility,transform',
        })
      }

      const allTargets = Array.from(root.querySelectorAll(revealSelector))
      const targetSet = new Set(allTargets)
      const targets = allTargets.filter((element) => {
        for (let parent = element.parentElement; parent && parent !== root; parent = parent.parentElement) {
          if (targetSet.has(parent)) return false
        }
        return true
      })
      const animatedTargets = new Set(targets)

      targets.forEach((element) => {
        const siblings = Array.from(element.parentElement?.children ?? []).filter((sibling) => animatedTargets.has(sibling))
        const siblingIndex = Math.max(0, siblings.indexOf(element))

        gsap.fromTo(element, {
          autoAlpha: 0,
          y: 20,
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.68,
          delay: Math.min(siblingIndex, 3) * 0.075,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        })
      })

      let active = true
      const imageListeners = new Map()
      const pendingImages = Array.from(root.querySelectorAll('img')).filter((image) => !image.complete)
      const imagePromises = pendingImages.map((image) => new Promise((resolve) => {
        const onSettled = () => {
          image.removeEventListener('load', onSettled)
          image.removeEventListener('error', onSettled)
          imageListeners.delete(image)
          resolve()
        }
        imageListeners.set(image, onSettled)
        image.addEventListener('load', onSettled, { once: true })
        image.addEventListener('error', onSettled, { once: true })
      }))
      const fontsReady = document.fonts?.ready ?? Promise.resolve()

      Promise.all([fontsReady, ...imagePromises]).then(() => {
        if (active) ScrollTrigger.refresh()
      })
      ScrollTrigger.refresh()

      return () => {
        active = false
        imageListeners.forEach((onSettled, image) => {
          image.removeEventListener('load', onSettled)
          image.removeEventListener('error', onSettled)
        })
        imageListeners.clear()
      }
    }, root)

    return () => media.revert()
  }, { scope: mainRef, dependencies: [path], revertOnUpdate: true })

  const page = path === '/' ? <HomePage />
    : path === '/solucoes' ? <SolutionsPage />
      : path === '/projetos' ? <ProjectsPage />
        : path === '/sobre' ? <AboutPage />
          : path === '/contato' ? <ContactPage />
            : path === '/simulador' ? <SimulatorPage />
              : localRoutes.has(path) ? <LocalPage path={path} />
                : <NotFoundPage />
  return <><SeoHead path={path} /><SiteSchema /><Layout mainRef={mainRef}>{page}</Layout></>
}
