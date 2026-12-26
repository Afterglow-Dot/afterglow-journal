// 读取 docs/projects/ 下的项目 markdown，供 ProjectGrid.vue 渲染项目卡片。
// 新增项目：在 docs/projects/ 新建一个 .md 文件（不要叫 index.md），front matter 字段如下：
//   title        卡片与详情页标题（必填）
//   description  卡片上的一句话简介
//   tags         技术标签数组，如 [VitePress, Vue]
//   status       卡片右上角状态文字，如 维护中 / 整理中
//   statusType   状态样式：active（高亮）或 pending（灰色）
//   importance   排序权重，数字越小越靠前（默认 999）
//   date         日期，可选，用于同权重时按时间倒序
//   repo         代码仓库或外部链接，可选，填写后卡片出现“源码 →”按钮
// 正文就是项目详情页内容，可以自由写 markdown。
import {createContentLoader} from 'vitepress'

export interface ProjectItem {
  title: string
  description: string
  url: string
  date: string
  tags: string[]
  status: string
  statusType: 'active' | 'pending'
  repo: string
  importance: number
}

declare const data: ProjectItem[]
export {data}

function asArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map(item => String(item))
  }
  return value ? [String(value)] : []
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10)
  }
  const text = String(value ?? '').trim()
  const match = text.match(/^(\d{4}-\d{2}-\d{2})/)
  return match ? match[1] : ''
}

export default createContentLoader('projects/*.md', {
  transform(raw): ProjectItem[] {
    return raw
      // 排除 /projects/ 目录页（index.md），它只负责展示卡片列表
      .filter(({url}) => url !== '/projects/' && !url.endsWith('/'))
      .map(({url, frontmatter}) => {
        const rawImportance = Number(frontmatter.importance)
        return {
          title: String(frontmatter.title ?? '未命名项目'),
          description: String(frontmatter.description ?? ''),
          url,
          date: normalizeDate(frontmatter.date),
          tags: asArray(frontmatter.tags),
          status: String(frontmatter.status ?? '整理中'),
          statusType: frontmatter.statusType === 'active' ? 'active' : 'pending',
          repo: String(frontmatter.repo ?? ''),
          importance: Number.isFinite(rawImportance) ? rawImportance : 999
        }
      })
      // 先按 importance 升序，其次按日期倒序，最后按标题排序，保证顺序稳定
      .sort((a, b) => a.importance - b.importance || b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
  }
})
