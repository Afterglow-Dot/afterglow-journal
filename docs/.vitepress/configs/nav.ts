import type {DefaultTheme} from 'vitepress'

export const nav: DefaultTheme.Config['nav'] = [
  {
    text: 'Home',
    link: '/'
  },
  {
    text: 'News',
    link: '/news/'
  },
  {
    text: 'Blog',
    link: '/blog/'
  },
  {
    text: 'Projects',
    link: '/projects/'
  },
  {
    text: 'Publications',
    link: '/publications'
  }
]

export const breadcrumbTitle: Record<string, string> = {
  '/news': 'News', 
  '/blog': 'Blog',
  '/projects': 'Projects',
  '/publications': 'Publications'
}
