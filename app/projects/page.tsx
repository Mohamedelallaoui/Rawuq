import Link from 'next/link'
import NavBar from '@/app/components/NavBar'
import Footer from '@/app/components/Footer'
import ProjectReferralCard from '@/app/components/ProjectReferralCard'
import { projects } from '@/app/config/projects'

export default function ProjectsPage() {
  return (
    <div className="ft-page">
      <NavBar />

      <section className="ft-page-band">
        <div className="ft-page-band-inner">
          <span className="ft-eyebrow">أدوات ومشاريع</span>
          <h1 className="ft-h1">مشاريع راووق</h1>
          <p className="ft-subhead">
            أدوات وخدمات مرتبطة بالمنصة الإخبارية، مصممة لتسهيل صناعة المحتوى العربي مباشرة من المتصفح.
          </p>
        </div>
      </section>

      <main className="ft-subpage-main">
        <div className="ft-projects-grid">
          {projects.map(project => (
            <ProjectReferralCard key={project.id} project={project} compact />
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <Link href="/" className="btn-pill-outline">
            ← العودة إلى الرئيسية
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  )
}
