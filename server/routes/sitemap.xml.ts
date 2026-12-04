export default defineEventHandler(async (event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const posts = await queryCollection(event, 'blog')
    .where('draft', '=', false)
    .order('date', 'DESC')
    .all()

  const tags = new Set<string>()
  for (const p of posts) for (const t of p.tags ?? []) tags.add(slugifyTag(t))

  const day = (d: string) => new Date(d).toISOString().slice(0, 10)
  const latest = posts[0] ? day(posts[0].date) : undefined

  const urls = [
    { loc: '/', lastmod: latest },
    { loc: '/tags', lastmod: latest },
    ...posts.map(p => ({ loc: p.path, lastmod: day(p.date) })),
    ...[...tags].map(t => ({ loc: `/tags/${t}`, lastmod: undefined })),
  ]

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${siteUrl}${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`
})
