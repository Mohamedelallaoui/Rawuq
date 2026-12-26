import Link from 'next/link'
import { client } from '@/sanity/lib/client'
import { urlFor } from '@/sanity/lib/image'
import { notFound } from 'next/navigation'
import { PortableText, type PortableTextComponents } from '@portabletext/react'
import NavBar from '@/app/components/NavBar'
import Footer from '@/app/components/Footer'
import CopyLinkButton from '@/app/components/CopyLinkButton'
import ProjectReferralCard from '@/app/components/ProjectReferralCard'
import { ArticleCard, Cover, formatArabicDate } from '@/app/components/Cards'
import { matchesCategory } from '@/app/config/categories'
import { projects } from '@/app/config/projects'
import { getArticles, localArticles } from '@/app/data/getArticles'

export const revalidate = 60
export const dynamicParams = true

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h1: ({ children }) => <h2>{children}</h2>,
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    h4: ({ children }) => <h3>{children}</h3>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  list: {
    bullet: ({ children }) => <ul>{children}</ul>,
  },
  listItem: {
    bullet: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => <strong style={{ fontWeight: 700, color: '#000' }}>{children}</strong>,
    link: ({ value, children }) => (
      <a href={value?.href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null
      const src = urlFor(value).width(1200).auto('format').quality(85).url()
      return (
        <figure style={{ margin: '30px 0' }}>
          <img
            src={src}
            alt={value.alt || ''}
            style={{ width: '100%', borderRadius: 18, display: 'block', boxShadow: 'var(--shadow-card)' }}
          />
          {value.alt && (
            <figcaption style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 10, textAlign: 'center' }}>
              {value.alt}
            </figcaption>
          )}
        </figure>
      )
    },
  },
}

interface SanityPost {
  title?: string
  publishedAt?: string
  excerpt?: string
  author?: string
  categories?: string[]
  mainImage?: { asset?: unknown; alt?: string }
  mainImageAlt?: string
  body?: Parameters<typeof PortableText>[0]['value']
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  let post: SanityPost | null = null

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
  const publishedAt = post?.publishedAt || sample?.publishedAt || ''
  const excerpt = post?.excerpt || sample?.excerpt || ''
  const image = post
    ? post.mainImage?.asset
      ? urlFor(post.mainImage).width(1400).auto('format').quality(85).url()
      : '/articles/hero-camera.jpg'
    : sample?.image || ''
  const imageAlt = post?.mainImageAlt || sample?.imageAlt || title
  const body = post?.body
  const paragraphs = sample?.body || []
  const formattedDate = formatArabicDate(publishedAt)

  const matchedProject =
    projects.find(p => p.categories.some(c => matchesCategory(category, c))) || projects[0]

  const allArticles = await getArticles()
  const related = allArticles.filter(a => a.slug !== slug).slice(0, 3)

  return (
    <div className="ft-page">
      <NavBar />

      <article>
        <header className="ft-article-header">
          <Link
            href={`/category/${encodeURIComponent(category)}`}
            className="ft-eyebrow"
            style={{ textDecoration: 'none' }}
          >
            {category}
          </Link>
          <h1 className="ft-article-title">{title}</h1>
          {excerpt && (
            <p className="ft-subhead" style={{ margin: '0 0 22px', maxWidth: 'none' }}>
              {excerpt}
            </p>
          )}
          <div className="ft-article-byline">
            <span>
              {author}
              {formattedDate ? ` · ${formattedDate}` : ''}
            </span>
            <CopyLinkButton />
          </div>
        </header>

        <div className="ft-article-cover-wrap">
          <div className="ft-article-cover-frame">
            {image ? (
              <img src={image} alt={imageAlt} className="ft-cover" />
            ) : sample ? (
              <Cover a={sample} />
            ) : null}
          </div>
        </div>

        <div className="ft-article-body">
          {body ? (
            <PortableText value={body} components={portableTextComponents} />
          ) : (
            paragraphs.map((p, idx) => <p key={idx}>{p}</p>)
          )}

          {sample?.wiki && (
            <div style={{ marginTop: 28 }}>
              <a
                href={sample.wiki}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-outline"
              >
                <span>اقرأ المزيد في ويكيبيديا العربية</span>
                <span aria-hidden="true">←</span>
              </a>
            </div>
          )}

          <ProjectReferralCard project={matchedProject} />
        </div>
      </article>

      {related.length > 0 && (
        <section className="ft-related-section" aria-label="مقالات مقترحة">
          <div className="ft-related-inner">
            <h2 className="ft-h2" style={{ textAlign: 'center', marginBottom: 28 }}>
              اقرأ أيضاً
            </h2>
            <div className="ft-articles-grid">
              {related.map(item => (
                <ArticleCard key={item.slug} a={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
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
          .filter((post: { slug?: unknown }) => typeof post?.slug === 'string' && post.slug.length > 0)
          .map((post: { slug: string }) => ({ slug: post.slug }))
      : []
    return [...sampleSlugs, ...sanitySlugs]
  } catch (err) {
    console.error('Failed to fetch static params from Sanity:', err)
    return sampleSlugs
  }
}