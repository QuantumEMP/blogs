# blog.jok3r.win

Jude's blog, built with [Nuxt 4](https://nuxt.com) and [Nuxt Content](https://content.nuxt.com), styled with Tailwind v4 and the Joker big-top brand tokens.

## Writing a post

Add a Markdown file to `content/blog/`. The file name becomes the URL (`content/blog/my-post.md` → `/blog/my-post`).

```md
---
title: My post
description: One line shown on the home page and in link previews.
date: 2026-11-30
tags: [nuxt, css]
cover: /images/my-post.png   # optional
draft: true                  # optional, hides the post
---

Post body in Markdown.
```

## Commands

```bash
npm install
npm run dev        # local dev server at http://localhost:3000
npm run generate   # static build into .output/public
npm run preview    # serve the built site
npm run deploy     # build and deploy to Cloudflare (needs `npx wrangler login`)
```

## Styling

- `app/assets/css/main.css`: Tailwind import, fonts, brand tokens, layout and component classes
- `app/assets/css/blog.css`: blog pieces (top bar, tag chips, post cards, Markdown body styles)
- `app/assets/css/palettes.css`: the four suit decks. Heart is the default; readers can switch decks with the suit buttons in the top bar, and their choice is remembered in their browser.

## Pages

- `/`: all published posts, newest first
- `/blog/<slug>`: a post, with links to the next older and newer posts
- `/tags` and `/tags/<tag>`: posts grouped by tag
- `/feed.xml`: RSS feed of published posts
- `/sitemap.xml` and `/robots.txt` for search engines

Every page gets a canonical URL plus Open Graph and Twitter tags. A post's `cover` image doubles as its link preview image. The site URL and name live in `runtimeConfig.public` in `nuxt.config.ts`.

## Deploying

The site deploys to Cloudflare as a static-assets Worker named `jok3r-blog`, served at `blog.jok3r.win` (see `wrangler.jsonc`).

**One-time setup (Cloudflare dashboard):**

1. Workers & Pages → Create → Import a repository → pick `QuantumEMP/blogs`.
2. Build command: `npm run generate`. Deploy command: `npx wrangler deploy`. Production branch: `main`.
3. Deploy. Wrangler attaches `blog.jok3r.win` as a custom domain and creates its DNS record and certificate, as long as `jok3r.win` is a zone on the same account.

After that, every merge to `main` rebuilds and redeploys automatically, and other branches get preview builds.

**Manual deploy from your machine:** `npx wrangler login` once, then `npm run deploy`.
