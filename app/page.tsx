import NavBar from './components/NavBar'
import SocialIcons from './components/SocialIcons'
import Hero from './components/Hero'
import { Card, Cover } from './components/Cards'
import { getArticles } from './data/getArticles'
import './home.css'

export const revalidate = 60

export default async function Home() {
  const all = await getArticles()
  const rows = [
    { title: 'أفضل 10 مختارات', list: all.slice(0, 10), ranked: true },
    { title: 'موسوعة التقنية', list: all.filter(a => a.wiki).slice(0, 8) },
    { title: 'العلوم والحواسيب', list: all.filter(a => ['العلوم', 'الفضاء', 'الحواسيب'].includes(a.category)) },
  ]
  return (
    <div className="rq-page">
      <NavBar />
      <Hero items={all.slice(0, 6)} wall={all.slice(4, 16)} />
      <main>
        {rows.map(r => (
          <section key={r.title}>
            <h2>{r.title}</h2>
            <div className="rq-row">{r.list.map((a, n) => <Card key={a.slug} a={a} rank={r.ranked ? n + 1 : undefined} />)}</div>
          </section>
        ))}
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
