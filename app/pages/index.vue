<script lang="ts" setup>
import { useSeoMeta } from '#app'
import AppAura from '~/components/AppAura.vue'
import AppButton from '~/components/AppButton.vue'

const description = 'A non-independent developer who is passionate about open-source projects'

useSeoMeta({
  description,
})
</script>

<template>
  <UPageHero
    title="Sun Xiaoran"
    :description="description"
    :ui="{
      root: 'overflow-hidden',
      // Inherit height from `<UMain />`
      container: 'lg:flex justify-center min-h-[calc(100vh-var(--ui-header-height))]',
      headline: 'mb-8',
    }"
  >
    <template #top>
      <AppAura class="size-[min(60em,120vw)]" />
    </template>
    <template #headline>
      <img
        src="~/assets/avatar.png"
        alt="CyanSalt"
        class="
          mx-auto size-32 rounded-full
          transition-transform duration-300 ease-in-out motion-safe:hover:scale-103
        "
      >
    </template>
    <template #links>
      <AppButton
        to="/posts"
        label="Browse"
        trailing-icon="i-lucide:arrow-right"
      />
      <AppButton
        to="https://github.com/CyanSalt"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        icon="i-simple-icons:github"
      />
    </template>
  </UPageHero>
</template>
