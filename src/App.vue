<script setup>
import { RouterView, RouterLink } from 'vue-router'
import { site } from './site.config.js'

const year = new Date().getFullYear()
</script>

<template>
  <div class="site">
    <header class="site-header">
      <div class="container site-header__inner">
        <RouterLink to="/" class="brand" :aria-label="`${site.brand} ${site.tagline}`">
          <img class="brand__logo" src="/logo.svg" :alt="site.brand" width="150" height="36" />
        </RouterLink>
      </div>
    </header>

    <main class="container site-main">
      <RouterView />
    </main>

    <footer class="site-footer">
      <div class="container site-footer__inner">
        <p>© {{ year }} {{ site.operator }}. All rights reserved.</p>
        <p class="site-footer__links">
          <RouterLink to="/">文件總覽 Documents</RouterLink>
          <span aria-hidden="true">·</span>
          <a :href="`mailto:${site.contactEmail}`">{{ site.contactEmail }}</a>
        </p>
      </div>
    </footer>
  </div>
</template>
