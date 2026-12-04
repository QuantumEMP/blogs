interface PageSeo {
  title?: string
  description?: string
  image?: string
  type?: 'website' | 'article'
  publishedTime?: string
  tags?: string[]
}

/** Title, description, canonical, Open Graph and Twitter tags for one page. */
export function usePageSeo(seo: PageSeo) {
  const { siteUrl, siteName, siteDescription } = useRuntimeConfig().public
  const route = useRoute()
  const url = `${siteUrl}${route.path === '/' ? '' : route.path}`
  const title = seo.title ? `${seo.title} · ${siteName}` : siteName
  const description = seo.description || siteDescription
  const image = seo.image ? (seo.image.startsWith('http') ? seo.image : `${siteUrl}${seo.image}`) : undefined

  useHead({ link: [{ rel: 'canonical', href: url }] })
  useSeoMeta({
    title,
    description,
    ogTitle: seo.title || siteName,
    ogDescription: description,
    ogUrl: url,
    ogSiteName: siteName,
    ogType: seo.type ?? 'website',
    ogImage: image,
    twitterCard: image ? 'summary_large_image' : 'summary',
    twitterTitle: seo.title || siteName,
    twitterDescription: description,
    twitterImage: image,
    articlePublishedTime: seo.publishedTime,
    articleTag: seo.tags,
  })
}
