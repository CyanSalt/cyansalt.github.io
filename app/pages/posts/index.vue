<script lang="ts" setup>
import { computed, definePageMeta, fromSQLDatetime, queryCollection, useAsyncData, useSeoMeta } from '#imports'

definePageMeta({
  middleware(to, from) {
    if (from.name === 'posts-slug') {
      to.meta.viewTransition = true
    }
  },
})

const title = 'Articles'
const description = 'My slop without AI :)'

useSeoMeta({
  title,
  description,
})

const { data: posts } = await useAsyncData('posts', () => {
  return queryCollection('posts')
    .select('path', 'title', 'createdAt')
    .order('createdAt', 'DESC')
    .all()
}, {
  default: () => [],
})

function formatYear(date: Date) {
  return new Intl.DateTimeFormat(undefined, {
    year: 'numeric',
  }).format(date)
}

const groups = computed(() => {
  return Map.groupBy(
    posts.value.map(post => ({ ...post, createdAt: fromSQLDatetime(post.createdAt) })),
    post => formatYear(post.createdAt),
  )
})
</script>

<template>
  <UPageSection
    :title="title"
    :description="description"
    variant="naked"
  />
  <UContainer class="flex flex-col gap-12 pb-12 sm:pb-24 max-w-[50rem]">
    <div v-for="[year, items] in groups" :key="year" class="flex flex-col items-start gap-4">
      <UButton
        v-for="post in items"
        :key="post.path"
        :to="post.path"
        color="neutral"
        variant="link"
        :label="post.title"
        :ui="{
          base: 'flex-wrap gap-2 p-0 text-lg font-normal',
          label: 'whitespace-normal',
        }"
      >
        <span
          :style="{
            'view-transition-name': `post-title-${post.path.slice('/posts/'.length)}`,
          }"
        >{{ post.title }}</span>
        <template #trailing>
          <NuxtTime
            :datetime="post.createdAt"
            year="numeric"
            month="short"
            day="numeric"
            class="text-dimmed"
          />
        </template>
      </UButton>
    </div>
  </UContainer>
</template>
