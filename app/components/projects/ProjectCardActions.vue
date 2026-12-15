<script lang="ts" setup>
import { useClipboard } from '@vueuse/core'
import { computed } from '#imports'

const { name, url, repository, cask, vsMarketplaceItem, ai } = defineProps<{
  name?: string,
  url?: string,
  repository?: string,
  cask?: string,
  vsMarketplaceItem?: string,
  ai?: 'none' | 'hint' | 'assist' | 'pair' | 'copilot' | 'auto',
}>()

const aiLabel = computed(() => {
  switch (ai) {
    case 'hint':
      return '5%'
    case 'assist':
      return '15%'
    case 'pair':
      return '30%'
    case 'copilot':
      return '60%+'
    case 'auto':
      return '90%+'
    case 'none':
      return '0%'
    default:
      return undefined
  }
})

const aiClass = computed(() => {
  switch (ai) {
    case 'hint':
      return `
        bg-lime-500/15 text-lime-800 dark:bg-lime-400/15 dark:text-lime-300
        hover:bg-lime-500/25 dark:hover:bg-lime-400/25
        active:bg-lime-500/25 dark:active:bg-lime-400/25
        disabled:bg-lime-500/15 dark:disabled:bg-lime-400/15
        aria-disabled:bg-lime-500/15 dark:aria-disabled:bg-lime-400/15
      `
    case 'assist':
      return `
        bg-yellow-500/15 text-yellow-800 dark:bg-yellow-400/15 dark:text-yellow-300
        hover:bg-yellow-500/25 dark:hover:bg-yellow-400/25
        active:bg-yellow-500/25 dark:active:bg-yellow-400/25
        disabled:bg-yellow-500/15 dark:disabled:bg-yellow-400/15
        aria-disabled:bg-yellow-500/15 dark:aria-disabled:bg-yellow-400/15
      `
    case 'pair':
      return `
        bg-orange-500/15 text-orange-800 dark:bg-orange-400/15 dark:text-orange-300
        hover:bg-orange-500/25 dark:hover:bg-orange-400/25
        active:bg-orange-500/25 dark:active:bg-orange-400/25
        disabled:bg-orange-500/15 dark:disabled:bg-orange-400/15
        aria-disabled:bg-orange-500/15 dark:aria-disabled:bg-orange-400/15
      `
    case 'copilot':
      return `
        bg-red-500/15 text-red-800 dark:bg-red-400/15 dark:text-red-300
        hover:bg-red-500/25 dark:hover:bg-red-400/25
        active:bg-red-500/25 dark:active:bg-red-400/25
        disabled:bg-red-500/15 dark:disabled:bg-red-400/15
        aria-disabled:bg-red-500/15 dark:aria-disabled:bg-red-400/15
      `
    case 'auto':
      return `
        bg-violet-500/15 text-violet-800 dark:bg-violet-400/15 dark:text-violet-300
        hover:bg-violet-500/25 dark:hover:bg-violet-400/25
        active:bg-violet-500/25 dark:active:bg-violet-400/25
        disabled:bg-violet-500/15 dark:disabled:bg-violet-400/15
        aria-disabled:bg-violet-500/15 dark:aria-disabled:bg-violet-400/15
      `
    case 'none':
      return `
        bg-green-500/15 text-green-800 dark:bg-green-400/15 dark:text-green-300
        hover:bg-green-500/25 dark:hover:bg-green-400/25
        active:bg-green-500/25 dark:active:bg-green-400/25
        disabled:bg-green-500/15 dark:disabled:bg-green-400/15
        aria-disabled:bg-green-500/15 dark:aria-disabled:bg-green-400/15
      `
    default:
      return undefined
  }
})

const { copy, copied } = useClipboard()
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <UButton
      v-if="ai"
      :to="`https://github.com/${repository}/blob/HEAD/AI-DECLARATION.md`"
      target="_blank"
      label="AI"
      color="neutral"
      variant="soft"
      size="xs"
      :class="aiClass"
      class="outline-current/25"
    >
      <template #trailing>{{ aiLabel }}</template>
    </UButton>
    <div class="ms-auto flex flex-wrap items-center justify-end gap-2">
      <UButton
        v-if="url"
        :to="url"
        target="_blank"
        aria-label="Website"
        icon="i-lucide:globe"
        color="neutral"
        variant="link"
        size="sm"
      />
      <UButton
        v-if="vsMarketplaceItem"
        :to="`https://marketplace.visualstudio.com/items?itemName=${vsMarketplaceItem}`"
        target="_blank"
        aria-label="Visual Studio Marketplace"
        icon="i-lucide:shopping-bag"
        color="neutral"
        variant="link"
        size="sm"
      />
      <UButton
        v-if="repository"
        :to="`https://github.com/${repository}`"
        target="_blank"
        aria-label="GitHub"
        icon="i-simple-icons:github"
        color="neutral"
        variant="link"
        size="sm"
      />
      <UButton
        v-if="name"
        :to="`https://www.npmjs.com/package/${name}`"
        target="_blank"
        aria-label="NPM"
        icon="i-simple-icons:npm"
        color="neutral"
        variant="link"
        class="hover:text-[#CB3837]"
        size="sm"
      />
      <UButton
        v-if="cask"
        aria-label="Copy install command"
        :icon="copied ? 'i-lucide:copy-check' : 'i-lucide:terminal'"
        :color="copied ? 'success' : 'neutral'"
        variant="link"
        size="sm"
        @click="copy(`brew install --cask ${cask}`)"
      />
    </div>
  </div>
</template>
