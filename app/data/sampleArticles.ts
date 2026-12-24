export interface ArticleItem {
  slug: string
  title: string
  excerpt: string
  category: string
  author: string
  publishedAt: string
  image: string
  imageAlt: string
  poster?: boolean
  rank?: number
  badge?: string
  projectName?: string
  projectUrl?: string
  body: string[]
  cover?: { word: string; colors: readonly string[] }
  wiki?: string
}

export const sampleArticles: ArticleItem[] = [
  {
    slug: 'rawuq-video-suite-launch',
    title: 'تعديل الفيديو السريع في المتصفح: كيف تختصر ساعات المونتاج',
    excerpt: 'نظرة عملية على سير عمل القصّ والتصدير المباشر للمنصات دون برامج ثقيلة، مع إحالة فورية إلى محرّر راووق.',
    category: 'التقنية',
    author: 'فريق راووق',
    publishedAt: '2026-12-20T10:00:00Z',
    image: '/articles/hero-camera.jpg',
    imageAlt: 'عدسة سينمائية وعتاد تصوير حديث',
    badge: 'راووق × أدواتنا',
    projectName: 'محرّر الفيديو السريع',
    projectUrl: 'https://edit.rawuq.example.com',
    body: [
      'لم يعد صناع المحتوى التقني بحاجة إلى نقل كل لقطة خام إلى حزمة مونتاج معقدة لمجرد اقتطاع مقدمة أو ضبط أبعاد النشر السريع.',
      'الجمع بين التغطية الخبرية والأدوات العملية يرفع قيمة المنصة: يقرأ الزائر مراجعة التصوير ثم ينتقل مباشرة إلى أداة الاختبار دون تشتيت.',
      'على Vercel تبقى واجهة المقالات فائقة السرعة، بينما تُدار المعالجة الثقيلة للفيديو في خدمة مستقلة أو عبر المتصفح.',
    ],
  },
  {
    slug: 'top-10-ai-video-workflows',
    title: 'أفضل 10 أدوات لتسريع المونتاج الذكي',
    excerpt: 'ترتيب عملي للأدوات التي تختصر التفريغ والقصّ وتهيئة المقاطع القصيرة.',
    category: 'الذكاء الاصطناعي',
    author: 'تحرير راووق',
    publishedAt: '2026-12-19T09:00:00Z',
    image: '/articles/poster-editor.jpg',
    imageAlt: 'موجات زمنية لتحرير الفيديو',
    poster: true,
    rank: 1,
    projectName: 'مولّد العناوين والتفريغ',
    projectUrl: 'https://captions.rawuq.example.com',
    body: [
      'أكبر وفر زمني في إنتاج الفيديو يأتي من أتمتة المسودة الأولى وترتيب المقاطع قبل التلوين النهائي.',
      'ننصح بدمج خطوة التفريغ النصي مع مراجعة بشرية سريعة للحفاظ على دقة المصطلحات التقنية العربية.',
    ],
  },
  {
    slug: 'flagship-camera-log-review',
    title: 'اختبار كاميرات الهواتف في الإضاءة المنخفضة',
    excerpt: 'مقارنة سريعة للنطاق الديناميكي وثبات التثبيت البصري أثناء الحركة.',
    category: 'الهواتف',
    author: 'مختبر راووق',
    publishedAt: '2026-12-18T08:00:00Z',
    image: '/articles/poster-phone.jpg',
    imageAlt: 'عدسات هاتف ذكي على سطح داكن',
    poster: true,
    rank: 2,
    projectName: 'مختبر الصور والبطاقات',
    projectUrl: 'https://kit.rawuq.example.com',
    body: [
      'التفاصيل في الظلال لم تعد تعتمد على حجم المستشعر وحده، بل على دمج الإطارات المتعددة وتقليل الضجيج دون تسطيح الملمس.',
    ],
  },
  {
    slug: 'edge-rendering-for-news-portals',
    title: 'لماذا تتفوق الحافة في مواقع الأخبار التقنية؟',
    excerpt: 'كيف تحافظ على زمن استجابة منخفض وقت الذروة مع تحديث مستمر للمحتوى.',
    category: 'الحواسيب',
    author: 'فريق راووق',
    publishedAt: '2026-12-17T07:00:00Z',
    image: '/articles/poster-edge.jpg',
    imageAlt: 'عقد حوسبة سحابية على الطرف',
    poster: true,
    rank: 3,
    projectName: 'محرّر الفيديو السريع',
    projectUrl: 'https://edit.rawuq.example.com',
    body: [
      'التخزين المؤقت الذكي وإعادة التوليد التدريجي يمنحان القارئ تجربة فورية حتى عند مشاركة المقال على الشبكات الاجتماعية.',
    ],
  },
]
