<template>
  <div class="project-page">
    <header class="project-hero">
      <p class="project-kicker">PROJECTS</p>
      <h1>Projects</h1>
      <p>科研探索和代码实践的记录，持续整理中。</p>
    </header>

    <div v-if="projects.length" class="project-grid">
      <article v-for="(project, index) in projects" :key="project.url" class="project-card">
        <div class="project-top">
          <span class="project-index">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="project-status" :class="project.statusType">{{ project.status }}</span>
        </div>
        <h2>
          <a :href="withBase(project.url)">{{ project.title }}</a>
        </h2>
        <p class="project-description">{{ project.description }}</p>
        <div class="project-footer">
          <div class="project-tags">
            <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
          </div>
          <div class="project-links">
            <a v-if="project.repo" :href="project.repo" class="project-link" target="_blank" rel="noopener noreferrer">
              源码 →
            </a>
            <a :href="withBase(project.url)" class="project-link">查看详情 →</a>
          </div>
        </div>
      </article>
    </div>

    <p class="project-note">更多科研项目和代码实践正在整理中，欢迎通过邮件交流。</p>
  </div>
</template>

<script setup lang="ts">
import {withBase} from 'vitepress'
// 项目列表由 docs/projects/ 下的 markdown 自动生成（见 data/projects.data.ts）
import {data as projects} from '../data/projects.data'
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

.project-card h2 a {
  color: inherit;
  text-decoration: none;
}

.project-card h2 a:hover {
  color: var(--vp-c-brand-1);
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

.project-links {
  display: flex;
  flex: none;
  gap: 12px;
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
