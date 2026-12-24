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
