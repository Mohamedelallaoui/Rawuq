import Link from 'next/link'
import NavBar from '@/app/components/NavBar'
import ProjectReferralCard from '@/app/components/ProjectReferralCard'
import { projects } from '@/app/config/projects'

export default function ProjectsPage() {
  return (
    <div style={{ minHeight: '100vh', direction: 'rtl', background: 'var(--bg)' }}>
      <NavBar />
      <main style={{ maxWidth: 960, margin: '0 auto', padding: '56px 20px 80px' }}>
        <h1 style={{ fontSize: 36, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 10 }}>
          مشاريع راووق
        </h1>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 32, lineHeight: 1.7 }}>
          أدوات وخدمات مرتبطة بالمنصة الإخبارية، بما في ذلك موقع تعديل الفيديو السريع.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 16 }}>
          {projects.map(project => (
            <ProjectReferralCard key={project.id} project={project} compact />
          ))}
        </div>

        <div style={{ marginTop: 40 }}>
          <Link href="/" style={{ color: 'var(--accent)', textDecoration: 'none', fontWeight: 700 }}>
            ← العودة إلى الرئيسية
          </Link>
        </div>
      </main>
    </div>
  )
}
