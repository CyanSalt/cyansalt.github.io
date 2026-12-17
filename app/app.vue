<script setup>
import iconInvert from './assets/icon-invert.svg'
import icon from './assets/icon.svg'
import { useHead, useSeoMeta } from '#imports'

useHead({
  titleTemplate: '%s %separator @CyanSalt',
  templateParams: { separator: '-' },
  htmlAttrs: {
    lang: 'en',
  },
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: icon },
    { rel: 'icon', type: 'image/svg+xml', href: iconInvert, media: '(prefers-color-scheme: dark)' },
  ],
})

if (import.meta.server) {
  useSeoMeta({
    author: 'Sun Xiaoran',
    ogTitle: '%s %separator @CyanSalt',
    ogSiteName: '@CyanSalt',
    ogType: 'website',
  })
}
</script>

<template>
  <NuxtLayout>
    <NuxtPage v-slot="{ Component }">
      <UMain
        class="
          [overflow-anchor:none]
          transition-[translate,opacity] ease-out duration-300
          motion-safe:starting:translate-y-8 motion-safe:starting:opacity-0
          in-[:root:active-view-transition]:delay-150
        "
      >
        <component :is="Component" />
      </UMain>
    </NuxtPage>
  </NuxtLayout>
</template>
