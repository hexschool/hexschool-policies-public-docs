<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useHead } from '@unhead/vue'
import MarkdownIt from 'markdown-it'
import { site } from '../site.config.js'
import { getProduct, docTitle, docPath } from '../products.config.js'

const props = defineProps({
  product: { type: String, required: true }, // 產品 slug，例：'discord'
  doc: { type: String, required: true },      // 文件類型，例：'terms' | 'privacy'
  lang: { type: String, required: true },     // 'zh-TW' | 'en'
})

// 一次性把所有 markdown 內容讀進來（build 時內嵌，不需執行期 fetch）。
// 內容依產品分資料夾存放：src/content/<product>/<doc>.<lang>.md
const raw = import.meta.glob('../content/**/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const md = new MarkdownIt({ html: false, linkify: true, typographer: false })

const prod = computed(() => getProduct(props.product))
const isZh = computed(() => props.lang === 'zh-TW')

const html = computed(() => {
  const key = `../content/${props.product}/${props.doc}.${props.lang}.md`
  return md.render(raw[key] || '')
})

const title = computed(() => docTitle(prod.value, props.doc, props.lang))
const description = computed(() => prod.value.docs[props.doc][props.lang].description)
const productName = computed(() => (isZh.value ? prod.value.name : prod.value.nameEn))

// 另一語言版本的路由（給語言切換鈕用）
const altPath = computed(() => docPath(props.product, props.doc, isZh.value ? 'en' : 'zh-TW'))
const selfPath = computed(() => docPath(props.product, props.doc, props.lang))

const updatedLabel = computed(() =>
  isZh.value
    ? `最後更新日期：${prod.value.effectiveDate}`
    : `Last updated: ${prod.value.effectiveDate}`
)

useHead(() => ({
  title: `${title.value} | ${productName.value}`,
  htmlAttrs: { lang: isZh.value ? 'zh-Hant' : 'en' },
  meta: [
    { name: 'description', content: description.value },
    { property: 'og:title', content: `${title.value} | ${productName.value}` },
    { property: 'og:description', content: description.value },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: site.siteUrl + selfPath.value },
  ],
  link: [
    { rel: 'canonical', href: site.siteUrl + selfPath.value },
    { rel: 'alternate', hreflang: 'zh-Hant', href: site.siteUrl + docPath(props.product, props.doc, 'zh-TW') },
    { rel: 'alternate', hreflang: 'en', href: site.siteUrl + docPath(props.product, props.doc, 'en') },
  ],
}))
</script>

<template>
  <article class="legal">
    <nav class="breadcrumb" aria-label="麵包屑">
      <RouterLink to="/">{{ isZh ? '首頁' : 'Home' }}</RouterLink>
      <span aria-hidden="true">/</span>
      <RouterLink :to="`/${product}`">{{ productName }}</RouterLink>
      <span aria-hidden="true">/</span>
      <span class="breadcrumb__current">{{ title }}</span>
    </nav>

    <div class="legal__bar">
      <span class="legal__updated">{{ updatedLabel }}</span>
      <RouterLink class="legal__lang" :to="altPath">
        {{ isZh ? 'English' : '繁體中文' }}
      </RouterLink>
    </div>

    <!-- 內容由我們自行撰寫的 markdown 產生，來源可信 -->
    <div class="legal__body" v-html="html"></div>

    <p class="legal__contact">
      <template v-if="isZh">
        如對本文件有任何疑問，請來信
        <a :href="`mailto:${site.contactEmail}`">{{ site.contactEmail }}</a>。
      </template>
      <template v-else>
        For any questions about this document, please contact
        <a :href="`mailto:${site.contactEmail}`">{{ site.contactEmail }}</a>.
      </template>
    </p>
  </article>
</template>
