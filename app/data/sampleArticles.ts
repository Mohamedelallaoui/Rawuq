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

// Placeholder demo articles removed from production listings.
export const sampleArticles: ArticleItem[] = []
