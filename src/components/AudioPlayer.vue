<script setup lang="ts">
import { computed, ref, useTemplateRef } from 'vue'

// Served from /public so dev and production resolve the same file.
const src = `${import.meta.env.BASE_URL}family.mp3`

const audio = useTemplateRef<HTMLAudioElement>('audio')
const playing = ref(false)
const current = ref(0)
const duration = ref(0)
const failed = ref(false)

function format(seconds: number): string {
  const whole = Math.floor(seconds)
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}

const time = computed(() =>
  duration.value ? `${format(current.value)} / ${format(duration.value)}` : ''
)

async function toggle() {
  const el = audio.value
  if (!el) return
  if (!el.paused) {
    el.pause()
    return
  }
  try {
    await el.play()
  } catch {
    failed.value = true
  }
}

function seek(event: Event) {
  if (audio.value) audio.value.currentTime = Number((event.target as HTMLInputElement).value)
}
</script>

<template>
  <div class="flex items-center gap-3 rounded-full border-2 border-ink py-1 pl-1 pr-4">
    <button
      type="button"
      class="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full bg-ink text-paper transition-transform hover:scale-105 active:scale-95"
      :aria-label="playing ? 'Unser Lied pausieren' : 'Unser Lied abspielen'"
      @click="toggle"
    >
      <svg
        v-if="playing"
        viewBox="0 0 24 24"
        class="h-4 w-4"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
      </svg>
      <svg v-else viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
        <path d="M7 4v16l13-8z" />
      </svg>
    </button>

    <p v-if="failed" class="text-sm font-semibold" role="alert">
      Das Lied lässt sich gerade nicht laden.
    </p>
    <template v-else>
      <span class="text-sm font-semibold">Unser Lied</span>
      <input
        v-if="duration"
        type="range"
        class="w-24 accent-ink sm:w-32"
        min="0"
        step="1"
        :max="Math.floor(duration)"
        :value="Math.floor(current)"
        aria-label="Position im Lied"
        @input="seek"
      />
      <span v-if="time" class="text-sm tabular-nums text-muted">{{ time }}</span>
    </template>

    <audio
      ref="audio"
      :src="src"
      preload="none"
      @play="playing = true"
      @pause="playing = false"
      @ended="playing = false"
      @timeupdate="current = audio?.currentTime ?? 0"
      @loadedmetadata="duration = audio?.duration ?? 0"
      @error="failed = true"
    ></audio>
  </div>
</template>
