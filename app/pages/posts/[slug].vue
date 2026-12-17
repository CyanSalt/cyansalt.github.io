<script lang="ts" setup>
import Giscus from '@giscus/vue'
import { computed, createError, definePageMeta, fromSQLDatetime, queryCollection, queryCollectionItemSurroundings, useAsyncData, useColorMode, useHead, useRoute } from '#imports'
import darkThemeCSS from '~/assets/giscus-dark.css?raw'
import lightThemeCSS from '~/assets/giscus-light.css?raw'
import giscusCSS from '~/assets/giscus.css?raw'

definePageMeta({
  middleware(to, from) {
    if (from.name === 'posts') {
      to.meta.viewTransition = true
    }
  },
})

const lightTheme = `data:text/css;charset=utf-8,${encodeURIComponent(lightThemeCSS + giscusCSS)}`
const darkTheme = `data:text/css;charset=utf-8,${encodeURIComponent(darkThemeCSS + giscusCSS)}`

const colorMode = useColorMode()

const theme = computed(() => {
  return colorMode.value === 'dark' ? darkTheme : lightTheme
})

const route = useRoute()

const { data: raw } = await useAsyncData(() => route.path, () => {
  return queryCollection('posts').path(route.path).first()
})

if (!raw.value) {
  throw createError({
    status: 404,
    statusText: `Page not found: ${route.path}`,
  })
}

const post = computed(() => {
  if (!raw.value) return null
  return {
    ...raw.value,
    createdAt: fromSQLDatetime(raw.value.createdAt),
  }
})

const tocLinks = computed(() => post.value?.body.toc?.links ?? [])

const { data: surround } = await useAsyncData(() => `surround:${route.path}`, () => {
  return queryCollectionItemSurroundings('posts', route.path).order('createdAt', 'ASC')
})

useHead(() => ({
  title: post.value?.title,
  description: post.value?.description,
}))
</script>

<template>
  <UContainer v-if="post" class="max-w-[50rem] lg:max-w-none">
    <UPage
      class="lg:gap-0"
      :ui="{
        root: tocLinks.length
          ? 'lg:grid-cols-[minmax(10rem,1fr)_minmax(0,50rem)_minmax(0,1fr)]'
          : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,50rem)_minmax(0,1fr)]',
        center: 'lg:col-span-1 lg:col-start-2 lg:px-8',
        right: 'lg:col-span-1 lg:row-start-1 lg:me-0',
      }"
    >
      <UPageBody as="article">
        <UPageHeader class="border-none mb-0">
          <template #title>
            <span
              :style="{
                'view-transition-name': `post-title-${post.path.slice('/posts/'.length)}`,
              }"
            >{{ post.title }}</span>
          </template>
        </UPageHeader>
        <ContentRenderer :value="post" class="prose" />
        <p class="text-dimmed text-sm">
          Created on
          <NuxtTime
            :datetime="post.createdAt"
            date-style="long"
            time-style="short"
          />
        </p>
        <UContentSurround
          :surround="surround"
          :ui="{
            link: 'border-0 px-3 py-4',
            linkLeading: 'p-0 bg-transparent group-hover:bg-transparent ring-0 group-hover:ring-0',
            linkLeadingIcon: 'text-muted group-hover:text-highlighted',
          }"
        />
        <Giscus
          repo="CyanSalt/cyansalt.github.io"
          repo-id="MDEwOlJlcG9zaXRvcnk3MDU0ODA1NA=="
          category="Comments"
          category-id="DIC_kwDOBDR6Vs4DJJRP"
          mapping="specific"
          :term="post.title"
          reactions-enabled="1"
          input-position="top"
          loading="lazy"
          :theme="theme"
          lang="zh-Hans"
        />
      </UPageBody>
      <template v-if="tocLinks.length" #right>
        <UContentToc
          :links="tocLinks"
          color="neutral"
          :ui="{
            container: 'lg:pt-[calc((8+8+5-1.5)*var(--spacing))]',
          }"
        >
          <UIcon name="i-lucide:text-align-start" class="size-5 align-middle" />
        </UContentToc>
      </template>
    </UPage>
  </UContainer>
</template>
