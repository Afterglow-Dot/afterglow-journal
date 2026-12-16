import {readdirSync, readFileSync} from 'node:fs'
import {join, relative} from 'node:path'
import {fileURLToPath} from 'node:url'
import type {DefaultTheme} from 'vitepress'

interface SidebarPost {
  title: string
  date: string
  link: string
}

const docsRoot = fileURLToPath(new URL('../../', import.meta.url))
const blogRoot = fileURLToPath(new URL('../../blog', import.meta.url))

function readFrontmatterValue(frontmatter: string, key: string): string {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))
  if (!match) {
    return ''
  }
  return match[1].trim().replace(/^(['"])(.*)\1$/, '$2')
}

function normalizeDate(value: string): string {
  const match = value.match(/^(\d{4}-\d{2}-\d{2})/)
  return match ? match[1] : ''
}

function collectPosts(dir: string): SidebarPost[] {
  return readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
    const filePath = join(dir, entry.name)
    if (entry.isDirectory()) {
      return collectPosts(filePath)
    }
    if (!entry.isFile() || !entry.name.endsWith('.md') || entry.name === 'index.md') {
      return []
    }
    const content = readFileSync(filePath, 'utf8')
    const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
    const date = normalizeDate(readFrontmatterValue(frontmatter, 'date'))
    const title = readFrontmatterValue(frontmatter, 'title') || entry.name.replace(/\.md$/, '')
    const link = `/${relative(docsRoot, filePath).replace(/\\/g, '/').replace(/\.md$/, '')}`
    return [{title, date, link}]
  })
}

const posts = collectPosts(blogRoot)
const postsByYear = new Map<string, SidebarPost[]>()

for (const post of posts) {
  const year = post.date.slice(0, 4) || '未分类'
  const list = postsByYear.get(year) ?? []
  list.push(post)
  postsByYear.set(year, list)
}

const years = [...postsByYear.keys()].sort((a, b) => b.localeCompare(a))

export const sidebar: DefaultTheme.Config['sidebar'] = {
  '/blog/': [
    {
      text: '全部文章',
      link: '/blog/'
    },
    ...years.map((year) => {
      const items = postsByYear.get(year) ?? []
      return {
        text: year,
        collapsed: false,
        items: items
          .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
          .map((post) => ({
            text: post.date ? `${post.date}｜${post.title}` : post.title,
            link: post.link
          }))
      }
    })
  ]
}
