<script setup lang="ts">
import { computed } from 'vue'
import { safeExternalUrl } from '@/content/links'

const props = defineProps<{ href?: string }>()
const url = computed(() => safeExternalUrl(props.href))
</script>

<template>
  <!-- noopener/noreferrer: the opened page gets no handle on this window and no referrer. -->
  <a v-if="url" :href="url" target="_blank" rel="noopener noreferrer" class="text-link">
    <slot />
    <span aria-hidden="true">↗</span>
    <span class="sr-only">(öffnet in neuem Tab)</span>
  </a>
</template>
