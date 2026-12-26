import NavBar from './components/NavBar'
import SocialIcons from './components/SocialIcons'
import Hero from './components/Hero'
import { FeedCard, Cover } from './components/Cards'
import { getArticles } from './data/getArticles'
import './home.css'

export const revalidate = 60

export default async function Home() {
  const all = await getArticles()
  return (
    <div className="rq-page">
      <NavBar />
      <Hero items={all.slice(0, 6)} />
      <main>
        <section className="rq-feed-section" aria-label="أحدث المقالات">
          <div className="rq-section-head">
            <h2>أحدث المقالات</h2>
            <span>{all.length} مقال</span>
          </div>
          <div className="rq-feed">
            {all.map(a => <FeedCard key={a.slug} a={a} />)}
          </div>
        </section>
        <section className="rq-promo">
          <div className="rq-wall">{all.slice(-9).map(a => <Cover key={a.slug} a={a} />)}</div>
          <img src="/logo.svg" alt="راووق" className="logo" />
          <p>تقنية وعلوم بالعربية، مع روابط للتعمق.</p>
        </section>
      </main>
      <footer><SocialIcons color="#a1a1a6" /><p>© {new Date().getFullYear()} راووق</p></footer>
    </div>
  )
}
