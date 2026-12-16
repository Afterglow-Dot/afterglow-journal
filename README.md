# My Personal Website (Modern Style)

English | [简体中文](README.zh-CN.md)

This is the source repository for my personal blog, built with [VitePress](https://vitepress.dev).  
It documents my study, research and life as a graduate student, and also shares reading notes, coding practice and everyday reflections.

- 🌐 Website: <https://afterglow-dot.github.io/afterglow-journal/>
- 📝 Focus: Graduate student in Communication Engineering, writing about study, research and life.

---

## 📁 Project Structure

| Directory / File | Purpose |
| :----------------- | :----------------------------------------------------- |
| `docs/` | Markdown content and VitePress site configuration |
| `docs/.vitepress/config.mts` | Global configuration: base path, navigation, Markdown plugins, search, sitemap |
| `docs/.vitepress/configs/` | Navigation bar and sidebar definitions |
| `docs/.vitepress/theme/` | Theme customization: layout, components, data loaders, styles, fonts |
| `docs/index.md` | Home page |
| `docs/publications.md` | Publications page |
| `docs/blog/` | Blog posts |
| `docs/news/` | News timeline entries |
| `docs/projects/` | Project showcase |
| `docs/public/` | Static assets: avatar, images, background music, etc. |
| `package.json` | Dependencies, scripts and site metadata |
| `pnpm-lock.yaml` | Dependency lockfile |
| `.github/workflows/build-and-deploy.yml` | GitHub Actions workflow for building and deployment |

---

## 🚀 Deployment

Every push to the `main` branch triggers GitHub Actions to build the website and deploy it to GitHub Pages automatically.

- Check deployment status on the **Actions** page of the GitHub repository.
- Once deployed, the website updates within 1-3 minutes.
- If Actions shows a red cross, click into the workflow run to read the error logs.

This blog is deployed as a project site. The `base` in `docs/.vitepress/config.mts` must match the repository name.

---

## 📄 License & Acknowledgements

- Theme: adapted from the [MinmusLin/MinmusLin.github.io](https://github.com/MinmusLin/MinmusLin.github.io) template.
- Framework: [VitePress](https://vitepress.dev), licensed under the MIT License.
- Site content (blog posts, images, etc.): copyright © Dajie Li.

---

© 2026 Dajie Li. All rights reserved.
