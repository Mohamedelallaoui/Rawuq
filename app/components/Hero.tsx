'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Cover } from './Cards'
import type { ArticleItem } from '../data/sampleArticles'

export default function Hero({ items, wall }: { items: ArticleItem[]; wall: ArticleItem[] }) {
  const [i, setI] = useState(0)
  const a = items[i]
  const pair = [a, items[(i + 1) % items.length]]
  return (
    <section className="rq-hero">
      <div className="rq-wall" aria-hidden>{wall.map(w => <Cover key={w.slug} a={w} />)}</div>
      <div className="rq-pair">
        {pair.map(p => <Link key={p.slug} href={`/posts/${p.slug}`}><Cover a={p} /></Link>)}
      </div>
      <div className="rq-caption">
        <h1>{a.title}</h1>
        <p>{a.excerpt}</p>
        <Link href={`/posts/${a.slug}`} className="rq-pill">اقرأ المقال</Link>
        <div className="rq-dots">
          {items.map((d, n) => <button key={d.slug} aria-label={d.title} aria-current={n === i} onClick={() => setI(n)} />)}
        </div>
      </div>
    </section>
  )
}
