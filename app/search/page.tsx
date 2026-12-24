import { getArticles } from '@/app/data/getArticles'
import { Card } from '@/app/components/Cards'
import '@/app/home.css'
import NavBar from '@/app/components/NavBar'

export const revalidate = 60

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q = '' } = await searchParams
  const trimmed = q.trim()

  const posts = trimmed ? (await getArticles()).filter(a => (a.title + a.excerpt + a.category).toLowerCase().includes(trimmed.toLowerCase())) : []

  return (
    <div style={{ minHeight: '100vh', direction: 'rtl', background: 'var(--bg)' }}>
      <NavBar />
      <main style={{ maxWidth: 1040, margin: '0 auto', padding: '56px 20px 80px' }}>
        <h1 style={{ fontSize: 34, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 12 }}>
          نتائج البحث
        </h1>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 36 }}>
          {trimmed ? `الاستعلام: «${trimmed}» (${posts.length})` : 'أدخل كلمة للبحث في مقالات راووق.'}
        </p>

        {trimmed && posts.length === 0 ? (
          <p style={{ color: 'var(--text-tertiary)' }}>لا توجد نتائج مطابقة.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 16 }}>
            {posts.map(a => <Card key={a.slug} a={a} />)}
          </div>
        )}
      </main>
    </div>
  )
}
