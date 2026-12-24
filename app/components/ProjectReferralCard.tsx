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
      style={{
        border: '1px solid var(--border)',
        background: 'var(--card-bg)',
        borderRadius: 12,
        padding: compact ? '14px 16px' : '20px 24px',
        margin: compact ? '16px 0' : '32px 0',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: 'var(--accent)',
            background: 'rgba(0, 113, 227, 0.1)',
            padding: '2px 8px',
            borderRadius: 999,
          }}
        >
          {project.badge}
        </span>
        <Link
          href="/projects"
          style={{ fontSize: 12, color: 'var(--text-tertiary)', textDecoration: 'none' }}
        >
          كل المشاريع
        </Link>
      </div>

      <div>
        <h3 style={{ fontSize: compact ? 16 : 19, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
          {project.name}
        </h3>
        <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text-secondary)' }}>
          {project.tagline}
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            background: 'var(--accent)',
            color: '#fff',
            fontSize: 13,
            fontWeight: 700,
            padding: '8px 14px',
            borderRadius: 8,
            textDecoration: 'none',
          }}
        >
          افتح الأداة ←
        </a>
      </div>
    </aside>
  )
}
