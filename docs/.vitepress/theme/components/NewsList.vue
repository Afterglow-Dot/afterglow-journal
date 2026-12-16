<template>
  <div class="news-index">
    <header class="news-hero">
      <p class="news-kicker">NEWS</p>
      <h1>News</h1>
      <p>记录学习、科研和生活中的重要节点。</p>
    </header>

    <ol v-if="news.length" class="news-timeline">
      <li v-for="item in news" :key="item.url">
        <div class="news-date">
          <span class="news-day">{{ item.date.slice(8) }}</span>
          <span class="news-month">{{ item.date.slice(0, 7) }}</span>
        </div>
        <div class="news-body">
          <h2>
            <a :href="withBase(item.url)">{{ item.title }}</a>
          </h2>
          <p v-if="item.description">{{ item.description }}</p>
        </div>
      </li>
    </ol>

    <p v-else class="news-empty">正在整理中，敬请期待。</p>
  </div>
</template>

<script setup lang="ts">
import {withBase} from 'vitepress'
import {data as news} from '../data/news.data'
</script>

<style scoped>
.news-index {
  max-width: 760px;
  margin: 0 auto;
  padding-bottom: 32px;
}

.news-hero {
  padding: 12px 0 30px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.news-kicker {
  margin: 0 0 8px;
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.18em;
}

.news-hero h1 {
  margin: 0;
  border: 0;
  padding: 0;
  font-size: 38px;
  line-height: 1.2;
}

.news-hero p:last-child {
  margin: 10px 0 0;
  color: var(--vp-c-text-2);
  font-size: 15px;
}

.news-timeline {
  position: relative;
  margin: 0;
  padding: 12px 0 0 0;
  list-style: none;
}

.news-timeline::before {
  position: absolute;
  top: 24px;
  bottom: 12px;
  left: 86px;
  width: 1px;
  background: var(--vp-c-divider);
  content: '';
}

.news-timeline li {
  position: relative;
  display: flex;
  gap: 24px;
  padding: 20px 0;
}

.news-timeline li::before {
  position: absolute;
  top: 29px;
  left: 82px;
  width: 9px;
  height: 9px;
  border: 2px solid var(--vp-c-bg);
  border-radius: 50%;
  background: var(--vp-c-brand-1);
  content: '';
}

.news-date {
  display: flex;
  flex: none;
  width: 70px;
  flex-direction: column;
  align-items: flex-end;
  padding-right: 0;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}

.news-day {
  font-size: 22px;
  font-weight: 600;
}

.news-month {
  margin-top: 2px;
  font-size: 11px;
}

.news-body {
  padding-left: 18px;
}

.news-body h2 {
  margin: 0;
  border: 0;
  padding: 0;
  font-size: 19px;
  line-height: 1.45;
}

.news-body h2 a {
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.news-body h2 a:hover {
  color: var(--vp-c-brand-1);
}

.news-body p {
  margin: 7px 0 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.7;
}

.news-empty {
  padding: 40px 0;
  color: var(--vp-c-text-3);
  text-align: center;
}

@media (max-width: 640px) {
  .news-hero h1 {
    font-size: 30px;
  }

  .news-timeline::before {
    left: 54px;
  }

  .news-timeline li {
    gap: 16px;
  }

  .news-timeline li::before {
    left: 50px;
  }

  .news-date {
    width: 44px;
  }

  .news-day {
    font-size: 18px;
  }

  .news-body {
    padding-left: 10px;
  }

  .news-body h2 {
    font-size: 17px;
  }
}
</style>
