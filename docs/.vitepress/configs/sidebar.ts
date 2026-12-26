import {existsSync, readdirSync, readFileSync} from 'node:fs'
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
const notesRoot = fileURLToPath(new URL('../../notes', import.meta.url))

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

// ---------------------------------------------------------------------------
// Notes 知识库侧边栏：自动扫描 docs/notes/ 下的子文件夹
// 约定：一个子文件夹 = 一本手册；子文件夹里的 index.md 是手册首页，
// 其余 .md 按文件名排序；每篇的标题取正文第一个 "# xxx" 一级标题。
// 新增手册只需要在 docs/notes/ 下新建文件夹并放 index.md，不用改这里。
// ---------------------------------------------------------------------------

function readFirstHeading(filePath: string): string {
  const content = readFileSync(filePath, 'utf8')
  const match = content.match(/^#\s+(.+)$/m)
  return match ? match[1].trim() : ''
}

function toNoteLink(filePath: string): string {
  const link = `/${relative(docsRoot, filePath).replace(/\\/g, '/').replace(/\.md$/, '')}`
  // index.md 的地址是目录本身，例如 /notes/git/index -> /notes/git/
  return link.endsWith('/index') ? link.slice(0, -'index'.length) : link
}

function collectNotesSidebar(): DefaultTheme.SidebarItem[] {
  if (!existsSync(notesRoot)) {
    return []
  }
  const groups = readdirSync(notesRoot, {withFileTypes: true})
    .filter((entry) => entry.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((entry) => {
      const dirPath = join(notesRoot, entry.name)
      const indexPath = join(dirPath, 'index.md')
      const groupTitle = (existsSync(indexPath) && readFirstHeading(indexPath)) || entry.name
      const items = readdirSync(dirPath)
        .filter((name) => name.endsWith('.md') && name !== 'index.md')
        .sort((a, b) => a.localeCompare(b))
        .map((name) => {
          const filePath = join(dirPath, name)
          return {
            text: readFirstHeading(filePath) || name.replace(/\.md$/, ''),
            link: toNoteLink(filePath)
          }
        })
      return {
        text: groupTitle,
        collapsed: false,
        items: existsSync(indexPath)
          ? [{text: '手册首页', link: toNoteLink(indexPath)}, ...items]
          : items
      }
    })
  return [
    {
      text: '全部笔记',
      link: '/notes/'
    },
    ...groups
  ]
}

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
  ],
  '/notes/': collectNotesSidebar()
}
