export const SITE_ORIGIN = import.meta.env.VITE_SITE_ORIGIN || 'https://medenergiasolar.vercel.app'

export const seoByPath = {
  '/': {
    title: 'Energia Solar em SC e MS | M&D Energia Solar',
    description: 'Projetos e instalação de energia solar em Campos Novos-SC e Nova Alvorada do Sul-MS. Avalie seu consumo e solicite uma proposta.',
    image: '/assets/og-share.jpg',
    type: 'website'
  },
  '/energia-solar-campos-novos-sc': {
    title: 'Energia Solar em Campos Novos-SC | M&D Energia Solar',
    description: 'Projetos fotovoltaicos e orçamento de energia solar para casas, empresas e propriedades rurais em Campos Novos-SC.',
    image: '/assets/residencial.jpg',
    type: 'website'
  },
  '/energia-solar-nova-alvorada-do-sul-ms': {
    title: 'Energia Solar em Nova Alvorada do Sul-MS | M&D Energia Solar',
    description: 'Soluções de energia solar para casas, empresas e propriedades em Nova Alvorada do Sul-MS. Solicite uma avaliação.',
    image: '/assets/rural.jpg',
    type: 'website'
  },
  '/solucoes': {
    title: 'Soluções de Energia Solar | M&D Energia Solar',
    description: 'Conheça soluções de energia solar residencial, comercial, industrial e rural dimensionadas para diferentes tipos de imóvel.',
    image: '/assets/comercial.jpg',
    type: 'website'
  },
  '/projetos': {
    title: 'Projetos de Energia Solar | M&D Energia Solar',
    description: 'Conheça a forma de trabalho da M&D Energia Solar e os projetos fotovoltaicos que podem ser apresentados na região.',
    image: '/assets/equipe-tecnico.jpg',
    type: 'website'
  },
  '/sobre': {
    title: 'Sobre a M&D Energia Solar | Engenharia e acompanhamento',
    description: 'Conheça a M&D Energia Solar, sua forma de analisar consumo, dimensionar sistemas e acompanhar cada etapa do projeto.',
    image: '/assets/equipe-tecnico.jpg',
    type: 'website'
  },
  '/contato': {
    title: 'Orçamento de Energia Solar | M&D Energia Solar',
    description: 'Conte sobre seu imóvel e seu consumo para solicitar uma avaliação inicial de energia solar com a equipe M&D.',
    image: '/assets/hero-1672.webp',
    type: 'website'
  },
  '/simulador': {
    title: 'Simulador de Energia Solar | M&D Energia Solar',
    description: 'Faça uma estimativa inicial do seu sistema solar e entenda quais informações serão avaliadas em um projeto fotovoltaico.',
    image: '/assets/hero-1672.webp',
    type: 'website'
  }
}

export function getSeo(path = window.location.pathname) {
  return seoByPath[path] || {
    title: 'Página não encontrada | M&D Energia Solar',
    description: 'A página solicitada não foi encontrada.',
    image: '/assets/hero-1672.webp',
    type: 'website',
    noindex: true
  }
}

export function absoluteUrl(path) {
  return SITE_ORIGIN ? new URL(path, SITE_ORIGIN).toString() : ''
}
