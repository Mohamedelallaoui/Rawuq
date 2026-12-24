export interface ProjectLink {
  id: string
  name: string
  tagline: string
  url: string
  badge: string
  categories: string[]
}

export const projects: ProjectLink[] = [
  {
    id: 'video-editor',
    name: 'محرّر الفيديو السريع',
    tagline: 'قصّ ودمج المقاطع وتصديرها للمنصات الاجتماعية مباشرة من المتصفح.',
    url: 'https://edit.rawuq.example.com',
    badge: 'أداة مجانية',
    categories: ['التقنية', 'الفن', 'اللعب', 'الذكاء الاصطناعي'],
  },
  {
    id: 'ai-captions',
    name: 'مولّد العناوين والتفريغ',
    tagline: 'تفريغ صوتي عربي سريع وتوليد عناوين مختصرة للمقالات والمقاطع.',
    url: 'https://captions.rawuq.example.com',
    badge: 'تجريبي',
    categories: ['الذكاء الاصطناعي', 'الأعمال', 'المجتمع'],
  },
  {
    id: 'media-kit',
    name: 'مختبر الصور والبطاقات',
    tagline: 'إعداد أغلفة المقالات وبطاقات المشاركة بأبعاد متوافقة مع الشبكات.',
    url: 'https://kit.rawuq.example.com',
    badge: 'مشاريع راووق',
    categories: ['الفن', 'الاقتصاد', 'العلوم', 'آراء', 'الطبخ'],
  },
]
