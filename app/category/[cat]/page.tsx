import { getArticles } from '@/app/data/getArticles'
import { Card } from '@/app/components/Cards'
import '@/app/home.css'
import { categories } from '@/app/config/categories'
import NavBar from '@/app/components/NavBar'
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

  const posts = (await getArticles()).filter(a => a.category === decodedCat || categories.find(c => c.name === decodedCat)?.sub.includes(a.category))

  const matchedProject =
    projects.find(p => p.categories.includes(decodedCat)) || projects[0]

  return (
    <div style={{ minHeight: '100vh', direction: 'rtl', background: 'var(--bg)' }}>
      <NavBar />
      <main style={{ maxWidth: 980, margin: '0 auto', padding: '60px 24px' }}>
        <h1 style={{
          fontSize: 40, fontWeight: 700,
          color: 'var(--text-primary)', marginBottom: 48
        }}>
          {decodedCat}
        </h1>
        {posts.length === 0 ? (
          <p style={{ color: 'var(--text-tertiary)' }}>لا توجد مقالات في هذا القسم بعد.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 16 }}>
            {posts.map(a => <Card key={a.slug} a={a} />)}
          </div>
        )}
        {matchedProject && <ProjectReferralCard project={matchedProject} />}
      </main>
    </div>
  )
}