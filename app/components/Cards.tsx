import Link from 'next/link'
import type { ArticleItem } from '../data/sampleArticles'

export function Cover({ a }: { a: ArticleItem }) {
  if (a.image) return <img className="rq-cover" src={a.image} alt={a.imageAlt} />
  const [x, y] = a.cover?.colors || ['#0a84ff', '#000']
  return (
    <div className="rq-cover rq-art" style={{ background: `radial-gradient(circle at 25% 15%, ${x}, ${y} 75%)` }}>
      <b>{a.cover?.word}</b>
    </div>
  )
}

export function Card({ a, rank }: { a: ArticleItem; rank?: number }) {
  return (
    <Link href={`/posts/${a.slug}`} className="rq-card">
      <Cover a={a} />
      {rank && <span className="rq-rank">{rank}</span>}
      <div className="rq-meta"><h3>{a.title}</h3><small>{a.category}</small></div>
    </Link>
  )
}

function formatArabicDate(dateStr: string): string | null {
  if (!dateStr) return null
  const parsed = new Date(dateStr)
  if (Number.isNaN(parsed.getTime())) return null
  return parsed.toLocaleDateString('ar-MA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function FeedCard({ a }: { a: ArticleItem }) {
  const formattedDate = formatArabicDate(a.publishedAt)
  return (
    <Link href={`/posts/${a.slug}`} className="rq-feed-card">
      <div className="rq-feed-media">
        <Cover a={a} />
      </div>
      <div className="rq-feed-body">
        <span className="rq-feed-cat">{a.category}</span>
        <h3>{a.title}</h3>
        {a.excerpt && <p>{a.excerpt}</p>}
        <div className="rq-feed-meta">
          {a.author && <span>{a.author}</span>}
          {a.author && formattedDate && <span aria-hidden>·</span>}
          {formattedDate && <time dateTime={a.publishedAt}>{formattedDate}</time>}
        </div>
      </div>
    </Link>
  )
}
