import { client } from '@/sanity/lib/client'
import { sampleArticles, type ArticleItem } from './sampleArticles'
import { wikiArticles } from './wikiArticles'

export const localArticles = [...sampleArticles, ...wikiArticles]

// Sanity posts come first, local articles fill the rest.
export async function getArticles(): Promise<ArticleItem[]> {
  let posts: ArticleItem[] = []
  try {
    const raw = await client.fetch(`*[_type == "post" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc) {
      "slug": slug.current, title, "publishedAt": coalesce(publishedAt, _createdAt), excerpt,
      "author": author->name, "category": categories[]->title,
      "image": mainImage.asset->url, "imageAlt": mainImage.alt }`)
    posts = (raw || []).map((p: any) => ({
      ...p, category: p.category?.[0] || 'التقنية', excerpt: p.excerpt || '',
      image: p.image || '/articles/hero-camera.jpg', imageAlt: p.imageAlt || p.title, body: [],
    }))
  } catch {}
  return [...posts, ...localArticles.filter(a => !posts.some(p => p.slug === a.slug))]
}
