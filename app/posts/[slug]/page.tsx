import { client } from '@/sanity/lib/client'
import { notFound } from 'next/navigation'
import { PortableText } from '@portabletext/react'
import NavBar from '@/app/components/NavBar'
import ProjectReferralCard from '@/app/components/ProjectReferralCard'
import { projects } from '@/app/config/projects'
import { sampleArticles } from '@/app/data/sampleArticles'

export const revalidate = 60

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  let post: any = null

  try {
    post = await client.fetch(
      `*[_type == "post" && slug.current == $slug][0]{
        title,
        publishedAt,
        excerpt,
        "author": author->name,
        "categories": categories[]->title,
        "mainImage": mainImage.asset->url,
        "mainImageAlt": mainImage.alt,
        body
      }`,
      { slug }
    )
  } catch {
    post = null
  }

  const sample = sampleArticles.find(a => a.slug === slug)
  if (!post && !sample) return notFound()

  const title = post?.title || sample!.title
  const category = post?.categories?.[0] || sample!.category
  const author = post?.author || sample!.author
  const publishedAt = post?.publishedAt || sample!.publishedAt
  const image = post?.mainImage || sample!.image
  const imageAlt = post?.mainImageAlt || sample!.imageAlt
  const body = post?.body
  const paragraphs = sample?.body || []

  const matchedProject =
    projects.find(p => p.categories.includes(category)) || projects[0]

  return (
    <div style={{ minHeight: '100vh', direction: 'rtl', background: '#050507', color: '#f5f5f7' }}>
      <NavBar />
      <main style={{ maxWidth: 740, margin: '0 auto', padding: '56px 24px 80px' }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#2997ff', display: 'block', marginBottom: 12 }}>
          {category}
        </span>
        <h1 style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.25, marginBottom: 14 }}>
          {title}
        </h1>
        <p style={{ fontSize: 13, color: 'rgba(245,245,247,0.6)', marginBottom: 28, borderBottom: '1px solid rgba(255,255,255,0.12)', paddingBottom: 20 }}>
          {author} · {new Date(publishedAt).toLocaleDateString('ar-MA', { month: 'long', day: 'numeric', year: 'numeric' })}
        </p>

        {image && (
          <img
            src={image}
            alt={imageAlt}
            style={{ width: '100%', maxHeight: 440, objectFit: 'cover', borderRadius: 16, marginBottom: 36 }}
          />
        )}

        {body ? (
          <div style={{ fontSize: 18, lineHeight: 2, color: 'rgba(245,245,247,0.88)' }}>
            <PortableText value={body} />
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontSize: 18, lineHeight: 1.95, color: 'rgba(245,245,247,0.88)' }}>
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        )}

        <ProjectReferralCard project={matchedProject} />
      </main>
    </div>
  )
}

export async function generateStaticParams() {
  const sampleSlugs = sampleArticles.map(a => ({ slug: a.slug }))
  try {
    const posts = await client.fetch(`*[_type == "post" && defined(slug.current)]{ "slug": slug.current }`)
    const sanitySlugs = posts.map((post: { slug: string }) => ({ slug: post.slug }))
    return [...sampleSlugs, ...sanitySlugs]
  } catch {
    return sampleSlugs
  }
}