'use client'
import { useState } from 'react'
import Link from 'next/link'
import SocialIcons from './SocialIcons'

const FOOTER_COLUMNS = [
  {
    id: 'sections',
    title: 'الأقسام',
    links: [
      { label: 'أخبار', href: `/category/${encodeURIComponent('أخبار')}` },
      { label: 'التقنية', href: `/category/${encodeURIComponent('التقنية')}` },
      { label: 'العلوم', href: `/category/${encodeURIComponent('العلوم')}` },
      { label: 'الأعمال', href: `/category/${encodeURIComponent('الأعمال')}` },
      { label: 'الاقتصاد', href: `/category/${encodeURIComponent('الاقتصاد')}` },
    ],
  },
  {
    id: 'explore',
    title: 'استكشف أكثر',
    links: [
      { label: 'الذكاء الاصطناعي', href: `/category/${encodeURIComponent('الذكاء الاصطناعي')}` },
      { label: 'الفن', href: `/category/${encodeURIComponent('الفن')}` },
      { label: 'اللعب', href: `/category/${encodeURIComponent('اللعب')}` },
      { label: 'آراء', href: `/category/${encodeURIComponent('آراء')}` },
      { label: 'المجتمع', href: `/category/${encodeURIComponent('المجتمع')}` },
    ],
  },
  {
    id: 'projects',
    title: 'مشاريع راووق',
    links: [
      { label: 'كل المشاريع', href: '/projects' },
      { label: 'محرّر الفيديو السريع', href: '/projects' },
      { label: 'مولّد العناوين والتفريغ', href: '/projects' },
      { label: 'مختبر الصور والبطاقات', href: '/projects' },
    ],
  },
  {
    id: 'about',
    title: 'عن راووق',
    links: [
      { label: 'الصفحة الرئيسية', href: '/' },
      { label: 'البحث في الأرشيف', href: '/search' },
      { label: 'لوحة المحتوى', href: '/studio' },
    ],
  },
]

export default function Footer() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({})

  const toggle = (id: string) => {
    setOpenIds(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <footer className="ft-footer">
      <div className="ft-footer-inner">
        <div className="ft-footnotes">
          <p>1. تُنشر مقالات راووق بشكل متجدد مع مراجعة تحريرية وروابط مرجعية للتعمق في المواضيع التقنية والعلمية.</p>
          <p>2. تتضمن موسوعة راووق مدخلات تمهيدية موصولة بمقالات ويكيبيديا العربية لتسهيل القراءة المتدرجة.</p>
          <p>3. أدوات ومشاريع راووق تعمل مباشرة عبر المتصفح لمساعدة صنّاع المحتوى العربي.</p>
        </div>

        <div className="ft-footer-cols">
          {FOOTER_COLUMNS.map(col => {
            const isOpen = Boolean(openIds[col.id])
            return (
              <div key={col.id} className={`ft-accordion-item${isOpen ? ' open' : ''}`}>
                <button
                  type="button"
                  className="ft-accordion-trigger"
                  onClick={() => toggle(col.id)}
                  aria-expanded={isOpen}
                >
                  <span>{col.title}</span>
                  <span className="ft-accordion-plus" aria-hidden="true">+</span>
                </button>
                <ul className="ft-accordion-content">
                  {col.links.map(link => (
                    <li key={link.label}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        <div className="ft-footer-bottom">
          <p>جميع الحقوق محفوظة © {new Date().getFullYear()} راووق.</p>
          <div className="ft-footer-links">
            <Link href="/projects">المشاريع</Link>
            <Link href="/search">البحث</Link>
            <SocialIcons color="#6e6e73" />
          </div>
        </div>
      </div>
    </footer>
  )
}
