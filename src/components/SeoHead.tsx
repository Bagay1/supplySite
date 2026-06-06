import { useEffect } from "react"
import { SITE_URL } from "@/lib/site"
import {
  SEO,
  getFaqJsonLd,
  getOrganizationJsonLd,
  getSoftwareJsonLd,
  getWebSiteJsonLd,
} from "@/lib/seo"

function setMeta(name: string, content: string, property = false) {
  const attr = property ? "property" : "name"
  let el = document.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

function setLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement("link")
    el.setAttribute("rel", rel)
    document.head.appendChild(el)
  }
  el.setAttribute("href", href)
}

function setJsonLd(id: string, data: object) {
  let el = document.getElementById(id) as HTMLScriptElement | null
  if (!el) {
    el = document.createElement("script")
    el.id = id
    el.type = "application/ld+json"
    document.head.appendChild(el)
  }
  el.textContent = JSON.stringify(data)
}

export function SeoHead() {
  useEffect(() => {
    document.title = SEO.title
    setMeta("description", SEO.description)
    setMeta("keywords", SEO.keywords)
    setLink("canonical", `${SITE_URL}/`)
    setMeta("og:url", `${SITE_URL}/`, true)
    setMeta("og:title", SEO.ogTitle, true)
    setMeta("og:description", SEO.ogDescription, true)
    setMeta("twitter:title", SEO.ogTitle)
    setMeta("twitter:description", SEO.ogDescription)

    setJsonLd("jsonld-software", getSoftwareJsonLd())
    setJsonLd("jsonld-website", getWebSiteJsonLd())
    setJsonLd("jsonld-faq", getFaqJsonLd())
    setJsonLd("jsonld-org", getOrganizationJsonLd())
  }, [])

  return null
}
