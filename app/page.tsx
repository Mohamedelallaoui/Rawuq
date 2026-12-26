import Link from 'next/link'
import NavBar from './components/NavBar'
import Hero from './components/Hero'
import HomeShowcase from './components/HomeShowcase'
import Footer from './components/Footer'
import { getArticles } from './data/getArticles'
import { projects } from './config/projects'

export const revalidate = 60

export default async function Home() {
  const all = await getArticles()
  const lead = all[0]

  return (
    <div className="ft-page">
      <NavBar />

      {lead && (
        <div className="ft-ribbon">
          <span>جديد على راووق: {lead.title}</span>
          <Link href={`/posts/${lead.slug}`} className="ft-ribbon-link">
            اقرأ المقال ‹
          </Link>
        </div>
      )}

      <main>
        <Hero items={all.slice(0, 5)} />
        <HomeShowcase articles={all} projects={projects} />
      </main>

      <Footer />
    </div>
  )
}
