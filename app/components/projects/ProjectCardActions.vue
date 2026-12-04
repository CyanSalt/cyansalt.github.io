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

const aiClass = computed(() => {
  switch (ai) {
    case 'hint':
      return 'bg-lime-500/15 dark:bg-lime-400/15 text-lime-800 dark:text-lime-300'
    case 'assist':
      return 'bg-yellow-500/15 dark:bg-yellow-400/15 text-yellow-800 dark:text-yellow-300'
    case 'pair':
      return 'bg-orange-500/15 dark:bg-orange-400/15 text-orange-800 dark:text-orange-300'
    case 'copilot':
      return 'bg-red-500/15 dark:bg-red-400/15 text-red-800 dark:text-red-300'
    case 'auto':
      return 'bg-violet-500/15 dark:bg-violet-400/15 text-violet-800 dark:text-violet-300'
    case 'none':
      return 'bg-green-500/15 dark:bg-green-400/15 text-green-800 dark:text-green-300'
    default:
      return undefined
  }
})

const { copy, copied } = useClipboard()
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <UBadge
      v-if="ai"
      label="AI"
      color="neutral"
      variant="soft"
      :class="aiClass"
    />
    <div class="ms-auto flex flex-wrap items-center justify-end gap-2">
      <UButton
        v-if="url"
        :to="url"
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
