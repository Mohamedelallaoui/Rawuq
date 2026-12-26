'use client'
import Link from 'next/link'
import type { ProjectLink } from '../config/projects'

export default function ProjectReferralCard({
  project,
  compact = false,
}: {
  project: ProjectLink
  compact?: boolean
}) {
  return (
    <aside
      className="ft-referral-card"
      style={compact ? { margin: 0, height: '100%' } : undefined}
    >
      <div className="ft-referral-top">
        <span className="ft-referral-badge">{project.badge}</span>
        {!compact && (
          <Link href="/projects" className="ft-referral-all">
            كل المشاريع ‹
          </Link>
        )}
      </div>

      <div>
        <h3>{project.name}</h3>
        <p>{project.tagline}</p>
      </div>

      <div style={{ marginTop: 'auto', paddingTop: 6 }}>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-pill-solid"
        >
          <span>افتح الأداة</span>
          <span aria-hidden="true">←</span>
        </a>
      </div>
    </aside>
  )
}
