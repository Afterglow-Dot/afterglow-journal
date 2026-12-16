import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import {Underline} from '@theojs/lumen'
import {onMounted, watch, nextTick} from 'vue'
import {useRoute, inBrowser} from 'vitepress'
import ArticleMetadata from './components/ArticleMetadata.vue'
import BlogIndex from './components/BlogIndex.vue'
import Confetti from './components/Confetti.vue'
import FunctionPlot from './components/FunctionPlot.vue'
import NewsList from './components/NewsList.vue'
import PinYin from './components/PinYin.vue'
import ProjectGrid from './components/ProjectGrid.vue'
import {enhanceAppWithTabs} from 'vitepress-plugin-tabs/client'
import {NProgress} from 'nprogress-v2/dist/index.js'
import busuanzi from 'busuanzi.pure.js'
import mediumZoom from 'medium-zoom'
import 'nprogress-v2/dist/index.css'
import '@theojs/lumen/pic'
import './style.css'
import 'virtual:group-icons.css'
import 'vitepress-markdown-timeline/dist/theme/index.css'
import '@nolebase/vitepress-plugin-enhanced-readabilities/client/style.css'

export default {
  extends: DefaultTheme,
  Layout: Layout,
  enhanceApp: ({app, router}) => {
    enhanceAppWithTabs(app)
    app.component('ArticleMetadata', ArticleMetadata)
    app.component('BlogIndex', BlogIndex)
    app.component('Confetti', Confetti)
    app.component('FunctionPlot', FunctionPlot)
    app.component('NewsList', NewsList)
    app.component('PinYin', PinYin)
    app.component('ProjectGrid', ProjectGrid)
    app.component('Underline', Underline)
    if (inBrowser) {
      NProgress.configure({showSpinner: false})
      router.onBeforeRouteChange = () => {
        NProgress.start()
      }
      router.onAfterRouteChanged = () => {
        nextTick(() => busuanzi.fetch())
        NProgress.done()
      }
    }
  },
  setup() {
    const route = useRoute()
    const initZoom = () => {
      mediumZoom('.main img', {background: 'var(--vp-c-bg)'})
    }
    onMounted(() => {
      initZoom()
    })
    watch(
      () => route.path,
      () => nextTick(() => initZoom())
    )
  }
}
