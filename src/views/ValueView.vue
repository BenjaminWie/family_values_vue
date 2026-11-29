<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { RouterLink } from 'vue-router'
import ExternalLink from '@/components/ExternalLink.vue'
import ValueBand from '@/components/ValueBand.vue'
import { splitStoryTitle } from '@/content/links'
import { findValue, values } from '@/content/values'

const props = defineProps<{ slug: string }>()

// The router guard only lets known slugs through.
const value = computed(() => findValue(props.slug)!)
const others = computed(() => values.filter((other) => other.slug !== props.slug))
const stories = computed(() =>
  value.value.stories.map((story) => ({ ...story, ...splitStoryTitle(story.title) }))
)

watchEffect(() => {
  document.title = `${value.value.name} · Familienwerte`
})
</script>

<template>
  <article>
    <header :data-tone="value.tone" class="band tone-surface overflow-hidden pb-10 pt-6 md:pb-14">
      <RouterLink :to="{ name: 'home' }" class="text-link">
        <span aria-hidden="true">←</span> Alle Werte
      </RouterLink>
      <p class="eyebrow mt-8">
        <template v-if="value.reach">{{ value.reach }} · </template>{{ value.stage }}
        <span class="opacity-80"> — {{ value.lead }}</span>
      </p>
      <h1 class="value-word mt-4">{{ value.name }}</h1>
      <div class="mt-8 grid items-end gap-8 md:mt-12 md:grid-cols-[3fr_2fr]">
        <figure>
          <blockquote class="max-w-[30ch] font-serif text-3xl italic leading-tight md:text-5xl">
            „{{ value.quote }}“
          </blockquote>
          <figcaption class="eyebrow mt-5 opacity-80">{{ value.author }}</figcaption>
        </figure>
        <img
          :src="value.image"
          alt=""
          width="1200"
          height="1200"
          class="aspect-square w-full max-w-md justify-self-end rounded-[2rem] object-cover"
        />
      </div>
    </header>

    <section class="px-5 py-14 md:px-10 md:py-20" aria-labelledby="warum">
      <h2 id="warum" class="text-4xl font-extrabold tracking-tight md:text-6xl">Warum das zählt</h2>
      <ul class="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
        <li v-for="narrative in value.narratives" :key="narrative.title">
          <img
            :src="narrative.image"
            :alt="`Diagramm: ${narrative.title}`"
            loading="lazy"
            decoding="async"
            class="aspect-[5/3] w-full rounded-2xl border border-line bg-white object-contain p-3"
          />
          <h3 class="mt-5 text-2xl font-bold leading-tight">{{ narrative.title }}</h3>
          <p class="mt-3 max-w-[60ch] font-serif text-xl leading-relaxed">
            {{ narrative.content }}
          </p>
          <ExternalLink :href="narrative.dataLink" class="mt-4">Quelle ansehen</ExternalLink>
        </li>
      </ul>
    </section>

    <section class="border-t border-line px-5 py-14 md:px-10 md:py-20" aria-labelledby="vorbilder">
      <h2 id="vorbilder" class="text-4xl font-extrabold tracking-tight md:text-6xl">
        Wer es vorgelebt hat
      </h2>
      <ul class="mt-10 grid gap-14">
        <li
          v-for="story in stories"
          :key="story.title"
          class="grid gap-6 md:grid-cols-[14rem_1fr] md:gap-10"
        >
          <img
            :src="story.image"
            :alt="story.name"
            width="1024"
            height="1024"
            loading="lazy"
            decoding="async"
            class="aspect-square w-40 rounded-[2rem] object-cover md:w-full"
          />
          <div>
            <h3 class="text-3xl font-extrabold leading-none tracking-tight md:text-4xl">
              {{ story.name }}
            </h3>
            <p v-if="story.tagline" class="eyebrow mt-3 text-muted">{{ story.tagline }}</p>
            <p class="mt-4 max-w-[64ch] font-serif text-xl leading-relaxed">{{ story.content }}</p>
            <ExternalLink :href="story.dataLink" class="mt-4">
              Mehr über {{ story.name }}
            </ExternalLink>
          </div>
        </li>
      </ul>
    </section>

    <nav aria-label="Weitere Werte">
      <ValueBand v-for="other in others" :key="other.slug" :value="other" compact />
    </nav>
  </article>
</template>
