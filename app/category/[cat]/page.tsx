import Link from 'next/link'
import { getArticles } from '@/app/data/getArticles'
import { ArticleCard } from '@/app/components/Cards'
import { categories, matchesCategory, normalizeCategory } from '@/app/config/categories'
import NavBar from '@/app/components/NavBar'
import Footer from '@/app/components/Footer'
import ProjectReferralCard from '@/app/components/ProjectReferralCard'
import { projects } from '@/app/config/projects'

export const revalidate = 60

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ cat: string }>
}) {
  const { cat } = await params
  const decodedCat = decodeURIComponent(cat)
  const posts = (await getArticles()).filter(a => matchesCategory(a.category, decodedCat))

  const matchedParent = categories.find(
    c =>
      normalizeCategory(c.name) === normalizeCategory(decodedCat) ||
      c.sub.some(s => normalizeCategory(s) === normalizeCategory(decodedCat))
  )

  const matchedProject =
    projects.find(p => p.categories.some(c => matchesCategory(decodedCat, c))) || projects[0]

  return (
    <div className="ft-page">
      <NavBar />

      <section className="ft-page-band">
        <div className="ft-page-band-inner">
          <span className="ft-eyebrow">قسم راووق</span>
          <h1 className="ft-h1">{decodedCat}</h1>
          <p className="ft-subhead">
            {posts.length > 0
              ? `${posts.length} مقال في قسم «${decodedCat}»`
              : `تغطيات ومقالات قسم «${decodedCat}»`}
          </p>

          {matchedParent && (
            <div className="ft-filter-bar" style={{ marginBottom: 0 }}>
              <Link
                href={`/category/${encodeURIComponent(matchedParent.name)}`}
                className={`ft-filter-pill${normalizeCategory(decodedCat) === normalizeCategory(matchedParent.name) ? ' is-active' : ''}`}
                style={{ textDecoration: 'none' }}
              >
                كل {matchedParent.name}
              </Link>
              {matchedParent.sub.map(sub => (
                <Link
                  key={sub}
                  href={`/category/${encodeURIComponent(sub)}`}
                  className={`ft-filter-pill${normalizeCategory(decodedCat) === normalizeCategory(sub) ? ' is-active' : ''}`}
                  style={{ textDecoration: 'none' }}
                >
                  {sub}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <main className="ft-subpage-main">
        {posts.length === 0 ? (
          <div className="ft-empty-state">
            <p>لا توجد مقالات في هذا القسم بعد.</p>
            <div style={{ marginTop: 18 }}>
              <Link href="/" className="btn-pill-solid">
                العودة إلى الرئيسية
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

        {matchedProject && (
          <div style={{ maxWidth: 680, margin: '48px auto 0' }}>
            <ProjectReferralCard project={matchedProject} />
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}