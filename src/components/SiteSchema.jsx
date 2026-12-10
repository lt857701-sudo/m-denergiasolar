import { useEffect } from 'react'

export function SiteSchema() {
  useEffect(() => {
    const id = 'md-site-schema'
    document.getElementById(id)?.remove()
    const script = document.createElement('script')
    script.id = id
    script.type = 'application/ld+json'
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: 'M&D Energia Solar',
      description: 'Projetos e instalação de sistemas fotovoltaicos para residências, empresas e propriedades rurais.',
      areaServed: [
        { '@type': 'City', name: 'Campos Novos', containedInPlace: { '@type': 'State', name: 'Santa Catarina' } },
        { '@type': 'City', name: 'Nova Alvorada do Sul', containedInPlace: { '@type': 'State', name: 'Mato Grosso do Sul' } }
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Soluções de energia solar',
        itemListElement: ['Residencial', 'Comercial', 'Industrial', 'Rural'].map(name => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `Energia solar ${name.toLowerCase()}` } }))
      }
    })
    document.head.appendChild(script)
    return () => script.remove()
  }, [])
  return null
}
