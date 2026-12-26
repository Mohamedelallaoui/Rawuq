export const categories = [
  {
    name: 'أخبار',
    sub: ['عاجل', 'تغطيات', 'متابعات'],
  },
  {
    name: 'التقنية',
    sub: ['الذكاء الاصطناعي', 'الهواتف', 'الحواسيب', 'التطبيقات', 'الألعاب الإلكترونية'],
  },
  {
    name: 'الأعمال',
    sub: ['الشركات الناشئة', 'ريادة الأعمال', 'الاستثمار', 'إدارة الأعمال'],
  },
  {
    name: 'الاقتصاد',
    sub: ['الأسواق المالية', 'العملات', 'النفط والطاقة', 'الاقتصاد العالمي'],
  },
  {
    name: 'اللعب',
    sub: ['ألعاب الفيديو', 'الرياضة الإلكترونية', 'ألعاب الطاولة', 'الترفيه'],
  },
  {
    name: 'الطبخ',
    sub: ['وصفات', 'مطاعم', 'ثقافة الطعام', 'التغذية'],
  },
  {
    name: 'الفن',
    sub: ['الموسيقى', 'السينما', 'التصوير', 'الفن الرقمي'],
  },
  {
    name: 'آراء',
    sub: ['مقالات رأي', 'تحليلات', 'نقاشات', 'مقابلات'],
  },
  {
    name: 'العلوم',
    sub: ['الفضاء', 'الطب', 'البيئة', 'الفيزياء'],
  },
  {
    name: 'المجتمع',
    sub: ['التعليم', 'الصحة', 'السياسة', 'الثقافة'],
  },
]

export function normalizeCategory(name: string): string {
  const trimmed = name.trim()
  return trimmed.startsWith('ال') && trimmed.length > 3 ? trimmed.slice(2) : trimmed
}

export function matchesCategory(articleCategory: string, targetCategory: string): boolean {
  const normArticle = normalizeCategory(articleCategory)
  const normTarget = normalizeCategory(targetCategory)
  if (normArticle === normTarget) return true
  const parent = categories.find(c => normalizeCategory(c.name) === normTarget)
  return parent ? parent.sub.some(s => normalizeCategory(s) === normArticle) : false
}