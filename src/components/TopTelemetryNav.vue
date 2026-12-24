<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useScramble } from '../composables/useScramble'

const scrollPct = ref(0)
const coords = ref({ x: 0, y: 0 })
const activeSection = ref('hero')

const navItems = [
  { id: 'timeline', num: '01', label: '时间轴与活体战局' },
  { id: 'sector-map', num: '02', label: '双井电街' },
  { id: 'operators', num: '03', label: '干员档案' },
  { id: 'arsenal', num: '04', label: '军械改枪台' },
  { id: 'archive', num: '05', label: '遗物与据点' }
]

const brandScramble = useScramble('CORRECTION PROTOCOL')

function onScroll() {
  const doc = document.documentElement
  const max = doc.scrollHeight - window.innerHeight
  scrollPct.value = max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0

  for (const item of [...navItems].reverse()) {
    const el = document.getElementById(item.id)
    if (el && el.getBoundingClientRect().top <= 180) {
      activeSection.value = item.id
      return
    }
  }
  activeSection.value = 'hero'
}

function onMouseMove(e: MouseEvent) {
  coords.value.x = Math.round(e.clientX)
  coords.value.y = Math.round(e.clientY)
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('mousemove', onMouseMove, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('mousemove', onMouseMove)
})
</script>

<template>
  <header class="telemetry-nav">
    <div class="nav-progress-track">
      <div class="nav-progress-bar" :style="{ transform: `scaleX(${scrollPct / 100})` }" />
    </div>
    <div class="nav-inner spec-container">
      <a
        href="#hero"
        class="brand-plate"
        data-cursor="HOME"
        @mouseenter="brandScramble.trigger('CORRECTION PROTOCOL', 320)"
      >
        <span class="brand-badge font-mono">CP//04</span>
        <span class="brand-text">
          <strong>肃正协议</strong>
          <small class="font-mono">{{ brandScramble.display.value }}</small>
        </span>
      </a>

      <nav class="nav-links" aria-label="主导航">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          class="nav-link"
          :class="{ 'is-active': activeSection === item.id }"
          data-cursor="JUMP"
        >
          <span class="nav-num font-mono">{{ item.num }}</span>
          <span class="nav-label">{{ item.label }}</span>
        </a>
      </nav>

      <div class="nav-telemetry font-mono">
        <span class="live-dot" />
        <span>XY {{ String(coords.x).padStart(4, '0') }}:{{ String(coords.y).padStart(4, '0') }}</span>
        <span class="pct-pill">{{ String(scrollPct).padStart(3, '0') }}%</span>
      </div>
    </div>
  </header>
</template>

<style scoped>
.telemetry-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 500;
  background: rgba(11, 13, 15, 0.9);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line-dark);
}

.nav-progress-track {
  height: 2px;
  width: 100%;
  background: rgba(243, 241, 232, 0.08);
}

.nav-progress-bar {
  height: 100%;
  width: 100%;
  background: var(--accent-orange);
  transform-origin: left center;
  transition: transform 0.1s linear;
}

.nav-inner {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.brand-plate {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: var(--ink-light);
}

.brand-badge {
  background: var(--accent-orange);
  color: var(--ink-dark);
  font-size: 11px;
  font-weight: 700;
  padding: 5px 8px;
  letter-spacing: 0.08em;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.05;
}

.brand-text strong {
  font-size: 15px;
  letter-spacing: 0.1em;
}

.brand-text small {
  font-size: 9px;
  color: var(--ink-muted);
  letter-spacing: 0.18em;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  font-size: 12px;
  font-weight: 600;
  color: #c2c8cf;
  text-decoration: none;
  border: 1px solid transparent;
  transition: color 0.2s ease, background 0.2s ease, border-color 0.2s ease;
}

.nav-link:hover,
.nav-link.is-active {
  color: #101522;
  background: var(--accent-evac);
  border-color: var(--accent-evac);
}

.nav-link:hover .nav-num,
.nav-link:hover .nav-label,
.nav-link.is-active .nav-num,
.nav-link.is-active .nav-label {
  color: #101522;
  opacity: 1;
  font-weight: 700;
}

.nav-num {
  font-size: 10px;
  opacity: 0.7;
}

.nav-link.is-active .nav-num,
.nav-link:hover .nav-num {
  opacity: 1;
  font-weight: 700;
}

.nav-telemetry {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  color: var(--ink-muted);
}

.live-dot {
  width: 7px;
  height: 7px;
  background: var(--accent-teal);
  animation: pulse-signal 1.8s infinite;
}

.pct-pill {
  padding: 3px 7px;
  border: 1px solid var(--line-dark-strong);
  color: var(--ink-light);
}

@media (max-width: 1080px) {
  .nav-telemetry {
    display: none;
  }
}

@media (max-width: 780px) {
  .nav-links {
    display: none;
  }
}
</style>
