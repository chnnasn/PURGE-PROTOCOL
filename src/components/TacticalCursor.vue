<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const visible = ref(false)
const activeLabel = ref('')
const x = ref(-100)
const y = ref(-100)
const rx = ref(-100)
const ry = ref(-100)
const pressed = ref(false)

let rafId = 0

function onMove(e: MouseEvent) {
  x.value = e.clientX
  y.value = e.clientY
  if (!visible.value) {
    rx.value = e.clientX
    ry.value = e.clientY
    visible.value = true
  }
  const target = (e.target as HTMLElement | null)?.closest('[data-cursor], button, a') as HTMLElement | null
  if (target) {
    activeLabel.value = target.getAttribute('data-cursor') || 'SELECT'
  } else {
    activeLabel.value = ''
  }
}

function onDown() {
  pressed.value = true
}

function onUp() {
  pressed.value = false
}

function onLeave() {
  visible.value = false
}

function animate() {
  rx.value += (x.value - rx.value) * 0.24
  ry.value += (y.value - ry.value) * 0.24
  rafId = requestAnimationFrame(animate)
}

onMounted(() => {
  if (window.matchMedia('(pointer: coarse)').matches) return
  window.addEventListener('mousemove', onMove, { passive: true })
  window.addEventListener('mousedown', onDown)
  window.addEventListener('mouseup', onUp)
  document.addEventListener('mouseleave', onLeave)
  rafId = requestAnimationFrame(animate)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMove)
  window.removeEventListener('mousedown', onDown)
  window.removeEventListener('mouseup', onUp)
  document.removeEventListener('mouseleave', onLeave)
  cancelAnimationFrame(rafId)
})
</script>

<template>
  <div
    v-show="visible"
    class="tactical-reticle"
    :class="{ 'is-active': !!activeLabel, 'is-pressed': pressed }"
    :style="{ transform: `translate3d(${rx}px, ${ry}px, 0)` }"
  >
    <div class="reticle-box">
      <span class="c tl" />
      <span class="c tr" />
      <span class="c bl" />
      <span class="c br" />
      <span class="center-dot" />
    </div>
    <span v-if="activeLabel" class="reticle-tag font-mono">{{ activeLabel }}</span>
  </div>
</template>

<style scoped>
.tactical-reticle {
  position: fixed;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 9500;
  will-change: transform;
}

.reticle-box {
  position: relative;
  width: 24px;
  height: 24px;
  transform: translate(-50%, -50%);
  transition: width 0.22s var(--ease-snap), height 0.22s var(--ease-snap), transform 0.22s var(--ease-snap);
}

.tactical-reticle.is-active .reticle-box {
  width: 42px;
  height: 42px;
  transform: translate(-50%, -50%) rotate(45deg);
}

.tactical-reticle.is-pressed .reticle-box {
  width: 18px;
  height: 18px;
}

.c {
  position: absolute;
  width: 6px;
  height: 6px;
  border-color: var(--accent-orange);
  border-style: solid;
  border-width: 0;
}

.tactical-reticle.is-active .c {
  border-color: var(--accent-volt);
}

.tl {
  top: 0;
  left: 0;
  border-top-width: 1.5px;
  border-left-width: 1.5px;
}
.tr {
  top: 0;
  right: 0;
  border-top-width: 1.5px;
  border-right-width: 1.5px;
}
.bl {
  bottom: 0;
  left: 0;
  border-bottom-width: 1.5px;
  border-left-width: 1.5px;
}
.br {
  bottom: 0;
  right: 0;
  border-bottom-width: 1.5px;
  border-right-width: 1.5px;
}

.center-dot {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 3px;
  height: 3px;
  background: var(--accent-sunset);
  transform: translate(-50%, -50%);
}

.reticle-tag {
  position: absolute;
  top: 16px;
  left: 20px;
  background: var(--ink-dark);
  color: var(--accent-volt);
  border: 1px solid var(--accent-volt);
  padding: 2px 6px;
  font-size: 9px;
  letter-spacing: 0.14em;
  white-space: nowrap;
}
</style>
