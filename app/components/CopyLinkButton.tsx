'use client'
import { useToast } from './ToastContext'

export default function CopyLinkButton() {
  const showToast = useToast()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      showToast('تم نسخ رابط المقال')
    } catch {
      showToast('تعذّر نسخ الرابط، انسخه من شريط العنوان')
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="btn-pill-outline"
      style={{ padding: '7px 16px', fontSize: 12.5 }}
    >
      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>نسخ الرابط</span>
    </button>
  )
}
