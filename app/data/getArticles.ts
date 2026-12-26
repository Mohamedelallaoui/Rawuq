import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { sampleArticles, type ArticleItem } from './sampleArticles'
import { wikiArticles } from './wikiArticles'

export const localArticles = [...sampleArticles, ...wikiArticles]

// Sanity posts come first, local articles fill the rest.
export async function getArticles(): Promise<ArticleItem[]> {
  let posts: ArticleItem[] = []
  try {
    const raw = await client.fetch(`*[_type == "post" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc) {
      "slug": slug.current,
      title,
      "publishedAt": coalesce(publishedAt, _createdAt),
      excerpt,
      "author": author->name,
      "category": categories[]->title,
      mainImage,
      "imageAlt": mainImage.alt
    }`)
    posts = (raw || []).map((p: any) => ({
      slug: p.slug,
      title: p.title || 'مقال',
      publishedAt: p.publishedAt || '',
      author: p.author || 'راووق',
      category: p.category?.[0] || 'التقنية',
      excerpt: p.excerpt || '',
      image: p.mainImage?.asset
        ? urlFor(p.mainImage).width(1200).auto('format').quality(85).url()
        : '/articles/hero-camera.jpg',
      imageAlt: p.imageAlt || p.title || 'مقال',
      body: [],
    }))
  } catch (err) {
    console.error('Failed to fetch Sanity articles:', err)
  }
  return [...posts, ...localArticles.filter(a => !posts.some(p => p.slug === a.slug))]
}
