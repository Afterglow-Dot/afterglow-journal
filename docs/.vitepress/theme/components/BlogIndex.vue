<template>
  <div class="blog-index">
    <header class="blog-hero">
      <p class="blog-kicker">DAJIE'S BLOG</p>
      <h1>Dajie's Blog</h1>
      <p class="blog-subtitle">Coding, tools and site building</p>
      <p class="blog-intro">分享代码实践、工具用法和项目复盘。</p>
    </header>

    <div class="blog-toolbar">
      <label class="blog-search">
        <span class="sr-only">搜索文章</span>
        <input v-model.trim="query" type="search" placeholder="搜索标题或简介…"/>
        <button v-if="query" type="button" aria-label="清除搜索" @click="query = ''">×</button>
      </label>
      <p class="blog-count">{{ filteredPosts.length }} 篇文章</p>
    </div>

    <div class="filter-groups">
      <div class="filter-row">
        <span class="filter-label">标签</span>
        <div class="filter-options">
          <button type="button" :class="{active: !activeTag}" @click="activeTag = ''">全部</button>
          <button
            v-for="tag in tags"
            :key="tag"
            type="button"
            :class="{active: activeTag === tag}"
            @click="activeTag = activeTag === tag ? '' : tag"
          >
            # {{ tag }}
          </button>
        </div>
      </div>
      <div class="filter-row">
        <span class="filter-label">分类</span>
        <div class="filter-options">
          <button type="button" :class="{active: !activeCategory}" @click="activeCategory = ''">全部</button>
          <button
            v-for="category in categories"
            :key="category"
            type="button"
            :class="{active: activeCategory === category}"
            @click="activeCategory = activeCategory === category ? '' : category"
          >
            {{ category }}
          </button>
        </div>
      </div>
    </div>

    <a v-if="featured && !hasFilter" :href="withBase(featured.url)" class="featured-post">
      <span class="featured-badge">置顶</span>
      <h2>{{ featured.title }}</h2>
      <p>{{ featured.description }}</p>
      <p class="featured-meta">
        {{ formatDate(featured.date) }} · {{ featured.categories.join(' / ') }}
      </p>
    </a>

    <ul v-if="filteredPosts.length" class="blog-post-list">
      <li v-for="post in filteredPosts" :key="post.url" class="blog-post-item">
        <time :datetime="post.date" class="post-date">
          <span class="post-day">{{ post.date.slice(5) }}</span>
          <span class="post-year">{{ post.date.slice(0, 4) }}</span>
        </time>
        <div class="post-body">
          <h2>
            <a :href="withBase(post.url)">{{ post.title }}</a>
          </h2>
          <p class="post-description">{{ post.description }}</p>
          <p class="post-meta">
            <span v-for="tag in post.tags" :key="tag" class="post-tag"># {{ tag }}</span>
            <span v-if="post.categories.length" class="post-category">{{ post.categories.join(' / ') }}</span>
          </p>
        </div>
      </li>
    </ul>

    <p v-else class="blog-empty">没有找到匹配的文章，换个关键词或筛选条件试试。</p>
  </div>
</template>

<script setup lang="ts">
import {withBase} from 'vitepress'
import {computed, ref} from 'vue'
import {data as posts} from '../data/posts.data'
import {formatDate} from '../utils'

const query = ref('')
const activeTag = ref('')
const activeCategory = ref('')

const tags = computed(() => [...new Set(posts.flatMap(post => post.tags))])
const categories = computed(() => [...new Set(posts.flatMap(post => post.categories))])
const featured = computed(() => posts.find(post => post.featured))

const hasFilter = computed(() => Boolean(query.value || activeTag.value || activeCategory.value))

const filteredPosts = computed(() => {
  const keyword = query.value.toLowerCase()
  return posts.filter(post => {
    if (activeTag.value && !post.tags.includes(activeTag.value)) {
      return false
    }
    if (activeCategory.value && !post.categories.includes(activeCategory.value)) {
      return false
    }
    if (keyword) {
      const text = `${post.title} ${post.description} ${post.tags.join(' ')} ${post.categories.join(' ')}`.toLowerCase()
      return text.includes(keyword)
    }
    return true
  })
})
</script>

<style scoped>
.blog-index {
  max-width: 820px;
  margin: 0 auto;
  padding-bottom: 32px;
}

.blog-hero {
  padding: 12px 0 30px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.blog-kicker {
  margin: 0 0 8px;
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.18em;
}

.blog-hero h1 {
  margin: 0;
  border: 0;
  padding: 0;
  font-size: 40px;
  line-height: 1.15;
  letter-spacing: -0.01em;
}

.blog-subtitle {
  margin: 6px 0 0;
  color: var(--vp-c-text-3);
  font-size: 14px;
  letter-spacing: 0.04em;
}

.blog-intro {
  margin: 16px 0 0;
  max-width: 620px;
  color: var(--vp-c-text-2);
  font-size: 15px;
  line-height: 1.8;
}

.blog-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 0 10px;
}

.blog-search {
  position: relative;
  flex: 1;
  max-width: 340px;
}

.blog-search input {
  width: 100%;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  padding: 8px 30px 8px 12px;
  color: var(--vp-c-text-1);
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.blog-search input:focus {
  border-color: var(--vp-c-brand-1);
}

.blog-search button {
  position: absolute;
  top: 50%;
  right: 6px;
  transform: translateY(-50%);
  border: 0;
  background: transparent;
  color: var(--vp-c-text-3);
  cursor: pointer;
  font-size: 18px;
  line-height: 1;
}

.blog-count {
  margin: 0;
  color: var(--vp-c-text-3);
  font-size: 13px;
  white-space: nowrap;
}

.filter-groups {
  display: grid;
  gap: 8px;
  padding-bottom: 18px;
}

.filter-row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.filter-label {
  flex: none;
  width: 34px;
  padding-top: 4px;
  color: var(--vp-c-text-3);
  font-size: 12px;
}

.filter-options {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.filter-options button {
  border: 1px solid transparent;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  padding: 3px 10px;
  color: var(--vp-c-text-2);
  cursor: pointer;
  font-size: 12px;
  transition: color 0.2s, background 0.2s, border-color 0.2s;
}

.filter-options button:hover {
  color: var(--vp-c-brand-1);
}

.filter-options button.active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.featured-post {
  position: relative;
  display: block;
  margin: 6px 0 26px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 14px;
  background: linear-gradient(135deg, var(--vp-c-brand-soft), var(--vp-c-bg-soft) 70%);
  padding: 24px 26px;
  text-decoration: none;
  transition: border-color 0.25s, transform 0.25s;
}

.featured-post:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.featured-badge {
  position: absolute;
  top: 18px;
  right: 20px;
  border-radius: 999px;
  background: var(--vp-c-brand-1);
  padding: 2px 9px;
  color: #fff;
  font-size: 11px;
  letter-spacing: 0.08em;
}

.featured-post h2 {
  margin: 0 40px 8px 0;
  border: 0;
  padding: 0;
  color: var(--vp-c-text-1);
  font-size: 24px;
  line-height: 1.35;
}

.featured-post p {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.7;
}

.featured-meta {
  margin-top: 12px !important;
  color: var(--vp-c-text-3) !important;
  font-size: 12px !important;
}

.blog-post-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.blog-post-item {
  display: flex;
  gap: 22px;
  padding: 24px 0;
  border-top: 1px solid var(--vp-c-divider);
}

.post-date {
  display: flex;
  flex: none;
  width: 78px;
  flex-direction: column;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}

.post-day {
  font-size: 20px;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.post-year {
  margin-top: 2px;
  font-size: 12px;
}

.post-body {
  min-width: 0;
}

.post-body h2 {
  margin: 0;
  border: 0;
  padding: 0;
  font-size: 21px;
  line-height: 1.4;
}

.post-body h2 a {
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.post-body h2 a:hover {
  color: var(--vp-c-brand-1);
}

.post-description {
  margin: 7px 0 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.7;
}

.post-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  margin: 10px 0 0;
  color: var(--vp-c-text-3);
  font-size: 12px;
}

.post-tag {
  color: var(--vp-c-text-3);
}

.post-category {
  margin-left: auto;
}

.blog-empty {
  padding: 40px 0;
  color: var(--vp-c-text-3);
  text-align: center;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 640px) {
  .blog-hero h1 {
    font-size: 32px;
  }

  .blog-toolbar {
    align-items: stretch;
    flex-direction: column;
  }

  .blog-search {
    max-width: none;
  }

  .blog-post-item {
    gap: 14px;
    padding: 20px 0;
  }

  .post-date {
    width: 58px;
  }

  .post-day {
    font-size: 17px;
  }

  .post-body h2 {
    font-size: 18px;
  }

  .featured-post {
    padding: 20px;
  }

  .featured-post h2 {
    font-size: 20px;
  }
}
</style>
