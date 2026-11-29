<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import AudioPlayer from '@/components/AudioPlayer.vue'
import HouseMark from '@/components/HouseMark.vue'

const year = new Date().getFullYear()
</script>

<template>
  <a
    href="#inhalt"
    class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
  >
    Zum Inhalt springen
  </a>

  <header class="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4 md:px-10">
    <RouterLink :to="{ name: 'home' }" class="flex items-center gap-3 text-lg font-semibold">
      <HouseMark class="h-9 w-9" />
      Familie Wiedenbrueg
    </RouterLink>
    <AudioPlayer />
  </header>

  <main id="inhalt">
    <RouterView />
  </main>

  <footer class="grid gap-10 px-5 py-14 md:grid-cols-[1fr_2fr_auto] md:px-10">
    <div>
      <h2 class="eyebrow text-muted">Wer</h2>
      <p class="mt-2 text-2xl font-semibold">Familie Wiedenbrueg</p>
    </div>
    <div>
      <h2 class="eyebrow text-muted">Warum</h2>
      <p class="mt-2 max-w-[46ch] font-serif text-xl leading-snug">
        Ein digitales Denkmal für die Prinzipien, die uns leiten und uns daran erinnern, wer wir
        sein wollen.
      </p>
    </div>
    <p class="self-end text-sm text-muted">© {{ year }} Wiedenbrueg Foundation</p>
  </footer>
</template>
