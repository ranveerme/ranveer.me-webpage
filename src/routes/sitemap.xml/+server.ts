import type { MdsvexFile } from "$lib/types/posts"
import { slugFromPath } from "$lib/utils/journal"

export const prerender = true

const site = "https://ranveer.me"
const pages = ["/", "/about", "/journal", "/journal/tags", "/contact"]

export async function GET() {
  const modules = import.meta.glob<MdsvexFile>("/src/posts/*.{md,svx,svelte.md}", { eager: true })

  const posts = Object.entries(modules)
    .map(([path, post]) => ({ slug: slugFromPath(path), ...post.metadata }))
    .filter((p) => p.published && p.slug)

  const urls = [
    ...pages.map((p) => `<url><loc>${site}${p}</loc></url>`),
    ...posts.map((p) => `<url><loc>${site}/journal/${p.slug}</loc><lastmod>${new Date(p.date).toISOString().slice(0, 10)}</lastmod></url>`),
  ]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`

  return new Response(xml, { headers: { "Content-Type": "application/xml" } })
}
