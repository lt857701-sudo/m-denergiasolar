import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowRight, Check, FileText, MapPin, SunMedium } from 'lucide-react'
import { solutions, steps } from '../data/site'
import { go } from '../lib/navigation'
import { Button, SectionTitle } from '../components/ui'
import { FAQSection } from '../components/FAQSection'
import { SolarCalculatorSection } from '../components/SolarCalculatorSection'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const heroImages = [
  { src: '/assets/tecnico-paineis-solar-01.jpg', alt: 'Técnico trabalhando na instalação de painéis solares' },
  { src: '/assets/instalacao-paineis-telhado-01.jpg', alt: 'Equipe instalando painéis solares em um telhado' },
  { src: '/assets/instalacao-paineis-paisagem-01.jpg', alt: 'Painéis solares instalados em um telhado com paisagem ao fundo' },
  { src: '/assets/paineis-solares-por-do-sol-01.jpg', alt: 'Painéis solares ao pôr do sol' }
]

export function HomePage() {
  const heroRef = useRef(null)
  const whyVisualRef = useRef(null)

  useGSAP(() => {
    const slides = gsap.utils.toArray('.hero-slide', heroRef.current)
    if (slides.length < 2) return

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.set(slides, { autoAlpha: 0 })
      gsap.set(slides[0], { autoAlpha: 1 })

      const timeline = gsap.timeline({ repeat: -1 })
      slides.forEach((slide, index) => {
        const nextSlide = slides[(index + 1) % slides.length]
        timeline.to(slide, { autoAlpha: 0, duration: 2, ease: 'power1.inOut' }, '+=6')
        timeline.to(nextSlide, { autoAlpha: 1, duration: 2, ease: 'power1.inOut' }, '<')
      })
      return () => timeline.kill()
    })
    media.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(slides, { autoAlpha: 0 })
      gsap.set(slides[0], { autoAlpha: 1 })
    })

    return () => media.revert()
  }, { scope: heroRef })

  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: whyVisualRef.current,
          start: 'top 82%',
          toggleActions: 'play none none reverse'
        }
      })

      timeline
        .from('.why-system', { y: 22, autoAlpha: 0, duration: 0.7, ease: 'power2.out' })
        .from('.why-system-stage', { x: 14, autoAlpha: 0, duration: 0.45, stagger: 0.12, ease: 'power2.out' }, '-=0.3')
        .from('.why-system-takeaway', { y: 10, autoAlpha: 0, duration: 0.4, ease: 'power2.out' }, '-=0.15')

      return () => timeline.kill()
    })

    return () => media.revert()
  }, { scope: whyVisualRef })

  return <>
    <section className="hero">
      <div className="hero-image" ref={heroRef} aria-hidden="true">
        {heroImages.map((image, index) => <div className="hero-slide" key={image.src}>
          <img src={image.src} alt="" loading="eager" decoding="async" fetchPriority={index === 0 ? 'high' : 'auto'} />
        </div>)}
      </div>
      <div className="shell hero-content">
        <span className="hero-location"><MapPin size={14}/> Campos Novos-SC e Nova Alvorada do Sul-MS</span>
        <h1>Energia <span className="hero-solar-word">solar</span> para sua casa, empresa ou propriedade rural.</h1>
        <p>Projetos fotovoltaicos para residências, empresas e propriedades rurais, dimensionados conforme seu consumo, imóvel e objetivo.</p>
        <div className="hero-actions"><Button href="/contato">Solicitar orçamento</Button><Button href="/simulador" secondary>Ver estimativa</Button></div>
        <div className="trust-row"><span><Check size={16}/> Dimensionamento a partir do seu consumo</span><span><Check size={16}/> Atendimento em SC e MS</span><span><Check size={16}/> Instalação e acompanhamento técnico</span></div>
      </div>
    </section>
    <SolarCalculatorSection />
    <section className="section section-muted" id="solucoes"><div className="shell"><SectionTitle eyebrow="Tipos de imóvel" title="Uma solução para cada rotina de consumo" text="Residências, empresas e propriedades rurais precisam de leituras diferentes do consumo e do espaço disponível."/><div className="solution-grid">{solutions.map(item => <article className={`solution-card solution-card-${item.title.toLowerCase()}`} key={item.title}><img src={item.image} alt={`Energia solar ${item.title.toLowerCase()}`} /><div><h3>{item.title}</h3><p>{item.text}</p><a href={item.href} onClick={event => { event.preventDefault(); go(item.href); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Conversar sobre este cenário <ArrowRight size={16}/></a></div></article>)}</div></div></section>
    <section className="section why-section"><div className="shell why-grid"><div className="why-copy"><SectionTitle eyebrow="O ponto de partida" title="O projeto começa pelos seus dados." text="Levantamos o consumo, avaliamos o imóvel e explicamos as escolhas técnicas antes da proposta."/><div className="check-list"><span><Check size={18}/> Diagnóstico do consumo</span><span><Check size={18}/> Dimensionamento responsável</span><span><Check size={18}/> Acompanhamento próximo</span></div></div><div className="why-visual" ref={whyVisualRef}><div className="why-system" role="img" aria-label="Ilustração do processo de análise: leitura do consumo, avaliação do imóvel e dimensionamento explicado antes da proposta"><div className="why-system-topbar"><span className="why-system-brand"><SunMedium size={17}/> M&amp;D <i>/</i> PROJETO SOLAR</span><span className="why-system-status"><i/> PROCESSO TÉCNICO</span></div><div className="why-system-main"><div className="why-system-heading"><div><span>DA ANÁLISE À PROPOSTA</span><h3>Um projeto, três etapas.</h3></div><small>FLUXO <b>01 — 03</b></small></div><div className="why-system-flow"><div className="why-system-stage"><span className="why-system-stage-icon"><FileText size={17}/></span><div><span>01 <i>CONSUMO</i></span><strong>Entender sua conta e sua rotina</strong><small>O ponto de partida para dimensionar certo.</small></div><ArrowRight size={15}/></div><div className="why-system-stage"><span className="why-system-stage-icon"><MapPin size={17}/></span><div><span>02 <i>IMÓVEL</i></span><strong>Avaliar o local da instalação</strong><small>Espaço e condições de cada propriedade.</small></div><ArrowRight size={15}/></div><div className="why-system-stage"><span className="why-system-stage-icon"><SunMedium size={17}/></span><div><span>03 <i>DIMENSIONAMENTO</i></span><strong>Explicar as escolhas técnicas</strong><small>Uma proposta alinhada ao seu cenário.</small></div><Check size={16}/></div></div><div className="why-system-takeaway"><Check size={14}/><span>Você entende o porquê de cada decisão antes de seguir.</span></div></div></div></div></div></section>
    <section className="section process" id="como-funciona"><div className="shell"><SectionTitle eyebrow="Etapas do projeto" title="Um caminho claro para decidir"/><div className="step-grid">{steps.map(([number, title, text]) => <div className="step" key={number} data-step={number}><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>
    <section className="section section-muted projects-preview"><div className="shell project-preview-grid"><img src="/assets/equipe-tecnico.jpg" alt="Equipe técnica da M&D Energia Solar"/><div><span className="eyebrow">Trabalho técnico</span><h2>Cada projeto começa no diagnóstico.</h2><p>Veja como organizamos a avaliação, o dimensionamento e os próximos passos de um projeto.</p><Button href="/projetos" secondary>Conhecer projetos</Button></div></div></section>
    <FAQSection />
    <section className="section cta-section"><div className="shell cta-card"><div><span className="eyebrow">Converse com a equipe</span><h2>Vamos avaliar o seu imóvel?</h2><p>Envie os dados iniciais e receba orientação sobre o próximo passo.</p></div><Button href="/contato">Falar com a equipe</Button></div></section>
  </>
}
