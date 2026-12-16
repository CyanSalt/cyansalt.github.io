import { defineAppConfig } from '#imports'

export default defineAppConfig({
  ui: {
    colors: {
      primary: 'cyan',
    },
    prose: {
      a: {
        base: 'wrap-anywhere text-highlighted border-accented hover:text-primary',
      },
      blockquote: {
        base: 'text-muted not-italic',
      },
      p: {
        base: 'text-wrap',
      },
      h2: {
        slots: {
          base: 'mt-6 pt-6 border-t border-default',
          leading: 'top-7',
        },
      },
      img: {
        variants: {
          width: {
            false: 'mx-auto w-auto max-w-[80%]',
          },
        },
      },
    },
  },
})
