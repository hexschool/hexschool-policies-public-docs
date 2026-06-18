import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import Home from './views/Home.vue'
import ProductView from './views/ProductView.vue'
import LegalView from './views/LegalView.vue'
import './styles.css'
import { products, SUPPORTED_LANGS, docPath } from './products.config.js'

// 路由設計（全部由 products.config.js 動態產生，新增產品 / 文件不需改這裡）：
//   /                      首頁，列出所有產品
//   /<slug>                單一產品的文件總覽（例：/discord）
//   /<slug>/<doc>          該產品文件，預設語系 zh-TW（例：/discord/terms）
//   /<slug>/<lang>/<doc>   該產品文件，其他語系（例：/discord/en/terms）
// 每條路由都是具體靜態網址，vite-ssg 會各自預渲染成可被搜尋引擎索引的 HTML。
const routes = [{ path: '/', name: 'home', component: Home }]

for (const product of products) {
  routes.push({
    path: `/${product.slug}`,
    name: `product-${product.slug}`,
    component: ProductView,
    props: { slug: product.slug },
  })

  for (const doc of Object.keys(product.docs)) {
    for (const lang of SUPPORTED_LANGS) {
      if (!product.docs[doc][lang]) continue
      routes.push({
        path: docPath(product.slug, doc, lang),
        name: `${product.slug}-${doc}-${lang}`,
        component: LegalView,
        props: { product: product.slug, doc, lang },
      })
    }
  }
}

export const createApp = ViteSSG(App, {
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
