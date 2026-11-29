<script setup lang="ts">
import ValueBand from '@/components/ValueBand.vue'
import { values } from '@/content/values'
</script>

<template>
  <section class="px-5 pb-10 pt-8 md:px-10 md:pb-14 md:pt-12">
    <h1 class="eyebrow text-muted">Familienwerte</h1>
    <p class="mt-3 max-w-[30ch] font-serif text-3xl leading-tight md:text-5xl">
      Unsere Werte sind der Kompass für unser gemeinsames Wachstum und ein harmonisches Miteinander.
    </p>
    <p class="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted md:text-xl">
      Es beginnt bei uns selbst, wächst im Miteinander und reicht in die Welt. Getragen wird alles
      von Dankbarkeit.
    </p>
  </section>

  <nav aria-label="Unsere vier Werte">
    <ValueBand v-for="value in values" :key="value.slug" :value="value" class="stripe-in" />
  </nav>
</template>
