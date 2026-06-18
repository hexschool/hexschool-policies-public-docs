// 產品註冊表 —— 本站每一項服務的法律文件都在這裡登記。
//
// 要新增一個產品（例如未來的 LINE Bot、API 服務…）的法律文件，只要三步：
//   1. 在 src/content/<slug>/ 放對應的 markdown：<doc>.zh-TW.md 與 <doc>.en.md
//   2. 在下方 products 陣列加一筆，填上 slug、名稱與各文件的 meta description
//   3. 完成。路由、首頁卡片、產品頁、sitemap 都會自動依此產生，無需改動其他程式。

// 支援的語系（zh-TW 為預設語系，網址不帶語系前綴）
export const SUPPORTED_LANGS = ['zh-TW', 'en']

// 各文件類型的預設標題（所有產品共用；個別產品可在 docs[doc][lang].title 覆寫）
export const docTitles = {
  terms: {
    'zh-TW': '服務條款',
    en: 'Terms of Service',
  },
  privacy: {
    'zh-TW': '隱私權政策',
    en: 'Privacy Policy',
  },
}

export const products = [
  {
    slug: 'discord',
    name: '六角學院 Discord Bot',
    nameEn: 'Hexschool Discord Bot',
    // 首頁產品卡片用的一句話介紹
    summary: 'Discord 伺服器機器人的服務條款與隱私權政策。',
    summaryEn: 'Terms of Service and Privacy Policy for the Discord server bot.',
    // 此產品文件的最後更新日期
    effectiveDate: '2026-06-15',
    // 此產品提供哪些文件，以及各語系的 meta description（標題沿用 docTitles，必要時可加 title 覆寫）
    docs: {
      terms: {
        'zh-TW': {
          description:
            '六角學院 Discord Bot 的服務條款，說明使用規範、Discord 平台政策、免責聲明與管轄等事項。',
        },
        en: {
          description:
            'Terms of Service for the Hexschool Discord Bot: acceptable use, Discord platform policies, disclaimers, and governing law.',
        },
      },
      privacy: {
        'zh-TW': {
          description:
            '六角學院 Discord Bot 的隱私權政策，說明處理的資料、用途、資料保留期間與你的權利。',
        },
        en: {
          description:
            'Privacy Policy for the Hexschool Discord Bot: what data we process, how we use it, retention, and your rights.',
        },
      },
    },
  },
]

// ──────────────────────────────────────────────────────────
// 以下為衍生工具，依上方資料自動計算，不需手動維護。
// ──────────────────────────────────────────────────────────

// 依 slug 取得產品
export function getProduct(slug) {
  return products.find((p) => p.slug === slug)
}

// 取得某產品某文件在指定語系的標題（優先用 docs 內覆寫，否則用 docTitles 預設）
export function docTitle(product, doc, lang) {
  return product.docs[doc][lang]?.title || docTitles[doc]?.[lang] || doc
}

// 文件網址規則：zh-TW（預設語系）為 /<slug>/<doc>，其他語系為 /<slug>/<lang>/<doc>
export function docPath(slug, doc, lang) {
  return lang === 'zh-TW' ? `/${slug}/${doc}` : `/${slug}/${lang}/${doc}`
}

// 列出所有需要預渲染 / 列入 sitemap 的路由：首頁 + 每個產品頁 + 每份文件各語系
export function allRoutes() {
  const routes = ['/']
  for (const product of products) {
    routes.push(`/${product.slug}`)
    for (const doc of Object.keys(product.docs)) {
      for (const lang of SUPPORTED_LANGS) {
        if (product.docs[doc][lang]) routes.push(docPath(product.slug, doc, lang))
      }
    }
  }
  return routes
}
