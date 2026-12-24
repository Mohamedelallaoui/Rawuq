import { client } from '@/sanity/lib/client'
import PostCard from '@/app/components/PostCard'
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

  let posts: any[] = []
  try {
    posts = await client.fetch(
      `*[_type == "post" && $cat in categories[]->title] | order(publishedAt desc) {
        _id, title, slug, publishedAt, excerpt,
        "author": author->name,
        "categories": categories[]->title,
        "mainImage": mainImage.asset->url,
        "mainImageAlt": mainImage.alt
      }`,
      { cat: decodedCat }
    )
  } catch {
    posts = []
  }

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
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
            {posts.map((post: any, i: number) => (
              <div key={post._id} style={{ gridColumn: i === 0 ? '1 / -1' : 'auto' }}>
                <PostCard post={post} featured={i === 0} />
              </div>
            ))}
          </div>
        )}
        {matchedProject && <ProjectReferralCard project={matchedProject} />}
      </main>
    </div>
  )
}