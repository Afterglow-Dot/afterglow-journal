import type {DefaultTheme} from 'vitepress'

export const nav: DefaultTheme.Config['nav'] = [
  {
    text: 'Home',
    link: '/'
  },
  {
    text: 'Blog',
    link: '/blog/'
  },
  {
    text: 'Notes',
    link: '/notes/'
  },
  {
    text: 'Projects',
    link: '/projects/'
  }
]

export const breadcrumbTitle: Record<string, string> = {
  '/blog': 'Blog',
  '/notes': 'Notes',
  '/projects': 'Projects'
}
