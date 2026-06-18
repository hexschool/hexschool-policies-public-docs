import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { site } from './src/site.config.js'
import { allRoutes } from './src/products.config.js'

// 需要列入 sitemap 的所有路由 —— 直接由產品註冊表推導，新增產品 / 文件會自動更新。
const ROUTES = allRoutes()

// vite-ssg 會在 build 階段把每條路由預渲染成靜態 HTML，
// 產物在 dist/，可直接部署到 GitHub Pages / Cloudflare Pages / 任何靜態主機。
export default defineConfig({
  plugins: [vue()],
  ssgOptions: {
    formatting: 'minify',
    // build 完成後，依 site.config.js 的 siteUrl 產生 sitemap.xml 與 robots.txt
    onFinished() {
      const dist = resolve(process.cwd(), 'dist')
      const urls = ROUTES.map(
        (p) => `  <url>\n    <loc>${site.siteUrl}${p}</loc>\n  </url>`
      ).join('\n')
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      writeFileSync(resolve(dist, 'sitemap.xml'), sitemap)

      const robots = `User-agent: *\nAllow: /\n\nSitemap: ${site.siteUrl}/sitemap.xml\n`
      writeFileSync(resolve(dist, 'robots.txt'), robots)
    },
  },
})
