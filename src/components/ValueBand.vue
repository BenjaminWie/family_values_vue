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
        <span class="mt-6 inline-flex items-center gap-3 text-lg font-semibold">
          <span class="underline-offset-4 group-hover:underline">Ansehen</span>
          <span
            aria-hidden="true"
            class="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
          >
            →
          </span>
        </span>
      </span>
      <!-- The illustration's background is the band colour, so it sits in the stripe. -->
      <img
        :src="value.image"
        alt=""
        width="1200"
        height="1200"
        decoding="async"
        class="aspect-square w-28 shrink-0 rounded-3xl object-cover transition-transform duration-500 ease-out group-hover:-rotate-2 group-hover:scale-105 motion-reduce:transition-none sm:w-40 md:w-56 lg:w-64"
      />
    </span>
  </RouterLink>
</template>
