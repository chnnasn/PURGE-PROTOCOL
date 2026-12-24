<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

defineProps<{
  tone?: 'orange' | 'dark' | 'volt'
  topText?: string
  bottomText?: string
}>()

const skew = ref(0)
let lastY = 0
let raf = 0

function onScroll() {
  const dy = window.scrollY - lastY
  lastY = window.scrollY
  skew.value = Math.max(-10, Math.min(10, dy * 0.14))
  cancelAnimationFrame(raf)
  raf = requestAnimationFrame(() => {
    skew.value *= 0.82
  })
}

onMounted(() => {
  lastY = window.scrollY
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <div class="kinetic-band" :class="`tone-${tone || 'orange'}`">
    <div class="band-row" :style="{ transform: `skewX(${skew}deg)` }">
      <div class="marquee-track track-left font-display">
        <span v-for="i in 4" :key="i">
          {{ topText || 'CORRECTION PROTOCOL // 肃正协议 // SHUANGJING ELECTRIC ST. // TACTICAL EXTRACTION WARGAME //' }}
        </span>
      </div>
    </div>
    <div class="band-row row-sub font-mono">
      <div class="marquee-track track-right">
        <span v-for="i in 4" :key="i">
          {{ bottomText || '16-UNIT TIME AXIS · 10 AUTONOMOUS AI SQUADS · 4×5 NODE GRID · XUANWU INDUSTRIES · SHARED STAMINA 150 ·' }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.kinetic-band {
  overflow: hidden;
  border-top: 1px solid var(--line-dark-strong);
  border-bottom: 1px solid var(--line-dark-strong);
  user-select: none;
}

.tone-orange {
  background: var(--accent-orange);
  color: var(--ink-dark);
}

.tone-volt {
  background: var(--accent-volt);
  color: var(--ink-dark);
}

.tone-dark {
  background: var(--bg-panel);
  color: var(--ink-light);
}

.band-row {
  overflow: hidden;
  white-space: nowrap;
  transition: transform 0.18s var(--ease-snap);
}

.marquee-track {
  display: inline-flex;
  gap: 32px;
  padding: 10px 0;
  font-size: clamp(1.3rem, 2.6vw, 2.2rem);
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  will-change: transform;
}

.track-left {
  animation: marquee-left 28s linear infinite;
}

.row-sub {
  border-top: 1px solid rgba(11, 13, 15, 0.22);
}

.tone-volt .row-sub {
  border-top-color: rgba(11, 13, 15, 0.22);
  color: var(--ink-dark);
}

.tone-dark .row-sub {
  border-top-color: var(--line-dark);
  color: var(--accent-volt);
}

.track-right {
  padding: 7px 0;
  font-size: 11px;
  letter-spacing: 0.18em;
  animation: marquee-right 34s linear infinite;
}
</style>
