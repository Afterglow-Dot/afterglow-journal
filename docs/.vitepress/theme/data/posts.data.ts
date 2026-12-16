import {createContentLoader} from 'vitepress'

export interface BlogPost {
  title: string
  url: string
  date: string
  time: string
  description: string
  tags: string[]
  categories: string[]
  featured: boolean
}

declare const data: BlogPost[]
export {data}

function asArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map(item => String(item))
  }
  return value ? [String(value)] : []
}

function normalizeDate(value: unknown): { date: string; time: string } {
  if (value instanceof Date) {
    const iso = value.toISOString()
    return {date: iso.slice(0, 10), time: iso.slice(11, 16)}
  }
  const text = String(value ?? '').trim()
  const match = text.match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/)
  if (!match) {
    return {date: '', time: ''}
  }
  return {
    date: `${match[1]}-${match[2]}-${match[3]}`,
    time: match[4] ? `${match[4]}:${match[5]}` : ''
  }
}

export default createContentLoader('blog/**/*.md', {
  transform(raw): BlogPost[] {
    return raw
      .filter(({url}) => url !== '/blog' && !url.endsWith('/'))
      .map(({url, frontmatter}) => {
        const {date, time} = normalizeDate(frontmatter.date)
        return {
          title: String(frontmatter.title ?? '未命名文章'),
          url,
          date,
          time,
          description: String(frontmatter.description ?? ''),
          tags: asArray(frontmatter.tags),
          categories: asArray(frontmatter.categories),
          featured: frontmatter.featured === true || frontmatter.featured === 'true'
        }
      })
      .sort((a, b) => b.date.localeCompare(a.date))
  }
})
