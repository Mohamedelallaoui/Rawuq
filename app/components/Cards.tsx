import Link from 'next/link'
import type { ArticleItem } from '../data/sampleArticles'

export function formatArabicDate(dateStr: string): string | null {
  if (!dateStr) return null
  const parsed = new Date(dateStr)
  if (Number.isNaN(parsed.getTime())) return null
  return parsed.toLocaleDateString('ar-MA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function Cover({ a }: { a: ArticleItem }) {
  if (a.image) {
    return <img className="ft-cover" src={a.image} alt={a.imageAlt || a.title} />
  }
  const [x, y] = a.cover?.colors || ['#1d3557', '#0b132b']
  return (
    <div
      className="ft-cover ft-art"
      style={{ background: `radial-gradient(circle at 22% 18%, ${x}, ${y} 78%)` }}
    >
      <span>{a.category}</span>
      <b>{a.cover?.word || a.title}</b>
    </div>
  )
}

export function ArticleCard({ a }: { a: ArticleItem }) {
  const formattedDate = formatArabicDate(a.publishedAt)
  return (
    <Link href={`/posts/${a.slug}`} className="ft-article-card">
      <div className="ft-article-card-media">
        <Cover a={a} />
      </div>
      <div className="ft-article-card-body">
        <span className="ft-cat-label">{a.category}</span>
        <h3 className="ft-article-card-title">{a.title}</h3>
        {a.excerpt && <p className="ft-article-card-excerpt">{a.excerpt}</p>}
        <div className="ft-article-card-meta">
          {a.author && <span>{a.author}</span>}
          {a.author && formattedDate && <span aria-hidden="true">·</span>}
          {formattedDate && <time dateTime={a.publishedAt}>{formattedDate}</time>}
        </div>
      </div>
    </Link>
  )
}

export function Card({ a }: { a: ArticleItem; rank?: number }) {
  return <ArticleCard a={a} />
}

export function FeedCard({ a }: { a: ArticleItem }) {
  return <ArticleCard a={a} />
}
