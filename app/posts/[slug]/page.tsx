import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { notFound } from 'next/navigation'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import NavBar from '@/app/components/NavBar'
import ProjectReferralCard from '@/app/components/ProjectReferralCard'
import { matchesCategory } from '@/app/config/categories'
import { projects } from '@/app/config/projects'
import { localArticles } from '@/app/data/getArticles'
import { Cover } from '@/app/components/Cards'
import '@/app/home.css'

export const revalidate = 60
export const dynamicParams = true

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p style={{ margin: '0 0 20px', lineHeight: 2 }}>{children}</p>
    ),
    h1: ({ children }) => (
      <h2 style={{ fontSize: 30, fontWeight: 800, color: '#fff', margin: '36px 0 16px', lineHeight: 1.35 }}>
        {children}
      </h2>
    ),
    h2: ({ children }) => (
      <h2 style={{ fontSize: 25, fontWeight: 800, color: '#fff', margin: '32px 0 14px', lineHeight: 1.4 }}>
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 style={{ fontSize: 21, fontWeight: 700, color: '#f5f5f7', margin: '26px 0 12px', lineHeight: 1.45 }}>
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 style={{ fontSize: 18, fontWeight: 700, color: '#f5f5f7', margin: '22px 0 10px', lineHeight: 1.5 }}>
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote
        style={{
          borderRight: '4px solid #2997ff',
          paddingRight: 18,
          margin: '24px 0',
          color: 'rgba(245,245,247,0.82)',
          fontStyle: 'italic',
        }}
      >
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul style={{ margin: '0 0 22px', paddingRight: 24, listStyleType: 'disc', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {children}
      </ul>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li style={{ lineHeight: 1.9 }}>{children}</li>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong style={{ color: '#fff', fontWeight: 700 }}>{children}</strong>
    ),
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: '#2997ff', textDecoration: 'underline', textUnderlineOffset: 3 }}
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null
      const src = urlFor(value).width(1200).auto('format').quality(85).url()
      return (
        <figure style={{ margin: '28px 0' }}>
          <img
            src={src}
            alt={value.alt || ''}
            style={{ width: '100%', borderRadius: 14, display: 'block' }}
          />
          {value.alt && (
            <figcaption style={{ fontSize: 13, color: 'rgba(245,245,247,0.55)', marginTop: 8, textAlign: 'center' }}>
              {value.alt}
            </figcaption>
          )}
        </figure>
      )
    },
  },
}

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
        "publishedAt": coalesce(publishedAt, _createdAt),
        excerpt,
        "author": author->name,
        "categories": categories[]->title,
        mainImage,
        "mainImageAlt": mainImage.alt,
        body
      }`,
      { slug }
    )
  } catch (err) {
    console.error(`Failed to fetch Sanity post "${slug}":`, err)
    post = null
  }

  const sample = localArticles.find(a => a.slug === slug)
  if (!post && !sample) return notFound()

  const title = post?.title || sample?.title || 'مقال'
  const category = post?.categories?.[0] || sample?.category || 'التقنية'
  const author = post?.author || sample?.author || 'فريق راووق'
  const publishedAt = post?.publishedAt || sample?.publishedAt || null
  const image = post
    ? post.mainImage?.asset
      ? urlFor(post.mainImage).width(1400).auto('format').quality(85).url()
      : '/articles/hero-camera.jpg'
    : sample?.image
  const imageAlt = post?.mainImageAlt || sample?.imageAlt || title
  const body = post?.body
  const paragraphs = sample?.body || []

  const parsedDate = publishedAt ? new Date(publishedAt) : null
  const formattedDate =
    parsedDate && !Number.isNaN(parsedDate.getTime())
      ? parsedDate.toLocaleDateString('ar-MA', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        })
      : null

  const matchedProject =
    projects.find(p => p.categories.some(c => matchesCategory(category, c))) || projects[0]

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
          {author}
          {formattedDate ? ` · ${formattedDate}` : ''}
        </p>

        {image && (
          <img
            src={image}
            alt={imageAlt}
            style={{ width: '100%', maxHeight: 440, objectFit: 'cover', borderRadius: 16, marginBottom: 36 }}
          />
        )}

        {!image && sample && <div style={{ height: 320, borderRadius: 16, overflow: 'hidden', marginBottom: 36 }}><Cover a={sample} /></div>}

        {body ? (
          <div style={{ fontSize: 18, lineHeight: 2, color: 'rgba(245,245,247,0.88)' }}>
            <PortableText value={body} components={portableTextComponents} />
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, fontSize: 18, lineHeight: 1.95, color: 'rgba(245,245,247,0.88)' }}>
            {paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        )}

        {sample?.wiki && <p style={{ marginTop: 24 }}><a href={sample.wiki} target="_blank" rel="noopener noreferrer" style={{ color: '#0a84ff', fontWeight: 700 }}>اقرأ المزيد في ويكيبيديا</a></p>}

        <ProjectReferralCard project={matchedProject} />
      </main>
    </div>
  )
}

export async function generateStaticParams() {
  const sampleSlugs = localArticles.map(a => ({ slug: a.slug }))
  try {
    const posts = await client.fetch(
      `*[_type == "post" && defined(slug.current)]{ "slug": slug.current }`
    )
    const sanitySlugs = Array.isArray(posts)
      ? posts
          .filter((post: any) => typeof post?.slug === 'string' && post.slug.length > 0)
          .map((post: { slug: string }) => ({ slug: post.slug }))
      : []
    return [...sampleSlugs, ...sanitySlugs]
  } catch (err) {
    console.error('Failed to fetch static params from Sanity:', err)
    return sampleSlugs
  }
}