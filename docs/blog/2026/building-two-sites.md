---
title: 搭建我的双站博客：Jekyll 学术主页 + VitePress 技术博客
date: '2026-12-25 20:00:00'
description: 记录从零搭建两个个人站点的过程。
tags: [VitePress, Jekyll, "GitHub Pages", 建站笔记]
categories: [技术实践]
---

<ArticleMetadata />

读研之后一直想搭建一个属于自己的网站。从 2026 年 10 月开始陆续搭建，最后做成了两个站：一个是基于 Jekyll + al-folio 的学术主页，一个是基于 VitePress 的技术博客。这篇文章记录一下两个站是怎么搭起来的、中间做过哪些改造，以及一些体会。

## 一、为什么拆成两个站

最初只想做一个个人主页，选了 [al-folio](https://github.com/alshedivat/al-folio) 主题。它几乎提供了学术主页需要的一切：About、News、CV、Projects、Publications、Blog、Links，还内置论文 BibTeX 管理、标签与分类归档、站内搜索、RSS、暗色模式、数学公式和响应式图片。

但用了一段时间发现，当我想放更多学习笔记和代码实践时，al-folio 就有点不合适了：

- 它更像一张「学术名片」，适合放简历、论文、动态，不适合承载一本本工具手册；
- 主题基于 Jekyll，改样式或加功能要写 Liquid 模板，本地构建还要准备 Ruby 和 ImageMagick 环境；
- 每次写长笔记，和学术主页的内容混在一起，分类会越来越乱。

于是又建了第二个仓库 `afterglow-journal`，用 VitePress 做技术博客。VitePress 基于 Vue 3 + Vite，Markdown 驱动、本地热更新快、可以直接写 Vue 组件、自带本地搜索，很适合长期写技术文章和知识库。

两个站都部署在 GitHub Pages 上：学术站在根路径 `https://afterglow-dot.github.io`，技术站作为项目页放在 `/afterglow-journal/`。

## 二、学术站：Jekyll + al-folio 的二次改造

学术站保留了 al-folio 的页面结构：About、News、Projects、Publications、CV、Links、Blog。在主题基础上做了几处定制：

1. **全站背景音乐**：在 `_config.yml` 里加了一段 `music` 配置，由 `_includes/header.liquid` 引入 `_includes/music.liquid` 标记，逻辑和样式分别放在 `assets/music/music.js` 和 `music.css`。以后换曲目只修改配置，不用修改模板。
2. **Links 导航页**：`_pages/links.md` 配合 `assets/js/` 下的几个脚本，做了时钟、分组标签页、动态背景、磁吸按钮、打字机文字等小交互，作为常用工具和友链的统一入口。
3. **首页加载动画**：新增 `_includes/loading-screen.liquid`，只在首页引入。

## 三、技术博客：在 VitePress 上做一套博客主题

VitePress 默认主题偏文档风格，我把 `docs/.vitepress/theme/` 改成了博客的样子：

- **首页**：加了 3 张 features 卡片，分别指向博客、笔记、项目；
- **按年份自动生成的博客侧边栏**：`configs/sidebar.ts` 扫描 `docs/blog/<年份>/*.md`，读取 front matter 里的 `date` 和 `title`，按年份分组、组内按日期倒序。新增文章只需要新建 markdown，不用改侧边栏配置；
- **Notes 知识库**：`docs/notes/` 按「一个文件夹 = 一本手册」组织，`sidebar.ts` 自动扫描目录生成侧边栏，新增手册不用改代码；
- **Projects 内容驱动**：`docs/projects/` 每个项目一个 markdown，`projects.data.ts` 用 `createContentLoader` 自动收集，卡片直接链接到详情页；

## 四、部署

两站各有一份 GitHub Actions 工作流，push 到 `main` 自动构建并发布到 GitHub Pages。

技术站作为项目页部署，`config.mts` 里的 `base` 必须和仓库名保持一致，写成 `/afterglow-journal/`，否则构建出来的静态资源路径会全部 404。

## 写在最后

最后两站的分工是：学术站保留生活随笔和学术动态，技术站专注技术文章、笔记和项目。

网站后面还会继续更新，先把这篇记下来吧——它也是这个技术博客的第一篇文章。
