import { client } from '@/sanity/lib/client'
import PostCard from '@/app/components/PostCard'
import NavBar from '@/app/components/NavBar'

export const revalidate = 60

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q = '' } = await searchParams
  const trimmed = q.trim()

  const posts = trimmed
    ? await client.fetch(
        `*[_type == "post" && (title match $term || excerpt match $term || pt::text(body) match $term)] | order(publishedAt desc) {
          _id, title, slug, publishedAt, excerpt,
          "author": author->name,
          "categories": categories[]->title,
          "mainImage": mainImage.asset->url,
          "mainImageAlt": mainImage.alt
        }`,
        { term: `*${trimmed}*` }
      )
    : []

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
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
            {posts.map((post: any) => (
              <PostCard key={post._id} post={post} size="medium" />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
