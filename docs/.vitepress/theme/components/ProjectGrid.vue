<template>
  <div class="project-page">
    <header class="project-hero">
      <p class="project-kicker">PROJECTS</p>
      <h1>Projects</h1>
      <p>科研探索和代码实践的记录，持续整理中。</p>
    </header>

    <div class="project-grid">
      <article v-for="(project, index) in projects" :key="project.title" class="project-card">
        <div class="project-top">
          <span class="project-index">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="project-status" :class="project.statusType">{{ project.status }}</span>
        </div>
        <h2>{{ project.title }}</h2>
        <p class="project-description">{{ project.description }}</p>
        <div class="project-footer">
          <div class="project-tags">
            <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
          </div>
          <a v-if="project.link" :href="resolve(project.link)" class="project-link" :target="project.internal ? undefined : '_blank'" :rel="project.internal ? undefined : 'noopener noreferrer'">
            {{ project.internal ? '查看站点 →' : '访问 →' }}
          </a>
        </div>
      </article>
    </div>

    <p class="project-note">更多科研项目和代码实践正在整理中，欢迎通过邮件交流。</p>
  </div>
</template>

<script setup lang="ts">
import {withBase} from 'vitepress'

interface Project {
  title: string
  description: string
  tags: string[]
  status: string
  statusType: 'active' | 'pending'
  link?: string
  internal?: boolean
}

const projects: Project[] = [
  {
    title: '个人博客 V2',
    description: '基于 VitePress 搭建的个人站点，记录学习笔记、科研进展和生活随笔，支持文章检索、标签分类和音乐播放。',
    tags: ['VitePress', 'Vue', 'TypeScript'],
    status: '维护中',
    statusType: 'active',
    link: '/',
    internal: true
  },
  {
    title: '科研项目',
    description: '研究生阶段的科研工作正在整理中，后续会补充论文阅读、实验记录和代码实践。',
    tags: ['通信工程', '信号处理'],
    status: '整理中',
    statusType: 'pending'
  }
]

const resolve = (link: string) => (link.startsWith('/') ? withBase(link) : link)
</script>

<style scoped>
.project-page {
  max-width: 860px;
  margin: 0 auto;
  padding-bottom: 32px;
}

.project-hero {
  padding: 12px 0 28px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.project-kicker {
  margin: 0 0 8px;
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.18em;
}

.project-hero h1 {
  margin: 0;
  border: 0;
  padding: 0;
  font-size: 38px;
  line-height: 1.2;
}

.project-hero p:last-child {
  margin: 10px 0 0;
  color: var(--vp-c-text-2);
  font-size: 15px;
}

.project-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  margin-top: 26px;
}

.project-card {
  display: flex;
  flex-direction: column;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: var(--vp-c-bg-soft);
  padding: 20px;
  transition: border-color 0.25s, transform 0.25s;
}

.project-card:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-3px);
}

.project-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.project-index {
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
}

.project-status {
  border-radius: 999px;
  padding: 2px 9px;
  font-size: 11px;
}

.project-status.active {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.project-status.pending {
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-3);
}

.project-card h2 {
  margin: 16px 0 0;
  border: 0;
  padding: 0;
  font-size: 20px;
  line-height: 1.4;
}

.project-description {
  flex: 1;
  margin: 8px 0 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.7;
}

.project-footer {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin-top: 18px;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.project-tags span {
  border-radius: 5px;
  background: var(--vp-c-bg);
  padding: 2px 7px;
  color: var(--vp-c-text-3);
  font-size: 11px;
}

.project-link {
  flex: none;
  color: var(--vp-c-brand-1);
  font-size: 12px;
  text-decoration: none;
}

.project-link:hover {
  text-decoration: underline;
}

.project-note {
  margin: 26px 0 0;
  color: var(--vp-c-text-3);
  font-size: 13px;
  text-align: center;
}

@media (max-width: 640px) {
  .project-hero h1 {
    font-size: 30px;
  }

  .project-grid {
    grid-template-columns: 1fr;
  }
}
</style>
