<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { STREET_SCENES } from '../data/gameData'
import { useScramble } from '../composables/useScramble'

const heroFeeds = [
  {
    id: 'official-cover',
    code: 'HQ-00 // COMMAND DESK',
    name: '行动指挥室封面',
    subtitle: 'OFFICIAL KEY ART — 落日窗景与全息投影终端',
    image: './assets/streets/hero-bg.png',
    coords: 'DUSK 17:42 // PETROL-01',
    risk: '官方主视觉'
  },
  ...STREET_SCENES.slice(0, 3)
]

const currentSceneIndex = ref(0)
const activeScene = computed(() => heroFeeds[currentSceneIndex.value])
const ctaScramble = useScramble('启动战局推演 // SIMULATE')
const autoTimer = ref<number | null>(null)

function selectScene(index: number) {
  currentSceneIndex.value = index
  resetAuto()
}

function resetAuto() {
  if (autoTimer.value) window.clearInterval(autoTimer.value)
  autoTimer.value = window.setInterval(() => {
    currentSceneIndex.value = (currentSceneIndex.value + 1) % heroFeeds.length
  }, 5800)
}

onMounted(() => {
  resetAuto()
})

onUnmounted(() => {
  if (autoTimer.value) window.clearInterval(autoTimer.value)
})
</script>

<template>
  <section id="hero" class="hero-stage swiss-grid-dark">
    <!-- Subtle Atmospheric Official Cover Backdrop + Petrol/Dusk Veil -->
    <div class="hero-cover-ambient" aria-hidden="true">
      <img :src="'./assets/streets/hero-bg.png'" alt="" class="ambient-img pixel-art" />
      <div class="ambient-veil" />
    </div>

    <!-- Vertical Graphic Index Rail -->
    <aside class="hero-rail font-mono" aria-hidden="true">
      <span>DOCUMENT // CLASS-A</span>
      <span class="rail-line" />
      <span>GODOT 4.5 // FORWARD+</span>
      <span class="rail-line" />
      <span>SECTOR // SHUANGJING</span>
    </aside>

    <div class="spec-container hero-grid">
      <!-- Left Avant-Garde Poster Typography Column -->
      <div class="hero-copy">
        <div class="hero-meta-strip font-mono">
          <span class="meta-chip is-hot">SPEC-00 // TACTICAL EXTRACTION</span>
          <span class="meta-chip is-cyan">搜 · 打 · 撤 像素战术战棋</span>
        </div>

        <div class="poster-title-stack">
          <div class="title-ghost font-display" aria-hidden="true">CORRECTION</div>
          <h1 class="hero-h1 font-display">
            <span class="line-cn">
              <span class="cn-block">肃正</span>
              <span class="cn-block is-accent">协议</span>
            </span>
            <span class="line-en">CORRECTION PROTOCOL</span>
          </h1>
        </div>

        <p class="hero-lead">
          在黄昏笼罩、医疗崩溃与封锁管制的<strong>双井电街</strong>，你从暗青指挥台派遣雇佣干员切入 16 节点城市迷宫。
          每一次移动、开火与搜箱都在压缩 <strong>16 单位时间轴</strong>——时间归零瞬间，
          幕后 <strong>10 支 AI 敌方小队</strong> 同步行动、彼此交火掉箱，清道夫增援随时空降。
          活下来，把格子背包里的筹码带回藏身处。
        </p>

        <div class="hero-actions">
          <a
            href="#timeline"
            class="btn-kinetic btn-kinetic--primary chamfer-sm"
            data-cursor="ENGAGE"
            @mouseenter="ctaScramble.trigger('启动战局推演 // SIMULATE', 320)"
          >
            <span>{{ ctaScramble.display.value }}</span>
            <span>→</span>
          </a>
          <a href="#arsenal" class="btn-kinetic chamfer-sm" data-cursor="INSPECT">
            <span>军械改枪台 // ARSENAL</span>
          </a>
        </div>

        <!-- Industrial Telemetry Key Metrics -->
        <div class="hero-spec-strip">
          <div class="spec-cell">
            <span class="spec-label font-mono">TIME AXIS</span>
            <strong class="spec-val font-display">16<small>UNIT</small></strong>
            <span class="spec-sub">每回合最少消耗 6 点</span>
          </div>
          <div class="spec-cell">
            <span class="spec-label font-mono">WORLD AI</span>
            <strong class="spec-val font-display">10<small>SQUADS</small></strong>
            <span class="spec-sub">幕后自主搜刮与交火</span>
          </div>
          <div class="spec-cell">
            <span class="spec-label font-mono">TEAM STAMINA</span>
            <strong class="spec-val font-display">150<small>MAX</small></strong>
            <span class="spec-sub">突袭 ×2.0 / 伏击 ×1.5</span>
          </div>
          <div class="spec-cell">
            <span class="spec-label font-mono">PUBLIC EVAC</span>
            <strong class="spec-val font-display">R-07<small>OPEN</small></strong>
            <span class="spec-sub">核心区 40% 情报暴露</span>
          </div>
        </div>
      </div>

      <!-- Right Holographic Cyan Projection Frame (echoing the Cover Wall Screen) -->
      <div class="hero-visual">
        <div class="viewfinder-shell reg-frame chamfer-md">
          <div class="vf-topbar font-mono">
            <span class="vf-rec"><i /> HOLOGRAM FEED // {{ activeScene.code }}</span>
            <span>{{ activeScene.coords }}</span>
          </div>

          <div class="vf-stage">
            <Transition name="shutter-blade" mode="out-in">
              <div :key="activeScene.id" class="vf-media-wrap">
                <img
                  :src="activeScene.image"
                  :alt="activeScene.name"
                  class="vf-image pixel-art"
                  :class="{ 'is-cover': activeScene.id === 'official-cover' }"
                />
                <div class="vf-halftone halftone-dots" />
                <div class="vf-scanline" />
              </div>
            </Transition>

            <!-- Graphic Stamp Overlay -->
            <div class="vf-overlay-caption">
              <div class="vf-risk-tag font-mono">{{ activeScene.risk }}</div>
              <div class="vf-name-box">
                <h3 class="font-display">{{ activeScene.name }}</h3>
                <p class="font-mono">{{ activeScene.subtitle }}</p>
              </div>
            </div>
          </div>

          <!-- Scene Selector Index Tabs -->
          <div class="vf-selector">
            <button
              v-for="(scene, idx) in heroFeeds"
              :key="scene.id"
              type="button"
              class="vf-tab font-mono"
              :class="{ 'is-active': idx === currentSceneIndex }"
              data-cursor="CAM"
              @click="selectScene(idx)"
            >
              <span class="vf-tab-idx">0{{ idx + 1 }}</span>
              <span class="vf-tab-name">{{ scene.name }}</span>
            </button>
          </div>
        </div>

        <div class="hazard-footer">
          <div class="hazard-stripe hazard-bar" />
          <span class="font-mono">ENTRY RESTRICTED // WEAPON CONTROL ACTIVE</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-stage {
  position: relative;
  min-height: 100vh;
  padding: 96px 0 64px;
  display: flex;
  align-items: center;
  overflow: hidden;
  border-bottom: 1px solid var(--line-dark);
  background-color: var(--bg-carbon);
}

.hero-cover-ambient {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.ambient-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: right center;
  opacity: 0.14;
  filter: grayscale(0.55) contrast(1.1);
}

.ambient-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(105deg, rgba(11, 13, 15, 0.98) 38%, rgba(11, 13, 15, 0.84) 72%, rgba(11, 13, 15, 0.72) 100%);
}

.hero-rail {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%) rotate(180deg);
  writing-mode: vertical-rl;
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 10px;
  letter-spacing: 0.22em;
  color: var(--ink-muted);
  opacity: 0.72;
  pointer-events: none;
  z-index: 2;
}

.rail-line {
  width: 1px;
  height: 36px;
  background: var(--line-dark-strong);
}

.hero-grid {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  gap: clamp(28px, 4vw, 56px);
  align-items: center;
}

.hero-meta-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.meta-chip {
  font-size: 11px;
  letter-spacing: 0.14em;
  padding: 5px 10px;
  border: 1px solid var(--line-dark-strong);
  color: var(--ink-light);
}

.meta-chip.is-hot {
  background: var(--accent-evac);
  border-color: var(--accent-evac);
  color: var(--ink-dark);
  font-weight: 700;
}

.meta-chip.is-cyan {
  border-color: var(--line-dark-strong);
  color: var(--ink-light);
  background: rgba(243, 241, 232, 0.05);
}

.poster-title-stack {
  position: relative;
  margin-bottom: 24px;
}

.title-ghost {
  position: absolute;
  top: -28px;
  left: -8px;
  font-size: clamp(3.4rem, 7.2vw, 6.4rem);
  font-weight: 700;
  line-height: 0.85;
  color: transparent;
  -webkit-text-stroke: 1px rgba(243, 241, 232, 0.12);
  pointer-events: none;
  user-select: none;
  letter-spacing: -0.04em;
  white-space: nowrap;
}

.hero-h1 {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.line-cn {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 12px;
  font-size: clamp(3.6rem, 7.6vw, 6.8rem);
  font-weight: 900;
  line-height: 0.92;
  letter-spacing: -0.03em;
}

.cn-block.is-accent {
  color: var(--ink-dark);
  background: var(--accent-orange);
  padding: 2px 18px 8px;
  clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%);
}

.line-en {
  font-size: clamp(1.1rem, 2.2vw, 1.85rem);
  letter-spacing: 0.34em;
  color: var(--ink-muted);
  font-weight: 700;
  padding-top: 6px;
}

.hero-lead {
  font-size: clamp(0.96rem, 1.15vw, 1.06rem);
  line-height: 1.78;
  color: #c9cdd2;
  max-width: 58ch;
  margin-bottom: 28px;
  border-left: 3px solid var(--accent-orange);
  padding-left: 16px;
}

.hero-lead strong {
  color: var(--ink-light);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 34px;
}

.hero-spec-strip {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border: 1px solid var(--line-dark);
  background: rgba(19, 23, 27, 0.88);
}

.spec-cell {
  padding: 14px 12px;
  border-right: 1px solid var(--line-dark);
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.spec-cell:last-child {
  border-right: none;
}

.spec-label {
  font-size: 9px;
  letter-spacing: 0.14em;
  color: var(--ink-muted);
}

.spec-val {
  font-size: clamp(1.5rem, 2.2vw, 2rem);
  line-height: 1;
  color: var(--ink-light);
}

.spec-val small {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--accent-volt);
  margin-left: 4px;
}

.spec-sub {
  font-size: 11px;
  color: var(--ink-muted);
}

/* Right Optical Hologram Frame — Directly echoes the Cover Cyan Wall Frame */
.viewfinder-shell {
  background: var(--bg-panel);
  border: 1px solid var(--line-dark-strong);
  padding: 14px;
}

.vf-topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  color: var(--ink-muted);
  padding-bottom: 10px;
  margin-bottom: 10px;
  border-bottom: 1px solid var(--line-dark);
}

.vf-rec {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ink-light);
}

.vf-rec i {
  width: 8px;
  height: 8px;
  background: var(--accent-orange);
  display: inline-block;
  animation: pulse-signal 1.2s infinite;
}

.vf-stage {
  position: relative;
  aspect-ratio: 16 / 10.6;
  overflow: hidden;
  background: #07090b;
  border: 1px solid var(--line-dark);
}

.vf-media-wrap {
  position: relative;
  width: 100%;
  height: 100%;
}

.vf-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 53%;
  filter: contrast(1.04);
}

.vf-image.is-cover {
  object-position: center center;
}

.vf-halftone {
  position: absolute;
  inset: 0;
  opacity: 0.2;
  pointer-events: none;
}

.vf-scanline {
  position: absolute;
  left: 0;
  right: 0;
  height: 22%;
  background: linear-gradient(to bottom, transparent, rgba(255, 77, 0, 0.14), transparent);
  animation: scanline-sweep 4.5s linear infinite;
  pointer-events: none;
}

.vf-overlay-caption {
  position: absolute;
  inset: auto 0 0 0;
  padding: 16px;
  background: linear-gradient(to top, rgba(11, 13, 15, 0.95) 20%, transparent);
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 12px;
}

.vf-name-box h3 {
  font-size: 1.3rem;
  letter-spacing: 0.04em;
  color: var(--ink-light);
}

.vf-name-box p {
  font-size: 11px;
  color: var(--ink-muted);
}

.vf-risk-tag {
  order: 2;
  background: var(--accent-orange);
  color: var(--ink-dark);
  font-size: 10px;
  font-weight: 700;
  padding: 4px 9px;
  white-space: nowrap;
}

.vf-selector {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  margin-top: 10px;
}

.vf-tab {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 8px 9px;
  background: var(--bg-carbon);
  border: 1px solid var(--line-dark);
  color: #c2c8cf;
  cursor: pointer;
  text-align: left;
  transition: all 0.22s var(--ease-snap);
}

.vf-tab:hover {
  border-color: var(--accent-cyan);
  color: var(--ink-light);
}

.vf-tab.is-active {
  background: var(--accent-evac);
  border-color: var(--accent-evac);
  color: #101522;
}

.vf-tab.is-active .vf-tab-idx,
.vf-tab.is-active .vf-tab-name {
  color: #101522;
  opacity: 1;
}

.vf-tab-idx {
  font-size: 10px;
  opacity: 0.72;
}

.vf-tab-name {
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 100%;
}

.hazard-footer {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 10px;
  font-size: 10px;
  letter-spacing: 0.16em;
  color: var(--ink-muted);
}

.hazard-bar {
  flex: 1;
  height: 10px;
}

@media (max-width: 1100px) {
  .hero-rail {
    display: none;
  }
  .hero-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .hero-spec-strip {
    grid-template-columns: repeat(2, 1fr);
  }
  .vf-selector {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
