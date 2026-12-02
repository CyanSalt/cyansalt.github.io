<script lang="ts" setup>
import AppButton from '../components/AppButton.vue'
import { useSeoMeta } from '#app'

const description = 'A non-independent developer who is passionate about open-source projects'

useSeoMeta({
  description,
})
</script>

<template>
  <!-- eslint-disable vue/max-len -->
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
      <div
        aria-hidden="true"
        class="
          absolute -z-1 top-1/2 left-1/2 pointer-events-none
          w-[min(60em,120vw)] h-[min(60em,120vw)]
          -translate-x-1/2 -translate-y-1/2 blur-xl
          bg-[image:radial-gradient(at_30%_35%,oklch(from_var(--color-indigo-300)_l_c_h/30%),transparent_40%),radial-gradient(at_70%_35%,oklch(from_var(--color-orange-300)_l_c_h/30%),transparent_40%),radial-gradient(at_70%_65%,oklch(from_var(--color-violet-300)_l_c_h/30%),transparent_40%),radial-gradient(at_30%_65%,oklch(from_var(--color-cyan-300)_l_c_h/30%),transparent_40%)]
          mask-[radial-gradient(ellipse_closest-side,black_25%,transparent)]
          animate-spin [animation-duration:10s] linear
        "
      ></div>
    </template>
    <template #headline>
      <img
        src="../assets/avatar.png"
        alt="CyanSalt"
        class="mx-auto size-32 rounded-full hover:scale-103 transition-transform duration-300 ease-in-out"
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
  <!-- eslint-enable vue/max-len -->
</template>
