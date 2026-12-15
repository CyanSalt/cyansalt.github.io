<script lang="ts" setup>
import { useSeoMeta } from '#imports'
import AppAura from '~/components/AppAura.vue'
import AppButton from '~/components/AppButton.vue'
import ProjectCardActions from '~/components/projects/ProjectCardActions.vue'

const title = 'My Projects'
const description = 'None of them were created with AI unless otherwise specified.'

useSeoMeta({
  title,
  description,
})
</script>

<template>
  <UPageHero
    :title="title"
    :description="description"
    :ui="{ root: 'overflow-hidden' }"
  >
    <template #top>
      <AppAura class="size-[min(30em,90vw)]" />
    </template>
    <template #links>
      <AppButton
        to="https://github.com/CyanSalt"
        target="_blank"
        rel="noopener noreferrer"
        label="Oh Toodles!"
        icon="i-simple-icons:github"
      />
    </template>
  </UPageHero>
  <UPageSection
    title="Cross-platform Apps"
    description="I like Electron, even though many people don't."
    orientation="horizontal"
    :ui="{ container: 'lg:grid-cols-[1fr_2fr]' }"
  >
    <UPageGrid class="md:grid-cols-3 lg:grid-cols-2">
      <UPageCard
        title="Commas"
        description="A hackable, pluggable terminal, and also a command runner"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #leading>
          <img
            src="https://cdn.jsdmirror.com/gh/CyanSalt/commas@master/resources/images/icon.png"
            alt="Commas"
            class="size-16"
          >
        </template>
        <template #footer>
          <ProjectCardActions
            repository="CyanSalt/commas"
            cask="cyansalt/cask/commas"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="Lyrically"
        description="Music player inspired by Lyric Speaker"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #leading>
          <img
            src="https://cdn.jsdmirror.com/gh/CyanSalt/lyrically@master/resources/images/icon.png"
            alt="Lyrically"
            class="size-16"
          >
        </template>
        <template #footer>
          <ProjectCardActions
            repository="CyanSalt/lyrically"
            cask="cyansalt/cask/lyrically"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="強風オールバック"
        description="Cross-platform remaster of PowerfulWindSlickedBackHair"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #leading>
          <img
            src="https://cdn.jsdmirror.com/gh/CyanSalt/re-pwsbh@master/resources/images/icon.png"
            alt="強風オールバック"
            class="size-16"
          >
        </template>
        <template #footer>
          <ProjectCardActions
            repository="CyanSalt/re-pwsbh"
            cask="cyansalt/cask/re-pwsbh"
          />
        </template>
      </UPageCard>
    </UPageGrid>
  </UPageSection>
  <UPageSection
    title="Websites"
    description="The true essence of the internet is that you can access anything, anytime, anywhere."
    orientation="horizontal"
    :ui="{ container: 'lg:grid-cols-[1fr_2fr]' }"
  >
    <UPageGrid class="md:grid-cols-3 lg:grid-cols-2">
      <UPageCard
        icon="i-lucide:bug"
        title="BUGTI"
        description="Programmer personality test about the trade-offs behind your coding decisions"
        :ui="{ footer: 'self-stretch' }"
        variant="naked"
      >
        <template #footer>
          <ProjectCardActions
            url="https://bugti-test.vercel.app/"
            repository="CyanSalt/bugti"
            ai="auto"
          />
        </template>
      </UPageCard>
    </UPageGrid>
  </UPageSection>
  <UPageSection
    title="Working with AI"
    description="These infrastructure components help you make better use of LLM and Harness."
    orientation="horizontal"
    :ui="{ container: 'lg:grid-cols-[1fr_2fr]' }"
  >
    <UPageGrid class="md:grid-cols-3 lg:grid-cols-2">
      <UPageCard
        icon="i-simple-icons:agentskills"
        title="cyansalt/skills"
        description="My agent skills"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            repository="CyanSalt/skills"
            ai="auto"
          />
        </template>
      </UPageCard>
      <UPageCard
        icon="i-simple-icons:deepseek"
        title="cyansalt/dsh-plugins"
        description="My DeepSeek Harness (DSH) plugins"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            repository="CyanSalt/dsh-plugins"
            ai="copilot"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="decision-pony"
        icon="i-lucide:chess-knight"
        description="OpenAI Decisions API and TypeSafe API (Jev) polyfill with conversational LLM protocols"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="decision-pony"
            repository="CyanSalt/decision-pony"
            ai="copilot"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="openai-ollama"
        icon="i-simple-icons:ollama"
        description="Create a local Ollama proxy service for the OpenAI compatible backend"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="openai-ollama"
            repository="CyanSalt/openai-ollama"
          />
        </template>
      </UPageCard>
    </UPageGrid>
  </UPageSection>
  <UPageSection
    title="Vue Ecosystem"
    description="Vue is my preferred front-end framework."
    orientation="horizontal"
    :ui="{ container: 'lg:grid-cols-[1fr_2fr]' }"
  >
    <UPageGrid class="md:grid-cols-3 lg:grid-cols-2">
      <UPageCard
        title="@legacy-vue/compiler-sfc"
        icon="i-simple-icons:vuedotjs"
        description="A drop-in replacement for @vue/compiler-sfc for Vue legacy versions (2.7.x)"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#4FC08D]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="@legacy-vue/compiler-sfc"
            repository="CyanSalt/compiler-sfc"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="@legacy-vue/vite-plugin-vue2"
        icon="i-simple-icons:vite"
        description="A drop-in replacement for @vitejs/plugin-vue2 for Vue legacy versions (2.7.x)"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#9135FF]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="@legacy-vue/vite-plugin-vue2"
            repository="CyanSalt/vite-plugin-vue2"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="@legacy-vue/vue-loader"
        icon="i-simple-icons:webpack"
        description="A drop-in replacement for vue-loader for Vue legacy versions (2.7.x)"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#8DD6F9]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="@legacy-vue/vue-loader"
            repository="CyanSalt/vue-loader"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="roughness"
        description="A Vue component library with hand-drawn appearance"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #leading>
          <UColorModeImage
            light="https://cdn.jsdmirror.com/gh/CyanSalt/roughness@master/docs/public/r.svg"
            dark="https://cdn.jsdmirror.com/gh/CyanSalt/roughness@master/docs/public/r-dark.svg"
            alt="roughness"
            class="size-5"
          />
        </template>
        <template #footer>
          <ProjectCardActions
            url="https://roughness.vercel.app/"
            name="roughness"
            repository="CyanSalt/roughness"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="vue-demarque"
        icon="i-simple-icons:markdown"
        description="Content renderer for Vue"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="vue-demarque"
            repository="CyanSalt/vue-demarque"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="vue-spinach"
        description="Transform Vue SFC between Option API and Composition API"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #leading>
          <img
            src="https://cdn.jsdmirror.com/gh/CyanSalt/vue-spinach@master/docs/spinach.svg"
            alt="vue-spinach"
            class="size-5"
          >
        </template>
        <template #footer>
          <ProjectCardActions
            name="vue-spinach"
            repository="CyanSalt/vue-spinach"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="vue-typescript-schema"
        icon="i-simple-icons:typescript"
        description="Generate JSON schema from Vue SFC with type annotations"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#3178C6]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="vue-typescript-schema"
            repository="CyanSalt/vue-typescript-schema"
          />
        </template>
      </UPageCard>
    </UPageGrid>
  </UPageSection>
  <UPageSection
    title="Vite Ecosystem"
    description="Sharing best practices for Vite that I’ve gathered from real-world projects."
    orientation="horizontal"
    :ui="{ container: 'lg:grid-cols-[1fr_2fr]' }"
  >
    <UPageGrid class="md:grid-cols-3 lg:grid-cols-2">
      <UPageCard
        title="vite-plugin-auto-preload"
        icon="i-lucide:gauge"
        description="Vite plugin for adding preload resource hints in HTML"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="vite-plugin-auto-preload"
            repository="CyanSalt/vite-plugin-auto-preload"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="vite-plugin-html-sort-tags"
        icon="i-lucide:list-sort-ascending"
        description="Vite plugin for sorting head tags in HTML"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="vite-plugin-html-sort-tags"
            repository="CyanSalt/vite-plugin-html-sort-tags"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="vite-plugin-legacy-swc"
        icon="i-simple-icons:swc"
        description="Provides legacy browsers support for the production build with SWC"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#F8C457]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="vite-plugin-legacy-swc"
            repository="CyanSalt/vite-plugin-legacy-swc"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="vite-plugin-prefetch-chunk"
        icon="i-lucide:gauge"
        description="Vite plugin for adding prefetch resource hints in HTML"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="vite-plugin-prefetch-chunk"
            repository="CyanSalt/vite-plugin-prefetch-chunk"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="vite-plugin-template-html"
        icon="i-lucide:code-xml"
        description="Plugin for vite to inject data into html and request proxy"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="vite-plugin-template-html"
            repository="includeios/vite-plugin-template-html"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="vite-plugin-unused-code"
        icon="i-lucide:square-dashed-bottom-code"
        description="Vite/Rollup plugin to detect unused files and unused exports in used files"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="vite-plugin-unused-code"
            repository="CyanSalt/vite-plugin-unused-code"
          />
        </template>
      </UPageCard>
    </UPageGrid>
  </UPageSection>
  <UPageSection
    title="Other Build Tools"
    description="Sometimes you may also have to use other build tools, such as Webpack."
    orientation="horizontal"
    :ui="{ container: 'lg:grid-cols-[1fr_2fr]' }"
  >
    <UPageGrid class="md:grid-cols-3 lg:grid-cols-2">
      <UPageCard
        title="babel-preset-omit-plugins"
        icon="i-simple-icons:babel"
        description="Omit certain plugins from a Babel preset"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#F9DC3E]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="babel-preset-omit-plugins"
            repository="CyanSalt/babel-preset-omit-plugins"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="module-federation-plugin"
        icon="i-simple-icons:webpack"
        description="Module federation for webpack@4"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#8DD6F9]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="module-federation-plugin"
            repository="CyanSalt/module-federation-plugin"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="parallelize-webpack-unplugin"
        icon="i-simple-icons:webpack"
        description="Use unplugin with thread-loader in webpack"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#8DD6F9]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="parallelize-webpack-unplugin"
            repository="CyanSalt/parallelize-webpack-unplugin"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="postcss-transform-decl"
        icon="i-simple-icons:postcss"
        description="Transform any declarations with custom rules"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#DD3A0A]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="postcss-transform-decl"
            repository="CyanSalt/postcss-transform-decl"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="rolldown-plugin-module-replace"
        icon="i-simple-icons:rolldown"
        description="Replace aliases for bundle dependencies"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#FF4100]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="rolldown-plugin-module-replace"
            repository="CyanSalt/rolldown-plugin-module-replace"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="typescript-transform-aliases"
        icon="i-simple-icons:typescript"
        description="Transform aliases in TypeScript files"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#3178C6]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="typescript-transform-aliases"
            repository="CyanSalt/typescript-transform-aliases"
          />
        </template>
      </UPageCard>
    </UPageGrid>
  </UPageSection>
  <UPageSection
    title="Linter"
    description="Collections of opinionated rules."
    orientation="horizontal"
    :ui="{ container: 'lg:grid-cols-[1fr_2fr]' }"
  >
    <UPageGrid class="md:grid-cols-3 lg:grid-cols-2">
      <UPageCard
        title="@cyansalt/eslint-config"
        icon="i-simple-icons:eslint"
        description="My ESLint configuration preset"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#4B32C3]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="@cyansalt/eslint-config"
            repository="CyanSalt/eslint-config"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="@cyansalt/stylelint-config"
        icon="i-simple-icons:stylelint"
        description="My Stylelint configuration preset"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="@cyansalt/stylelint-config"
            repository="CyanSalt/stylelint-config"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="@cyansalt/tsconfig"
        icon="i-simple-icons:typescript"
        description="My TypeScript configuration"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#3178C6]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="@cyansalt/tsconfig"
            repository="CyanSalt/tsconfig"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="eslint-plugin-galaxy"
        icon="i-simple-icons:eslint"
        description="Various ESLint rules in one plugin"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#4B32C3]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="eslint-plugin-galaxy"
            repository="CyanSalt/eslint-plugin-galaxy"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="stylelint-plugin-aurora"
        icon="i-simple-icons:stylelint"
        description="Various Stylelint rules in one plugin"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="stylelint-plugin-aurora"
            repository="CyanSalt/stylelint-plugin-aurora"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="stylelint-test-rule-vitest"
        icon="i-simple-icons:vitest"
        description="A Stylelint rule tester using Vitest"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#00FF74]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="stylelint-test-rule-vitest"
            repository="CyanSalt/stylelint-test-rule-vitest"
          />
        </template>
      </UPageCard>
    </UPageGrid>
  </UPageSection>
  <UPageSection
    title="Editor Themes"
    description="Color scheme is the most important feature of a code editor."
    orientation="horizontal"
    :ui="{ container: 'lg:grid-cols-[1fr_2fr]' }"
  >
    <UPageGrid class="md:grid-cols-3 lg:grid-cols-2">
      <UPageCard
        icon="i-simple-icons:trae"
        title="vscode-theme-porcelain"
        description="Porcelain theme for VSCode"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#32F08C]' }"
      >
        <template #footer>
          <ProjectCardActions
            repository="CyanSalt/vscode-theme-porcelain"
            vs-marketplace-item="cyansalt.vscode-theme-porcelain"
          />
        </template>
      </UPageCard>
      <UPageCard
        icon="i-simple-icons:zedindustries"
        title="zed-theme-porcelain"
        description="Porcelain theme for Zed"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#084CCF]' }"
      >
        <template #footer>
          <ProjectCardActions
            repository="CyanSalt/zed-theme-porcelain"
          />
        </template>
      </UPageCard>
    </UPageGrid>
  </UPageSection>
  <UPageSection
    title="Others"
    description="I think they're useful. You could give them a try."
    orientation="horizontal"
    :ui="{ container: 'lg:grid-cols-[1fr_2fr]' }"
  >
    <UPageGrid class="md:grid-cols-3 lg:grid-cols-2">
      <UPageCard
        title="corner-smoothie"
        icon="i-lucide:square-round-corner"
        description="Create elements with Figma corner smoothing"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="corner-smoothie"
            repository="CyanSalt/corner-smoothie"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="croonjs"
        icon="i-lucide:clef-treble"
        description="A toolkit for parsing and playing numbered musical notation"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="croonjs"
            repository="CyanSalt/croon"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="extract-svg-icons"
        icon="i-lucide:feather"
        description="Extract SVG icons from IconPark or iconfont projects"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="extract-svg-icons"
            repository="CyanSalt/extract-svg-icons"
            ai="pair"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="font-cloak"
        icon="i-lucide:book-lock"
        description="Encrypt your data with random fonts"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="font-cloak"
            repository="CyanSalt/font-cloak"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="fuzzy-icon"
        icon="i-lucide:squirrel"
        description="Find similar icons in an existing icon set"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="fuzzy-icon"
            repository="CyanSalt/fuzzy-icon"
            ai="pair"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="git9"
        description="Utilities for Git"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #leading>
          <img
            src="https://cdn.jsdmirror.com/gh/CyanSalt/git9@master/docs/icon.svg"
            alt="git9"
            class="size-5"
          >
        </template>
        <template #footer>
          <ProjectCardActions
            name="git9"
            repository="CyanSalt/git9"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="parseport"
        icon="i-lucide:variable"
        description="Get static value from a JavaScript or TypeScript file"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #footer>
          <ProjectCardActions
            name="parseport"
            repository="CyanSalt/parseport"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="transchema"
        icon="i-simple-icons:typescript"
        description="Transform JSON Schema definition into inline TypeScript type"
        variant="naked"
        :ui="{ footer: 'self-stretch', leadingIcon: 'text-[#3178C6]' }"
      >
        <template #footer>
          <ProjectCardActions
            name="transchema"
            repository="CyanSalt/transchema"
          />
        </template>
      </UPageCard>
      <UPageCard
        title="whistle.try"
        description="Provide fallback functionality for local rules of whistle"
        variant="naked"
        :ui="{ footer: 'self-stretch' }"
      >
        <template #leading>
          <img
            src="https://user-images.githubusercontent.com/11450939/168828068-99e38862-d5fc-42bc-b5ab-6262b2ca27d6.png"
            alt="whistle.try"
            class="size-5"
          >
        </template>
        <template #footer>
          <ProjectCardActions
            name="whistle.try"
            repository="CyanSalt/whistle.try"
          />
        </template>
      </UPageCard>
    </UPageGrid>
  </UPageSection>
</template>
