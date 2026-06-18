<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useHead } from '@unhead/vue'
import { site } from '../site.config.js'
import { getProduct, docTitle, docPath } from '../products.config.js'

const props = defineProps({
  slug: { type: String, required: true }, // 對應 products.config.js 內的 product.slug
})

const product = computed(() => getProduct(props.slug))
const docKeys = computed(() => Object.keys(product.value.docs))

useHead(() => ({
  title: `${product.value.name} — 法律文件 Legal Documents`,
  meta: [
    {
      name: 'description',
      content: `${product.value.name} 的服務條款與隱私權政策。Terms of Service and Privacy Policy for the ${product.value.nameEn}.`,
    },
  ],
  link: [{ rel: 'canonical', href: site.siteUrl + '/' + props.slug }],
}))
</script>

<template>
  <section class="home">
    <nav class="breadcrumb" aria-label="麵包屑">
      <RouterLink to="/">首頁 Home</RouterLink>
      <span aria-hidden="true">/</span>
      <span class="breadcrumb__current">{{ product.name }}</span>
    </nav>

    <h1 class="home__title">{{ product.name }} 法律文件</h1>
    <p class="home__subtitle">Legal Documents · {{ product.nameEn }}</p>
    <p class="home__intro">
      {{ product.summary }}<br />
      {{ product.summaryEn }}
    </p>

    <div class="home__cards">
      <RouterLink
        v-for="key in docKeys"
        :key="key"
        :to="docPath(slug, key, 'zh-TW')"
        class="card"
      >
        <h2>{{ docTitle(product, key, 'zh-TW') }}</h2>
        <p>{{ docTitle(product, key, 'en') }}</p>
        <span class="card__arrow" aria-hidden="true">→</span>
      </RouterLink>
    </div>

    <p class="home__lang">
      English:
      <template v-for="(key, i) in docKeys" :key="key">
        <RouterLink :to="docPath(slug, key, 'en')">{{ docTitle(product, key, 'en') }}</RouterLink
        ><span v-if="i < docKeys.length - 1"> · </span>
      </template>
    </p>
  </section>
</template>
