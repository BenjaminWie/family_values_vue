<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { FamilyValue } from '@/content/values'

defineProps<{
  value: FamilyValue
  /** Slim variant used to jump between values at the end of a detail page. */
  compact?: boolean
}>()
</script>

<template>
  <RouterLink
    :to="{ name: 'value', params: { slug: value.slug } }"
    :data-tone="value.tone"
    class="tone-surface group block overflow-hidden px-5 md:px-10"
    :class="compact ? 'py-6' : 'py-8 md:py-10'"
  >
    <span class="value-word block" :class="{ 'value-word--compact': compact }">
      {{ value.name }}
    </span>

    <span v-if="!compact" class="mt-6 flex items-end justify-between gap-6 md:mt-8">
      <span class="block max-w-[44ch]">
        <span class="block font-serif text-xl italic leading-snug md:text-2xl">
          „{{ value.quote }}“
        </span>
        <span class="eyebrow mt-3 block opacity-80">{{ value.author }}</span>
      </span>
      <span class="flex shrink-0 items-center gap-4">
        <span
          class="hidden text-lg font-semibold underline-offset-4 group-hover:underline sm:block"
        >
          Ansehen
        </span>
        <span
          aria-hidden="true"
          class="grid h-14 w-14 place-items-center rounded-full border-2 border-current text-2xl transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
        >
          →
        </span>
      </span>
    </span>
  </RouterLink>
</template>
