import Link from 'next/link'
import { getArticles } from '@/app/data/getArticles'
import { ArticleCard } from '@/app/components/Cards'
import NavBar from '@/app/components/NavBar'
import Footer from '@/app/components/Footer'

export const revalidate = 60

const SUGGESTIONS = ['الذكاء الاصطناعي', 'التقنية', 'المغرب', 'العلوم', 'الأخبار']

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q = '' } = await searchParams
  const trimmed = q.trim()
  const all = await getArticles()

  const posts = trimmed
    ? all.filter(a =>
        `${a.title} ${a.excerpt} ${a.category} ${a.author}`
          .toLowerCase()
          .includes(trimmed.toLowerCase())
      )
    : all.slice(0, 6)

  return (
    <div className="ft-page">
      <NavBar />

      <section className="ft-page-band">
        <div className="ft-page-band-inner">
          <span className="ft-eyebrow">البحث في الأرشيف</span>
          <h1 className="ft-h1">نتائج البحث</h1>
          <p className="ft-subhead">
            {trimmed
              ? `الاستعلام: «${trimmed}» — ${posts.length} نتيجة`
              : 'ابحث في مقالات وموسوعة راووق التقنية والعلمية.'}
          </p>

          <form action="/search" method="GET" className="ft-inline-search-form">
            <input
              type="search"
              name="q"
              defaultValue={trimmed}
              placeholder="اكتب كلمة البحث..."
              aria-label="ابحث في راووق"
            />
            <button type="submit" className="btn-pill-solid">
              بحث
            </button>
          </form>

          <div className="ft-filter-bar" style={{ marginBottom: 0 }}>
            {SUGGESTIONS.map(term => (
              <Link
                key={term}
                href={`/search?q=${encodeURIComponent(term)}`}
                className="ft-filter-pill"
                style={{ textDecoration: 'none' }}
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <main className="ft-subpage-main">
        {!trimmed && (
          <h2 className="ft-h2" style={{ textAlign: 'center', marginBottom: 28 }}>
            أحدث الإضافات
          </h2>
        )}

        {trimmed && posts.length === 0 ? (
          <div className="ft-empty-state">
            <p>لا توجد نتائج مطابقة لعبارة «{trimmed}».</p>
            <div style={{ marginTop: 18 }}>
              <Link href="/search" className="btn-pill-outline">
                استعرض أحدث المقالات
              </Link>
            </div>
          </div>
        ) : (
          <div className="ft-articles-grid">
            {posts.map(a => (
              <ArticleCard key={a.slug} a={a} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
