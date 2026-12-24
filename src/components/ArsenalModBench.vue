<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ACCESSORIES, WEAPONS, type AccessorySpec, type WeaponSpec } from '../data/gameData'

const categories = ['全部', '火铳', '近战', '骇具', '盾牌', '爆破', '通用'] as const
const activeCategory = ref<(typeof categories)[number]>('全部')
const selectedWeaponId = ref(WEAPONS[0].id)
const mountedAccessoryIds = ref<number[]>([5]) // Pre-mount 马格南装药协议 for instant demo

const filteredWeapons = computed(() =>
  activeCategory.value === '全部'
    ? WEAPONS
    : WEAPONS.filter((w) => w.category === activeCategory.value)
)

const weapon = computed<WeaponSpec>(
  () => WEAPONS.find((w) => w.id === selectedWeaponId.value) || WEAPONS[0]
)

const mountedAccessories = computed<AccessorySpec[]>(() =>
  mountedAccessoryIds.value
    .map((id) => ACCESSORIES.find((a) => a.id === id))
    .filter((a): a is AccessorySpec => Boolean(a))
)

const computedStats = computed(() => {
  const base = weapon.value
  let dmg = base.damage
  let range = base.range
  let cd = base.cooldown
  for (const acc of mountedAccessories.value) {
    dmg += acc.dmgDelta
    range += acc.rangeDelta
    cd += acc.cdDelta
  }
  return {
    damage: Math.max(0, dmg),
    range: Math.max(0, range),
    cooldown: Math.max(1, cd),
    dmgDelta: Math.max(0, dmg) - base.damage,
    rangeDelta: Math.max(0, range) - base.range,
    cdDelta: Math.max(1, cd) - base.cooldown
  }
})

watch(selectedWeaponId, () => {
  // Trim mounted mods if new weapon has fewer slots
  const maxSlots = weapon.value.slots
  if (mountedAccessoryIds.value.length > maxSlots) {
    mountedAccessoryIds.value = mountedAccessoryIds.value.slice(0, maxSlots)
  }
})

function toggleAccessory(accId: number) {
  const idx = mountedAccessoryIds.value.indexOf(accId)
  if (idx >= 0) {
    mountedAccessoryIds.value.splice(idx, 1)
    return
  }
  if (weapon.value.slots === 0) return
  if (mountedAccessoryIds.value.length >= weapon.value.slots) {
    mountedAccessoryIds.value.shift()
  }
  mountedAccessoryIds.value.push(accId)
}

function isMounted(accId: number) {
  return mountedAccessoryIds.value.includes(accId)
}

function fmtDelta(v: number, invertGood = false) {
  if (v === 0) return ''
  const sign = v > 0 ? '+' : ''
  return `${sign}${v}${invertGood && v < 0 ? ' ★' : ''}`
}
</script>

<template>
  <section id="arsenal" class="arsenal-section swiss-grid-dark">
    <div class="spec-container">
      <div class="section-header-bar" data-reveal>
        <div class="section-index-giant">04</div>
        <div class="section-title-block">
          <span class="section-kicker">ARSENAL & GRID MODDING BENCH // 军械与改枪系统</span>
          <h2>格子军械库 · 实时配件改装台</h2>
        </div>
        <div class="filter-tabs">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            class="cat-btn font-mono"
            :class="{ 'is-active': activeCategory === cat }"
            data-cursor="FILTER"
            @click="activeCategory = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <div class="bench-layout">
        <!-- Left Weapon Selector List -->
        <div class="weapon-list" data-reveal>
          <button
            v-for="w in filteredWeapons"
            :key="w.id"
            type="button"
            class="weapon-row"
            :class="{ 'is-selected': w.id === weapon.id }"
            data-cursor="ARM"
            @click="selectedWeaponId = w.id"
          >
            <div class="w-thumb-box">
              <img :src="w.image" :alt="w.name" class="w-thumb pixel-art" />
            </div>
            <div class="w-info">
              <div class="w-name-line">
                <strong>{{ w.name }}</strong>
                <span class="w-cat font-mono">{{ w.category }}</span>
              </div>
              <div class="w-meta font-mono">
                <span>格数 {{ w.size }}</span>
                <span>槽位 {{ w.slots }}</span>
                <span>¥{{ w.value }}</span>
              </div>
            </div>
            <span class="w-arrow font-mono">→</span>
          </button>
        </div>

        <!-- Right Interactive Modding Bench -->
        <div class="mod-workbench chamfer-md reg-frame" data-reveal="slide-x">
          <div class="wb-topbar font-mono">
            <span>{{ weapon.manufacturer }}</span>
            <span>PATTERN: {{ weapon.pattern }} {{ weapon.knockback ? '// 击退 KNOCKBACK' : '' }}</span>
          </div>

          <!-- Weapon Blueprint Showcase -->
          <div class="wb-hero">
            <Transition name="shutter-blade" mode="out-in">
              <div :key="weapon.id" class="wb-sprite-stage halftone-dots">
                <img :src="weapon.image" :alt="weapon.name" class="wb-sprite pixel-art" />
                <div class="wb-title-overlay">
                  <h3 class="font-display">{{ weapon.name }}</h3>
                  <span class="font-mono">VAL ¥{{ weapon.value }} // RARITY LV.{{ weapon.rarity }}</span>
                </div>
              </div>
            </Transition>

            <!-- Exact Backpack Grid Visualizer -->
            <div class="grid-visualizer">
              <span class="font-mono gv-label">背包占用 // {{ weapon.size }}</span>
              <div
                class="gv-cells"
                :style="{
                  gridTemplateColumns: `repeat(${weapon.gridCols}, 24px)`,
                  gridTemplateRows: `repeat(${weapon.gridRows}, 24px)`
                }"
              >
                <span v-for="n in weapon.gridCols * weapon.gridRows" :key="n" class="gv-cell" />
              </div>
              <span class="font-mono gv-slots">
                改装槽 {{ mountedAccessories.length }} / {{ weapon.slots }}
              </span>
            </div>
          </div>

          <blockquote class="wb-lore">
            “{{ weapon.lore }}”
          </blockquote>

          <!-- Live Recomputed Stat Telemetry -->
          <div class="wb-stats">
            <div class="wb-stat-card">
              <span class="font-mono">单发伤害 // DMG</span>
              <div class="wb-stat-num font-display">
                <strong>{{ computedStats.damage }}</strong>
                <em
                  v-if="computedStats.dmgDelta !== 0"
                  class="font-mono"
                  :class="computedStats.dmgDelta > 0 ? 'delta-pos' : 'delta-neg'"
                >
                  {{ fmtDelta(computedStats.dmgDelta) }}
                </em>
              </div>
            </div>
            <div class="wb-stat-card">
              <span class="font-mono">有效射程 // RANGE</span>
              <div class="wb-stat-num font-display">
                <strong>{{ computedStats.range }}</strong>
                <em
                  v-if="computedStats.rangeDelta !== 0"
                  class="font-mono"
                  :class="computedStats.rangeDelta > 0 ? 'delta-pos' : 'delta-neg'"
                >
                  {{ fmtDelta(computedStats.rangeDelta) }}
                </em>
              </div>
            </div>
            <div class="wb-stat-card">
              <span class="font-mono">冷却周期 // CD</span>
              <div class="wb-stat-num font-display">
                <strong>{{ computedStats.cooldown }}</strong>
                <em
                  v-if="computedStats.cdDelta !== 0"
                  class="font-mono"
                  :class="computedStats.cdDelta < 0 ? 'delta-pos' : 'delta-neg'"
                >
                  {{ fmtDelta(computedStats.cdDelta, true) }}
                </em>
              </div>
            </div>
          </div>

          <!-- Interactive Accessory Rack -->
          <div class="mod-rack">
            <div class="rack-head font-mono">
              <span>CLICK TO MOUNT ACCESSORIES // 点击装配或卸载实战配件</span>
              <span v-if="weapon.slots === 0" class="no-slot-warn">该武器无改装槽位 (0 SLOTS)</span>
            </div>

            <div class="acc-grid">
              <button
                v-for="acc in ACCESSORIES"
                :key="acc.id"
                type="button"
                class="acc-card"
                :class="{
                  'is-mounted': isMounted(acc.id),
                  'is-disabled': weapon.slots === 0
                }"
                :disabled="weapon.slots === 0"
                data-cursor="MOD"
                @click="toggleAccessory(acc.id)"
              >
                <div class="acc-top">
                  <img :src="acc.image" :alt="acc.name" class="acc-img pixel-art" />
                  <span class="acc-state font-mono">{{ isMounted(acc.id) ? 'MOUNTED' : acc.size }}</span>
                </div>
                <strong class="acc-name">{{ acc.name }}</strong>
                <span class="acc-fx font-mono">{{ acc.effectText }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.arsenal-section {
  background: var(--bg-carbon);
  color: var(--ink-light);
  padding: clamp(64px, 8vw, 112px) 0;
  border-bottom: 1px solid var(--line-dark);
}

.filter-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.cat-btn {
  padding: 8px 12px;
  background: transparent;
  border: 1px solid var(--line-dark-strong);
  color: var(--ink-muted);
  font-size: 11px;
  cursor: pointer;
  transition: all 0.18s var(--ease-snap);
}

.cat-btn:hover,
.cat-btn.is-active {
  background: var(--accent-orange);
  border-color: var(--accent-orange);
  color: var(--ink-dark);
  font-weight: 700;
}

.bench-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr);
  gap: 28px;
  align-items: start;
}

.weapon-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 690px;
  overflow-y: auto;
  padding-right: 4px;
}

.weapon-row {
  display: grid;
  grid-template-columns: 78px 1fr auto;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  background: var(--bg-panel);
  border: 1px solid var(--line-dark);
  color: var(--ink-light);
  text-align: left;
  cursor: pointer;
  transition: all 0.2s var(--ease-snap);
}

.weapon-row:hover {
  border-color: var(--ink-light);
  transform: translateX(4px);
}

.weapon-row.is-selected {
  background: var(--accent-volt);
  border-color: var(--accent-volt);
  color: var(--ink-dark);
}

.w-thumb-box {
  height: 44px;
  background: rgba(11, 13, 15, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
}

.w-thumb {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.w-name-line {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.w-name-line strong {
  font-size: 14px;
}

.w-cat {
  font-size: 10px;
  padding: 1px 6px;
  border: 1px solid currentColor;
  opacity: 0.72;
}

.w-meta {
  display: flex;
  gap: 10px;
  font-size: 10px;
  opacity: 0.75;
}

.w-arrow {
  font-size: 14px;
}

/* Right Workbench */
.mod-workbench {
  background: var(--bg-panel);
  border: 1px solid var(--line-dark-strong);
  padding: clamp(18px, 3vw, 28px);
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.wb-topbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  color: var(--accent-teal);
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line-dark);
}

.wb-hero {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 16px;
  align-items: stretch;
}

.wb-sprite-stage {
  position: relative;
  min-height: 185px;
  background-color: var(--bg-carbon);
  border: 1px solid var(--line-dark-strong);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 20px 52px;
}

.wb-sprite {
  max-height: 112px;
  max-width: 88%;
  object-fit: contain;
  filter: drop-shadow(0 10px 18px rgba(0, 0, 0, 0.7));
}

.wb-title-overlay {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 10px;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
}

.wb-title-overlay h3 {
  font-size: 1.5rem;
}

.wb-title-overlay span {
  font-size: 10px;
  color: var(--accent-volt);
}

.grid-visualizer {
  min-width: 158px;
  background: var(--bg-carbon);
  border: 1px solid var(--line-dark);
  padding: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.gv-label,
.gv-slots {
  font-size: 10px;
  color: var(--ink-muted);
}

.gv-slots {
  color: var(--accent-orange);
  font-weight: 700;
}

.gv-cells {
  display: grid;
  gap: 3px;
}

.gv-cell {
  background: var(--accent-orange);
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.wb-lore {
  font-size: 13px;
  line-height: 1.72;
  color: #c8cdd3;
  border-left: 2px solid var(--accent-orange);
  padding: 4px 0 4px 14px;
}

.wb-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.wb-stat-card {
  background: var(--bg-carbon);
  border: 1px solid var(--line-dark);
  padding: 12px 14px;
}

.wb-stat-card > span {
  font-size: 10px;
  color: var(--ink-muted);
  display: block;
  margin-bottom: 6px;
}

.wb-stat-num {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.wb-stat-num strong {
  font-size: 2rem;
  line-height: 1;
}

.wb-stat-num em {
  font-style: normal;
  font-size: 12px;
  font-weight: 700;
}

.delta-pos {
  color: var(--accent-volt);
}

.delta-neg {
  color: var(--accent-orange);
}

.rack-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  font-size: 10px;
  letter-spacing: 0.12em;
  color: var(--ink-muted);
  margin-bottom: 10px;
}

.no-slot-warn {
  color: var(--accent-danger);
}

.acc-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
}

.acc-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px;
  background: var(--bg-carbon);
  border: 1px solid var(--line-dark);
  color: var(--ink-light);
  text-align: left;
  cursor: pointer;
  transition: all 0.2s var(--ease-snap);
}

.acc-card:hover:not(:disabled) {
  border-color: var(--accent-volt);
  transform: translateY(-2px);
}

.acc-card.is-mounted {
  background: var(--accent-orange);
  border-color: var(--accent-orange);
  color: var(--ink-dark);
}

.acc-card.is-disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.acc-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 4px;
}

.acc-img {
  width: 44px;
  height: 28px;
  object-fit: contain;
}

.acc-state {
  font-size: 9px;
  font-weight: 700;
  opacity: 0.85;
}

.acc-name {
  font-size: 11px;
  line-height: 1.25;
}

.acc-fx {
  font-size: 9px;
  opacity: 0.82;
}

@media (max-width: 1100px) {
  .bench-layout {
    grid-template-columns: 1fr;
  }
  .weapon-list {
    max-height: 320px;
  }
}

@media (max-width: 760px) {
  .wb-hero {
    grid-template-columns: 1fr;
  }
  .acc-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
