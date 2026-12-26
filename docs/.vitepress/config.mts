import {defineConfig} from 'vitepress'
import {figure} from '@mdit/plugin-figure'
import {MermaidMarkdown, MermaidPlugin} from 'vitepress-plugin-mermaid'
import {groupIconMdPlugin, groupIconVitePlugin} from 'vitepress-plugin-group-icons'
import {tabsMarkdownPlugin} from 'vitepress-plugin-tabs'
import vitepressProtectPlugin from 'vitepress-protect-plugin'
import markdownItAbbr from 'markdown-it-abbr'
import markdownItDeflist from 'markdown-it-deflist'
import markdownItFootnote from 'markdown-it-footnote'
import markdownItIns from 'markdown-it-ins'
import markdownItMark from 'markdown-it-mark'
import markdownItSpoiler from '@traptitech/markdown-it-spoiler'
import markdownItSub from 'markdown-it-sub'
import markdownItSup from 'markdown-it-sup'
import markdownItTaskCheckbox from 'markdown-it-task-checkbox'
import markdownTimeline from 'vitepress-markdown-timeline'
import {nav, sidebar} from './configs'

const base = '/afterglow-journal/'

const emailIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M2 4h20v16H2V4zm2 2v.6l8 5 8-5V6H4zm0 2.9V18h16V8.9l-8 5-8-5z"/></svg>'
const academicIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 1 8l11 5 9-4.09V16h2V8L12 3zM5 15.18V19c0 1.1 3.13 2 7 2s7-.9 7-2v-3.82l-7 3.18-7-3.18z"/></svg>'

export default defineConfig({
  base,
  lang: 'zh-CN',
  title: "Dajie's Blog",
  description: '记录代码实践和工具用法，整理技术笔记和项目复盘。',
  head: [
    ['link', {rel: 'icon', type: 'image/jpeg', href: `${base}avatar.jpg`}],
    ['meta', {name: 'theme-color', content: '#3c8cff'}]
  ],
  cleanUrls: true,
  lastUpdated: false,
  ignoreDeadLinks: true,
  themeConfig: {
    nav,
    sidebar,
    outline: {
      level: [2, 4],
      label: '目录'
    },
    socialLinks: [
      {
        icon: {svg: academicIcon},
        link: 'https://afterglow-dot.github.io',
        ariaLabel: '我的学术主页'
      },
      {
        icon: 'github',
        link: 'https://github.com/Afterglow-Dot'
      },
      {
        icon: {svg: emailIcon},
        link: 'mailto:2026170686@mail.hfut.edu.cn',
        ariaLabel: '发送邮件'
      }
    ],
    footer: {
      copyright: `Copyright © ${new Date().getFullYear()} Dajie Li`
    },
    editLink: {
      pattern: 'https://github.com/Afterglow-Dot/afterglow-journal/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页'
    },
    docFooter: {
      prev: '上一篇文章',
      next: '下一篇文章'
    },
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色主题',
    darkModeSwitchTitle: '切换到深色主题',
    sidebarMenuLabel: '菜单',
    returnToTopLabel: '返回顶部',
    langMenuLabel: '切换语言',
    notFound: {
      quote: '您访问的页面不存在或已被移除',
      linkText: '返回首页',
      linkLabel: '返回首页'
    },
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Search'
          },
          modal: {
            displayDetails: '展开搜索详情',
            resetButtonTitle: '清除搜索条件',
            backButtonTitle: '返回上一级',
            noResultsText: '未搜索到相关结果',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    }
  },
  markdown: {
    math: true,
    lineNumbers: true,
    config: (md) => {
      md.use(figure)
      md.use(MermaidMarkdown)
      md.use(groupIconMdPlugin)
      md.use(tabsMarkdownPlugin)
      md.use(markdownItAbbr)
      md.use(markdownItDeflist)
      md.use(markdownItFootnote)
      md.use(markdownItIns)
      md.use(markdownItMark)
      md.use(markdownItSpoiler)
      md.use(markdownItSub)
      md.use(markdownItSup)
      md.use(markdownItTaskCheckbox)
      md.use(markdownTimeline)
    },
    image: {
      lazyLoading: true
    },
    container: {
      infoLabel: '信息',
      noteLabel: '备注',
      tipLabel: '提示',
      warningLabel: '警告',
      dangerLabel: '危险',
      detailsLabel: '详细信息',
      importantLabel: '重要',
      cautionLabel: '注意'
    }
  },
  vite: {
    plugins: [
      MermaidPlugin(),
      groupIconVitePlugin({
        customIcon: {
          '.c': 'vscode-icons:file-type-c',
          '.cpp': 'vscode-icons:file-type-cpp',
          '.java': 'vscode-icons:file-type-java',
          '.go': 'vscode-icons:file-type-go'
        }
      }),
      vitepressProtectPlugin({
        disableF12: true,
        disableCopy: false,
        disableSelect: false
      })
    ],
    optimizeDeps: {
      include: ['mermaid'],
      exclude: ['@nolebase/vitepress-plugin-enhanced-readabilities/client', 'vitepress', '@nolebase/ui']
    },
    ssr: {
      noExternal: ['mermaid', '@nolebase/vitepress-plugin-highlight-targeted-heading', '@nolebase/vitepress-plugin-enhanced-readabilities', '@nolebase/ui']
    }
  },
  sitemap: {
    hostname: 'https://afterglow-dot.github.io/afterglow-journal/'
  }
})
