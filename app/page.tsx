import { client } from '@/sanity/lib/client'
import NavBar from './components/NavBar'
import SocialIcons from './components/SocialIcons'
import ProjectReferralCard from './components/ProjectReferralCard'
import { projects } from './config/projects'
import { sampleArticles, type ArticleItem } from './data/sampleArticles'
import Link from 'next/link'

export const revalidate = 60

async function getPosts(): Promise<ArticleItem[]> {
  try {
    const raw = await client.fetch(`*[_type == "post"] | order(publishedAt desc) {
      _id, title, slug, publishedAt, excerpt,
      "author": author->name,
      "categories": categories[]->title,
      "mainImage": mainImage.asset->url,
      "mainImageAlt": mainImage.alt
    }`)
    if (!Array.isArray(raw) || raw.length === 0) return sampleArticles
    return raw.map((p: any, idx: number) => ({
      slug: p.slug?.current || `post-${idx}`,
      title: p.title || 'مقال تقني',
      excerpt: p.excerpt || '',
      category: p.categories?.[0] || 'التقنية',
      author: p.author || 'فريق راووق',
      publishedAt: p.publishedAt || new Date().toISOString(),
      image: p.mainImage || '/articles/hero-camera.jpg',
      imageAlt: p.mainImageAlt || p.title || 'صورة مقال',
      poster: idx > 0 && idx < 4,
      rank: idx > 0 && idx < 4 ? idx : undefined,
      projectName: projects[0]?.name,
      projectUrl: projects[0]?.url,
      body: p.excerpt ? [p.excerpt] : [],
    }))
  } catch {
    return sampleArticles
  }
}

export default async function Home() {
  const articles = await getPosts()
  const hero = articles[0]
  const topRanked = articles.filter(a => a.poster).slice(0, 3)
  const feed = articles.slice(1)

  return (
    <div style={{ minHeight: '100vh', direction: 'rtl', background: '#050507', color: '#f5f5f7' }}>
      <NavBar />

      {hero && (
        <section style={{ position: 'relative', minHeight: 540, overflow: 'hidden', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <img
            src={hero.image}
            alt={hero.imageAlt}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.72 }}
          />
          <div style={{
            position: 'relative',
            zIndex: 1,
            maxWidth: 1120,
            margin: '0 auto',
            padding: '120px 20px 44px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            background: 'linear-gradient(to top, rgba(5,5,7,0.96) 15%, rgba(5,5,7,0.35) 75%, transparent 100%)',
          }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#2997ff', marginBottom: 10 }}>
              {hero.badge || hero.category}
            </span>
            <h1 style={{ fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 800, maxWidth: 780, lineHeight: 1.2, marginBottom: 14 }}>
              {hero.title}
            </h1>
            <p style={{ fontSize: 15, color: 'rgba(245,245,247,0.82)', maxWidth: 620, lineHeight: 1.7, marginBottom: 22 }}>
              {hero.excerpt}
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link
                href={`/posts/${hero.slug}`}
                style={{ background: '#ffffff', color: '#050507', fontWeight: 800, fontSize: 14, padding: '11px 24px', borderRadius: 999, textDecoration: 'none' }}
              >
                اقرأ التغطية
              </Link>
              <a
                href={hero.projectUrl || projects[0].url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ background: 'rgba(41,151,255,0.2)', border: '1px solid rgba(41,151,255,0.55)', color: '#fff', fontWeight: 700, fontSize: 14, padding: '11px 22px', borderRadius: 999, textDecoration: 'none' }}
              >
                افتح {hero.projectName || projects[0].name}
              </a>
            </div>
          </div>
        </section>
      )}

      <main style={{ maxWidth: 1120, margin: '0 auto', padding: '40px 20px 72px' }}>
        <section style={{ marginBottom: 44 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
            <h2 style={{ fontSize: 22, fontWeight: 800 }}>الأكثر قراءة وإحالة</h2>
            <Link href="/projects" style={{ fontSize: 13, color: '#2997ff', textDecoration: 'none', fontWeight: 700 }}>
              كل المشاريع ›
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            {topRanked.map((item, idx) => (
              <Link
                key={item.slug}
                href={`/posts/${item.slug}`}
                style={{
                  position: 'relative',
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.12)',
                  aspectRatio: '3 / 4',
                  display: 'block',
                  textDecoration: 'none',
                  color: '#fff',
                  background: '#111318',
                }}
              >
                <img src={item.image} alt={item.imageAlt} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.9) 10%, transparent 60%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: 16,
                }}>
                  <span style={{ fontSize: 38, fontWeight: 900, lineHeight: 1, opacity: 0.9, marginBottom: 6 }}>
                    {item.rank || idx + 1}
                  </span>
                  <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.35 }}>{item.title}</div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>{item.category}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 18 }}>أحدث التقارير</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 16 }}>
            {feed.map(item => (
              <Link
                key={item.slug}
                href={`/posts/${item.slug}`}
                style={{
                  borderRadius: 14,
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.1)',
                  background: '#111318',
                  textDecoration: 'none',
                  color: '#f5f5f7',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <img src={item.image} alt={item.imageAlt} style={{ width: '100%', height: 170, objectFit: 'cover' }} />
                <div style={{ padding: 16 }}>
                  <span style={{ fontSize: 11, color: '#2997ff', fontWeight: 700 }}>{item.category}</span>
                  <h3 style={{ fontSize: 17, fontWeight: 700, margin: '6px 0 8px', lineHeight: 1.4 }}>{item.title}</h3>
                  <p style={{ fontSize: 13, color: 'rgba(245,245,247,0.72)', lineHeight: 1.6 }}>{item.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <ProjectReferralCard project={projects[0]} />
      </main>

      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.1)', padding: '28px 16px', textAlign: 'center', background: '#0b0c10' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
          <SocialIcons color="rgba(255,255,255,0.65)" />
        </div>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
          © {new Date().getFullYear()} راووق. جميع الحقوق محفوظة.
        </p>
      </footer>
    </div>
  )
}