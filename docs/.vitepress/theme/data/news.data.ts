import {createContentLoader} from 'vitepress'

export interface NewsItem {
  title: string
  url: string
  date: string
  time: string
  description: string
}

declare const data: NewsItem[]
export {data}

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

export default createContentLoader('news/20*.md', {
  transform(raw): NewsItem[] {
    return raw
      .map(({url, frontmatter}) => {
        const {date, time} = normalizeDate(frontmatter.date)
        return {
          title: String(frontmatter.title ?? '最新动态'),
          url,
          date,
          time,
          description: String(frontmatter.description ?? '')
        }
      })
      .sort((a, b) => b.date.localeCompare(a.date))
  }
})
