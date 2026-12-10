import fs from 'node:fs'
import path from 'node:path'

const dist = path.resolve('dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const origin = process.env.VITE_SITE_ORIGIN || ''
const pages = {
  '/': { title: 'Energia Solar em SC e MS | M&D Energia Solar', description: 'Projetos e instalação de energia solar em Campos Novos-SC e Nova Alvorada do Sul-MS. Avalie seu consumo e solicite uma proposta.', h1: 'Energia solar para sua casa, empresa ou propriedade rural', text: 'A M&D projeta e instala sistemas fotovoltaicos em Campos Novos-SC e Nova Alvorada do Sul-MS, a partir do seu consumo, do imóvel e do objetivo que você quer alcançar.' },
  '/energia-solar-campos-novos-sc': { title: 'Energia Solar em Campos Novos-SC | M&D Energia Solar', description: 'Projetos fotovoltaicos e orçamento de energia solar para casas, empresas e propriedades rurais em Campos Novos-SC.', h1: 'Energia solar em Campos Novos-SC', text: 'Projetos fotovoltaicos para casas, empresas e propriedades rurais de Campos Novos, com avaliação do consumo, do imóvel e do objetivo de cada cliente.' },
  '/energia-solar-nova-alvorada-do-sul-ms': { title: 'Energia Solar em Nova Alvorada do Sul-MS | M&D Energia Solar', description: 'Soluções de energia solar para casas, empresas e propriedades em Nova Alvorada do Sul-MS. Solicite uma avaliação.', h1: 'Energia solar em Nova Alvorada do Sul-MS', text: 'Soluções fotovoltaicas para residências, negócios e propriedades de Nova Alvorada do Sul, partindo do consumo e da rotina de cada imóvel.' },
  '/solucoes': { title: 'Soluções de Energia Solar | M&D Energia Solar', description: 'Conheça soluções de energia solar residencial, comercial, industrial e rural dimensionadas para diferentes tipos de imóvel.', h1: 'Energia solar para diferentes tipos de imóvel', text: 'Conheça soluções residencial, comercial, industrial e rural dimensionadas conforme o consumo e as características de cada imóvel.' },
  '/projetos': { title: 'Projetos de Energia Solar | M&D Energia Solar', description: 'Conheça a forma de trabalho da M&D Energia Solar e os projetos fotovoltaicos que podem ser apresentados na região.', h1: 'Energia solar instalada na região', text: 'Conheça a forma de trabalho da M&D Energia Solar, com diagnóstico, dimensionamento e acompanhamento técnico.' },
  '/sobre': { title: 'Sobre a M&D Energia Solar | Engenharia e acompanhamento', description: 'Conheça a M&D Energia Solar, sua forma de analisar consumo, dimensionar sistemas e acompanhar cada etapa do projeto.', h1: 'Uma equipe técnica perto das suas decisões', text: 'A M&D torna cada etapa do projeto solar mais simples, clara e próxima.' },
  '/contato': { title: 'Orçamento de Energia Solar | M&D Energia Solar', description: 'Conte sobre seu imóvel e seu consumo para solicitar uma avaliação inicial de energia solar com a equipe M&D.', h1: 'Solicite uma avaliação do seu projeto', text: 'Conte sobre seu imóvel, sua cidade e seu consumo para orientar a primeira conversa com a equipe M&D.' },
  '/simulador': { title: 'Simulador de Energia Solar | M&D Energia Solar', description: 'Faça uma estimativa inicial do seu sistema solar e entenda quais informações serão avaliadas em um projeto fotovoltaico.', h1: 'Uma primeira estimativa da sua economia', text: 'Faça uma estimativa inicial e entenda quais informações entram no dimensionamento de um projeto fotovoltaico.' }
}
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const nav = '<nav><a href="/">Início</a> <a href="/solucoes">Soluções</a> <a href="/projetos">Projetos</a> <a href="/contato">Solicitar orçamento</a></nav>'
for (const [route, page] of Object.entries(pages)) {
  const canonical = origin ? `<link rel="canonical" href="${origin}${route === '/' ? '' : route}">` : ''
  const social = origin ? `<meta property="og:url" content="${origin}${route === '/' ? '' : route}">` : ''
  const faq = [
    ['A M&D atende residências e empresas?', 'A avaliação pode considerar imóveis residenciais, comerciais, industriais e rurais, de acordo com a estrutura e o objetivo do projeto.'],
    ['O que preciso enviar para começar uma avaliação?', 'A conta de energia, a cidade do imóvel e informações sobre o tipo de uso ajudam a orientar a primeira conversa.'],
    ['A calculadora informa o projeto definitivo?', 'Não. A calculadora apresenta uma estimativa inicial. O dimensionamento final depende da análise técnica do imóvel.']
  ]
  const faqMarkup = `<section><h2>Dúvidas frequentes</h2>${faq.map(([question, answer]) => `<details><summary>${question}</summary><p>${answer}</p></details>`).join('')}</section>`
  const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }
  const serviceSchema = { '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'M&D Energia Solar', areaServed: ['Campos Novos-SC', 'Nova Alvorada do Sul-MS'] }
  const body = `<header>${nav}</header><main><p>M&amp;D Energia Solar</p><h1>${escape(page.h1)}</h1><p>${escape(page.text)}</p><h2>Solicite uma avaliação</h2><p>Informe seu consumo, sua cidade e o tipo de imóvel para começar.</p><p><a href="/contato">Falar com a equipe</a> · <a href="/simulador">Simular economia</a></p>${faqMarkup}</main><script type="application/ld+json">${JSON.stringify(faqSchema)}</script><script type="application/ld+json">${JSON.stringify(serviceSchema)}</script>`
  let html = template.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${body}</div>`)
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escape(page.title)}</title>`)
  html = html.replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escape(page.description)}" />`)
  html = html.replace('</head>', `<meta property="og:title" content="${escape(page.title)}"><meta property="og:description" content="${escape(page.description)}">${social}${canonical}<meta name="twitter:card" content="summary_large_image"></head>`)
  const target = route === '/' ? dist : path.join(dist, route.slice(1))
  fs.mkdirSync(target, { recursive: true })
  fs.writeFileSync(path.join(target, 'index.html'), html)
}
if (origin) {
  const urls = Object.keys(pages).map(route => `  <url><loc>${origin}${route === '/' ? '' : route}</loc></url>`).join('\n')
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
} else if (fs.existsSync(path.join(dist, 'sitemap.xml'))) fs.rmSync(path.join(dist, 'sitemap.xml'))
