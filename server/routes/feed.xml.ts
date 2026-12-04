export default defineEventHandler(async (event) => {
  const { siteUrl, siteName, siteDescription } = useRuntimeConfig(event).public
  const posts = await queryCollection(event, 'blog')
    .where('draft', '=', false)
    .order('date', 'DESC')
    .all()

  const items = posts.map((p) => {
    const url = `${siteUrl}${p.path}`
    const categories = (p.tags ?? []).map(t => `      <category>${escapeXml(t)}</category>`).join('\n')
    return `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description>${escapeXml(p.description ?? '')}</description>
${categories}
    </item>`
  }).join('\n')

  const latest = posts[0] ? new Date(posts[0].date).toUTCString() : new Date().toUTCString()

  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteName)}</title>
    <link>${siteUrl}</link>
    <description>${escapeXml(siteDescription)}</description>
    <language>en</language>
    <lastBuildDate>${latest}</lastBuildDate>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`
})
