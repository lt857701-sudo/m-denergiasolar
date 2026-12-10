import { useEffect } from 'react'
import { absoluteUrl, getSeo, SITE_ORIGIN } from '../lib/seo'

function setMeta(name, content, property = false) {
  if (!content) return
  const attribute = property ? 'property' : 'name'
  let tag = document.head.querySelector(`meta[${attribute}="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attribute, name)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export function SeoHead({ path }) {
  useEffect(() => {
    const seo = getSeo(path)
    document.title = seo.title
    setMeta('description', seo.description)
    setMeta('robots', seo.noindex ? 'noindex, nofollow' : 'index, follow')
    setMeta('og:type', seo.type, true)
    setMeta('og:title', seo.title, true)
    setMeta('og:description', seo.description, true)
    setMeta('og:site_name', 'M&D Energia Solar', true)
    setMeta('og:image', absoluteUrl(seo.image), true)
    setMeta('og:image:type', seo.image.toLowerCase().endsWith('.png') ? 'image/png' : seo.image.toLowerCase().endsWith('.webp') ? 'image/webp' : 'image/jpeg', true)
    setMeta('og:image:alt', `M&D Energia Solar — ${seo.title}`, true)
    setMeta('twitter:card', 'summary_large_image')
    setMeta('twitter:title', seo.title)
    setMeta('twitter:description', seo.description)
    setMeta('twitter:image', absoluteUrl(seo.image))
    setMeta('twitter:image:alt', `M&D Energia Solar — ${seo.title}`)
    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (SITE_ORIGIN) {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.appendChild(canonical)
      }
      canonical.href = absoluteUrl(path)
      setMeta('og:url', absoluteUrl(path), true)
    } else if (canonical) canonical.remove()
  }, [path])
  return null
}
