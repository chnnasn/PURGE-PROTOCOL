<script setup lang="ts">
import { onMounted, ref } from 'vue'

const emit = defineEmits<{ done: [] }>()

const progress = ref(0)
const opening = ref(false)
const gone = ref(false)

function finish() {
  if (opening.value) return
  progress.value = 100
  opening.value = true
  window.setTimeout(() => {
    gone.value = true
    emit('done')
  }, 560)
}

onMounted(() => {
  const start = performance.now()
  const duration = 760
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / duration)
    progress.value = Math.round(p * 100)
    if (p < 1) {
      requestAnimationFrame(step)
    } else {
      window.setTimeout(finish, 90)
    }
  }
  requestAnimationFrame(step)
})
</script>

<template>
  <div v-if="!gone" class="boot-shutter" :class="{ 'is-opening': opening }" @click="finish">
    <div class="shutter-blades">
      <div v-for="i in 5" :key="i" class="blade" :style="{ '--blade-i': i - 1 }" />
    </div>
    <div class="boot-hud">
      <div class="boot-top font-mono">
        <span>PROTOCOL // 肃正协议</span>
        <span>SHUANGJING SECTOR BOOT</span>
      </div>
      <div class="boot-center">
        <div class="boot-number font-display">{{ String(progress).padStart(3, '0') }}%</div>
        <div class="boot-bar">
          <div class="boot-bar-fill" :style="{ transform: `scaleX(${progress / 100})` }" />
        </div>
        <div class="boot-sub font-mono">
          <span>LOADING TACTICAL ARCHIVE // 4×5 NODE MATRIX // 10 AI SQUADS</span>
          <span class="skip-hint">[ CLICK TO SKIP ]</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.boot-shutter {
  position: fixed;
  inset: 0;
  z-index: 9999;
  cursor: pointer;
  overflow: hidden;
  user-select: none;
}

.shutter-blades {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
}

.blade {
  background: var(--bg-carbon);
  border-right: 1px solid rgba(243, 241, 232, 0.08);
  transform: translateY(0%);
  transition: transform 0.52s var(--ease-razor);
  transition-delay: calc(var(--blade-i) * 45ms);
}

.boot-shutter.is-opening .blade {
  transform: translateY(-102%);
}

.boot-hud {
  position: relative;
  z-index: 2;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(20px, 4vw, 48px);
  transition: opacity 0.24s ease, transform 0.36s var(--ease-snap);
}

.boot-shutter.is-opening .boot-hud {
  opacity: 0;
  transform: translateY(-24px);
}

.boot-top {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  letter-spacing: 0.16em;
  color: var(--ink-muted);
}

.boot-center {
  max-width: 720px;
}

.boot-number {
  font-size: clamp(4.2rem, 12vw, 9.5rem);
  font-weight: 700;
  line-height: 0.85;
  color: var(--ink-light);
  letter-spacing: -0.04em;
  margin-bottom: 18px;
}

.boot-bar {
  width: 100%;
  height: 6px;
  background: rgba(243, 241, 232, 0.14);
  margin-bottom: 14px;
  overflow: hidden;
}

.boot-bar-fill {
  height: 100%;
  width: 100%;
  background: var(--accent-orange);
  transform-origin: left center;
}

.boot-sub {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--accent-volt);
}

.skip-hint {
  color: var(--ink-muted);
}
</style>
