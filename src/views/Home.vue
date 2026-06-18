<script setup>
import { RouterLink } from 'vue-router'
import { useHead } from '@unhead/vue'
import { site } from '../site.config.js'
import { products } from '../products.config.js'

useHead({
  title: `${site.brand}${site.tagline} — ${site.taglineEn}`,
  meta: [
    {
      name: 'description',
      content: `${site.operator} 各項服務的法律文件中心，集中存放服務條款與隱私權政策。Legal documents hub for ${site.operatorEn}.`,
    },
  ],
  link: [{ rel: 'canonical', href: site.siteUrl + '/' }],
})
</script>

<template>
  <section class="home">
    <h1 class="home__title">{{ site.brand }}{{ site.tagline }}</h1>
    <p class="home__subtitle">{{ site.taglineEn }} · 服務條款與隱私權政策</p>
    <p class="home__intro">
      本頁集中存放 {{ site.operator }} 各項服務的法律文件。<br />
      This page hosts the legal documents for {{ site.operatorEn }}'s services.
    </p>

    <div class="home__cards">
      <RouterLink
        v-for="product in products"
        :key="product.slug"
        :to="`/${product.slug}`"
        class="card"
      >
        <h2>{{ product.name }}</h2>
        <p>{{ product.summary }}</p>
        <span class="card__arrow" aria-hidden="true">→</span>
      </RouterLink>
    </div>
  </section>
</template>
