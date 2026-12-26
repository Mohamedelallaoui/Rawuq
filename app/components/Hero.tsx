'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Cover } from './Cards'
import type { ArticleItem } from '../data/sampleArticles'

export default function Hero({ items }: { items: ArticleItem[]; wall?: ArticleItem[] }) {
  const [i, setI] = useState(0)
  const a = items[i]
  if (!a) return null
  return (
    <section className="rq-hero" aria-label="أحدث المقالات">
      <Link href={`/posts/${a.slug}`} className="rq-hero-media" aria-label={a.title}>
        <Cover a={a} />
      </Link>
      <div className="rq-hero-scrim" aria-hidden />
      <div className="rq-caption">
        <div className="rq-caption-inner">
          <span className="rq-badge">{a.category}</span>
          <h1>
            <Link href={`/posts/${a.slug}`}>{a.title}</Link>
          </h1>
          {a.excerpt && <p>{a.excerpt}</p>}
          <Link href={`/posts/${a.slug}`} className="rq-pill">اقرأ المقال</Link>
          {items.length > 1 && (
            <div className="rq-dots">
              {items.map((d, n) => (
                <button
                  key={d.slug}
                  type="button"
                  aria-label={d.title}
                  aria-current={n === i}
                  onClick={() => setI(n)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
