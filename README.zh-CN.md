# 我的个人网站（现代风格）

[English](README.md) | 简体中文

这是我的个人博客仓库，基于 [VitePress](https://vitepress.dev) 搭建。  
网站用于记录研究生期间的学习、科研和生活，也会分享读书笔记、代码实践和日常思考。

- 🌐 网站地址：<https://afterglow-dot.github.io/afterglow-journal/>
- 📝 定位：研究生在读，通信工程，记录学习与生活。

---

## 📁 项目结构

| 目录 / 文件 | 作用 |
| :----------------- | :----------------------------------------------------- |
| `docs/` | 站点内容与 VitePress 配置根目录 |
| `docs/.vitepress/config.mts` | 全局配置：base 路径、导航、Markdown 插件、搜索、sitemap |
| `docs/.vitepress/configs/` | 导航栏与侧边栏配置 |
| `docs/.vitepress/theme/` | 主题目录：布局、组件、数据加载器、样式与字体 |
| `docs/index.md` | 首页 |
| `docs/publications.md` | 论文与出版物 |
| `docs/blog/` | 博客文章 |
| `docs/news/` | 新闻动态时间线 |
| `docs/projects/` | 项目展示 |
| `docs/public/` | 静态资源：头像、图片、背景音乐等 |
| `package.json` | 项目依赖、脚本与站点元信息 |
| `pnpm-lock.yaml` | 依赖版本锁定文件 |
| `.github/workflows/build-and-deploy.yml` | GitHub Actions 构建与部署工作流 |

---

## 🚀 部署方式

每次向 `main` 分支推送代码，GitHub Actions 都会自动构建网站并发布到 GitHub Pages，不需要手动操作。

- 查看部署状态：进入 GitHub 仓库的 **Actions** 页面。
- 部署成功后，网站会在 1-3 分钟内更新。
- 如果 Actions 显示红色叉号，可以点进去查看报错日志。

本站以项目页方式部署，`docs/.vitepress/config.mts` 中的 `base` 必须与仓库名保持一致。

---

## 📄 许可证与致谢

- 主题：基于 [MinmusLin/MinmusLin.github.io](https://github.com/MinmusLin/MinmusLin.github.io) 模板修改。
- 站点框架：[VitePress](https://vitepress.dev)，遵循 MIT 许可证。
- 本站内容（博客文章、图片等）版权归 Dajie Li 所有。

---

© 2026 Dajie Li. 保留所有权利。
