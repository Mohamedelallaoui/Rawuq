'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Cover } from './Cards'
import type { ArticleItem } from '../data/sampleArticles'

export default function Hero({ items }: { items: ArticleItem[] }) {
  const [index, setIndex] = useState(0)
  const [animKey, setAnimKey] = useState(0)
  const a = items[index]
  if (!a) return null

  const select = (n: number) => {
    if (n === index) return
    setIndex(n)
    setAnimKey(k => k + 1)
  }

  return (
    <section id="hero" className="ft-tile ft-tile-light" aria-label="المقال الرئيسي">
      <div className={`ft-tile-copy ft-refresh-fade`} key={`copy-${animKey}`}>
        <span className="ft-eyebrow">{a.category}</span>
        <h1 className="ft-h1">
          <Link href={`/posts/${a.slug}`}>{a.title}</Link>
        </h1>
        {a.excerpt && <p className="ft-subhead">{a.excerpt}</p>}
        <div className="ft-cta-row">
          <Link href={`/posts/${a.slug}`} className="btn-pill-solid">
            اقرأ المقال
          </Link>
          <Link
            href={`/category/${encodeURIComponent(a.category)}`}
            className="btn-pill-outline"
          >
            قسم {a.category}
          </Link>
        </div>
      </div>

      <div className={`ft-frame-wrap ft-refresh-fade`} key={`media-${animKey}`}>
        <Link href={`/posts/${a.slug}`} className="ft-img-frame" aria-label={a.title}>
          <Cover a={a} />
        </Link>
      </div>

      {items.length > 1 && (
        <div className="ft-hero-dots" role="tablist" aria-label="المقالات المميزة">
          {items.map((item, n) => (
            <button
              key={item.slug}
              type="button"
              className="ft-hero-dot"
              role="tab"
              aria-label={item.title}
              aria-selected={n === index}
              aria-current={n === index}
              onClick={() => select(n)}
            />
          ))}
        </div>
      )}
    </section>
  )
}
