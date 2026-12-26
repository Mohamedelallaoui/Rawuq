'use client'
import { useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { ArticleCard, Cover } from './Cards'
import { useToast } from './ToastContext'
import type { ArticleItem } from '../data/sampleArticles'
import type { ProjectLink } from '../config/projects'

const CAROUSEL_THEMES = [
  'linear-gradient(180deg, #568a82 0%, #2b544e 100%)',
  'linear-gradient(180deg, #1b1b1e 0%, #2e2e34 52%, #0c0c0e 100%)',
  'linear-gradient(180deg, #0f294a 0%, #1c4472 100%)',
]

export default function HomeShowcase({
  articles,
  projects,
}: {
  articles: ArticleItem[]
  projects: ProjectLink[]
}) {
  const showToast = useToast()
  const trackRef = useRef<HTMLDivElement>(null)

  // Spotlight tile refresh state (inspired by Fartana's decor tile)
  const spotlightPool = useMemo(
    () => (articles.length > 1 ? articles.slice(1) : articles),
    [articles]
  )
  const [spotIndex, setSpotIndex] = useState(0)
  const [spinCount, setSpinCount] = useState(0)
  const spotlight = spotlightPool[spotIndex % Math.max(spotlightPool.length, 1)]

  // Dark feature tile motion toggle (inspired by Fartana's dark TV tile)
  const [watchPlaying, setWatchPlaying] = useState(true)
  const darkFeature =
    articles.find(a => a.slug !== articles[0]?.slug && a.slug !== spotlight?.slug && a.image) ||
    articles[2] ||
    articles[1] ||
    articles[0]

  // Live category filter state for the vertical/grid editorial stream
  const filterCategories = useMemo(() => {
    const unique = Array.from(new Set(articles.map(a => a.category).filter(Boolean)))
    return ['الكل', ...unique.slice(0, 7)]
  }, [articles])
  const [selectedCat, setSelectedCat] = useState('الكل')

  const filteredArticles = useMemo(
    () =>
      selectedCat === 'الكل'
        ? articles
        : articles.filter(a => a.category === selectedCat),
    [articles, selectedCat]
  )

  const handleShuffleSpotlight = () => {
    if (spotlightPool.length <= 1) {
      showToast('يتم عرض أحدث المقالات المتاحة حالياً')
      return
    }
    setSpinCount(c => c + 1)
    setSpotIndex(i => (i + 1) % spotlightPool.length)
    showToast('تم تحديث المقال المختار')
  }

  const toggleMotion = () => {
    setWatchPlaying(prev => {
      const next = !prev
      showToast(next ? 'تم تشغيل الحركة الهادئة' : 'تم إيقاف الحركة مؤقتاً')
      return next
    })
  }

  const scrollCarousel = (delta: number) => {
    trackRef.current?.scrollBy({ left: delta, behavior: 'smooth' })
  }

  return (
    <>
      {/* ── Tile 2: Spotlight with Refresh Corner Control ─────────────────── */}
      {spotlight && (
        <section id="spotlight" className="ft-tile ft-tile-light" aria-label="اختيار المحرر">
          <button
            type="button"
            className="ft-corner-btn"
            onClick={handleShuffleSpotlight}
            aria-label="تبديل المقال المختار"
            title="عرض مقال آخر"
          >
            <svg
              key={spinCount}
              className={spinCount > 0 ? 'spin-once' : undefined}
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M4 12a8 8 0 1 1 2.3 5.7M4 12V7m0 5h5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div key={`spot-${spotlight.slug}-${spinCount}`} className="ft-refresh-fade">
            <div className="ft-tile-copy">
              <span className="ft-eyebrow">اختيار المحرر · {spotlight.category}</span>
              <h2 className="ft-h2">
                <Link href={`/posts/${spotlight.slug}`}>{spotlight.title}</Link>
              </h2>
              {spotlight.excerpt && <p className="ft-subhead">{spotlight.excerpt}</p>}
              <div className="ft-cta-row">
                <Link href={`/posts/${spotlight.slug}`} className="btn-pill-solid">
                  اقرأ الآن
                </Link>
                {spotlight.wiki ? (
                  <a
                    href={spotlight.wiki}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill-outline"
                  >
                    في ويكيبيديا
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn-pill-outline"
                    onClick={handleShuffleSpotlight}
                  >
                    مقال آخر
                  </button>
                )}
              </div>
            </div>

            <div className="ft-frame-wrap">
              <Link href={`/posts/${spotlight.slug}`} className="ft-img-frame" aria-label={spotlight.title}>
                <Cover a={spotlight} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── Tile 3: Dramatic Pure Black Feature Tile ──────────────────────── */}
      {darkFeature && (
        <section id="featured-dark" className="ft-tile ft-tile-dark" aria-label="قراءة معمّقة">
          <button
            type="button"
            className="ft-corner-btn"
            onClick={toggleMotion}
            aria-label={watchPlaying ? 'إيقاف الحركة' : 'تشغيل الحركة'}
            title={watchPlaying ? 'إيقاف الحركة' : 'تشغيل الحركة'}
          >
            {watchPlaying ? (
              <svg width="13" height="13" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <rect x="3" y="2.5" width="3.2" height="11" rx="1" />
                <rect x="9.8" y="2.5" width="3.2" height="11" rx="1" />
              </svg>
            ) : (
              <svg width="13" height="13" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 2.8v10.4c0 .6.7 1 1.2.6l8-5.2c.5-.3.5-1 0-1.3l-8-5.2C4.7 1.8 4 2.2 4 2.8z" />
              </svg>
            )}
          </button>

          <div className="ft-tile-copy">
            <span className="ft-eyebrow">قراءة معمّقة · {darkFeature.category}</span>
            <h2 className="ft-h2" style={{ color: '#ffffff' }}>
              <Link href={`/posts/${darkFeature.slug}`}>{darkFeature.title}</Link>
            </h2>
            {darkFeature.excerpt && <p className="ft-subhead">{darkFeature.excerpt}</p>}
            <div className="ft-cta-row">
              <Link href={`/posts/${darkFeature.slug}`} className="btn-pill-solid">
                اقرأ المقال
              </Link>
              <Link
                href={`/category/${encodeURIComponent(darkFeature.category)}`}
                className="btn-pill-outline-dark"
              >
                المزيد في {darkFeature.category}
              </Link>
            </div>
          </div>

          <div className="ft-frame-wrap">
            <Link
              href={`/posts/${darkFeature.slug}`}
              className={`ft-img-frame watch-animated${watchPlaying ? '' : ' watch-paused'}`}
              aria-label={darkFeature.title}
            >
              <Cover a={darkFeature} />
            </Link>
          </div>
        </section>
      )}

      {/* ── Tile 4: Latest Articles Stream + Instant Category Filter ──────── */}
      <section id="latest" className="ft-tile ft-tile-light" aria-label="أحدث المقالات">
        <div className="ft-feed-section">
          <div className="ft-tile-copy">
            <h2 className="ft-h2">أحدث المقالات</h2>
            <p className="ft-subhead">
              تغطيات تقنية وعلمية مرتّبة من الأحدث إلى الأقدم، مع مصادر للتعمق.
            </p>
            <span className="ft-feed-count">{filteredArticles.length} مقال</span>
          </div>

          <div className="ft-filter-bar" role="tablist" aria-label="تصفية حسب القسم">
            {filterCategories.map(cat => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCat === cat}
                className={`ft-filter-pill${selectedCat === cat ? ' is-active' : ''}`}
                onClick={() => setSelectedCat(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="ft-articles-grid">
            {filteredArticles.map(article => (
              <ArticleCard key={article.slug} a={article} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Tile 5: Rawuq 3D Titanium Reader Pass ─────────────────────────── */}
      <section id="encyclopedia" className="ft-tile ft-tile-light" aria-label="موسوعة راووق">
        <div className="ft-tile-copy">
          <h2 className="ft-h2">موسوعة راووق</h2>
          <p className="ft-subhead">
            تقنية وعلوم وثقافة بالعربية — صياغة واضحة، واجهة هادئة، وروابط مباشرة للتعمق.
          </p>
          <div className="ft-cta-row">
            <Link href="/search" className="btn-pill-solid">
              ابحث في الأرشيف
            </Link>
            <Link href="/projects" className="btn-pill-outline">
              استكشف المشاريع
            </Link>
          </div>
        </div>

        <div className="ft-card-stage">
          <button
            type="button"
            className="ft-titanium-card"
            onClick={() => showToast('منصة راووق — تقنية وعلوم بالعربية')}
            aria-label="بطاقة قارئ راووق"
          >
            <img src="/logo.svg" alt="راووق" className="ft-titanium-logo logo" />
            <div className="ft-titanium-chip" aria-hidden="true" />
            <span className="ft-titanium-label">عضوية القارئ</span>
            <span className="ft-titanium-sub">RAWUQ · 2026</span>
          </button>
        </div>
      </section>

      {/* ── Tile 6: Projects & Series Snap Carousel ───────────────────────── */}
      <section id="projects" className="ft-carousel-section" aria-label="مشاريع وأدوات راووق">
        <div className="ft-carousel-head">
          <h2 className="ft-h2">مشاريع راووق المتكاملة.</h2>
        </div>

        <div className="ft-carousel-wrap">
          <div ref={trackRef} className="ft-carousel-track">
            {projects.map((project, idx) => {
              const isFeatured = idx === 1
              const bg = CAROUSEL_THEMES[idx % CAROUSEL_THEMES.length]
              return (
                <a
                  key={project.id}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`ft-carousel-card${isFeatured ? ' is-featured' : ''}`}
                  style={{ background: bg }}
                >
                  <div>
                    <div className="ft-carousel-brand">{project.badge}</div>
                    {isFeatured && (
                      <>
                        <h3 className="ft-carousel-title" style={{ marginTop: 10 }}>{project.name}</h3>
                        <p className="ft-carousel-desc">{project.tagline}</p>
                      </>
                    )}
                  </div>

                  {isFeatured && (
                    <div className="ft-carousel-orb" aria-hidden="true">
                      <img
                        src="/logo.svg"
                        alt=""
                        style={{ height: 28, width: 'auto', opacity: 0.9 }}
                      />
                    </div>
                  )}

                  {isFeatured ? (
                    <span className="btn-pill-white">افتح الأداة</span>
                  ) : (
                    <div>
                      <h3 className="ft-carousel-title">{project.name}</h3>
                      <p className="ft-carousel-desc">{project.tagline}</p>
                    </div>
                  )}
                </a>
              )
            })}
          </div>

          <button
            type="button"
            className="ft-carousel-arrow is-prev"
            onClick={() => scrollCarousel(360)}
            aria-label="السابق"
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="ft-carousel-arrow is-next"
            onClick={() => scrollCarousel(-360)}
            aria-label="التالي"
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </section>
    </>
  )
}
