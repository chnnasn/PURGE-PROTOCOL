<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  ENEMIES,
  OPERATORS,
  PERMISSION_LABELS,
  STREET_CONTRACTORS
} from '../data/gameData'

const activeOpIndex = ref(0)
const subTab = ref<'contractors' | 'enemies'>('enemies')
const op = computed(() => OPERATORS[activeOpIndex.value])
</script>

<template>
  <section id="operators" class="operators-section swiss-grid-light">
    <div class="spec-container">
      <div class="section-header-bar" data-reveal>
        <div class="section-index-giant">03</div>
        <div class="section-title-block">
          <span class="section-kicker">PERSONNEL & HOSTILE INDEX // 干员编队</span>
          <h2>干员档案与封锁区敌对序列</h2>
        </div>
        <div class="op-quick-switcher">
          <button
            v-for="(item, idx) in OPERATORS"
            :key="item.id"
            type="button"
            class="op-pill font-mono"
            :class="{ 'is-active': idx === activeOpIndex }"
            data-cursor="DOSSIER"
            @click="activeOpIndex = idx"
          >
            <span>0{{ idx + 1 }}</span>
            <strong>{{ item.name }}</strong>
          </button>
        </div>
      </div>

      <!-- Main Avant-Garde Poster Dossier -->
      <div class="dossier-stage" data-reveal>
        <!-- Left Portrait Frame -->
        <div class="portrait-poster reg-frame">
          <div class="poster-bg-word font-display" aria-hidden="true">{{ op.enName }}</div>
          <div class="poster-halftone halftone-dots-dark" />

          <Transition name="shutter-blade" mode="out-in">
            <div :key="op.id" class="portrait-wrap">
              <img :src="op.portrait" :alt="op.name" class="portrait-img pixel-art" />
            </div>
          </Transition>

          <div class="portrait-stamp font-mono">
            <span>{{ op.code }}</span>
            <span>{{ op.tag }}</span>
          </div>
        </div>

        <!-- Right Spec Sheet -->
        <div class="spec-sheet chamfer-md">
          <Transition name="shutter-blade" mode="out-in">
            <div :key="op.id" class="sheet-inner">
              <div class="sheet-top">
                <div>
                  <span class="sheet-faction font-mono">{{ op.faction }}</span>
                  <h3 class="sheet-name font-display">
                    {{ op.name }} <small>{{ op.enName }}</small>
                  </h3>
                  <div class="sheet-role font-mono">{{ op.role }}</div>
                </div>
                <div class="cost-box font-mono">
                  <span>出征费用</span>
                  <strong class="font-display">¥{{ op.cost }}</strong>
                </div>
              </div>

              <p class="sheet-summary">{{ op.summary }}</p>

              <!-- Core Stat Bars -->
              <div class="stat-bars">
                <div class="stat-row">
                  <span class="font-mono">最大生命值 // MAX HP</span>
                  <div class="bar-track">
                    <div class="bar-fill" :style="{ width: `${(op.hp / 8) * 100}%` }" />
                  </div>
                  <strong class="font-mono">{{ op.hp }}</strong>
                </div>
                <div class="stat-row">
                  <span class="font-mono">战术移动力 // MOVE</span>
                  <div class="bar-track">
                    <div class="bar-fill is-teal" :style="{ width: `${(op.move / 5) * 100}%` }" />
                  </div>
                  <strong class="font-mono">{{ op.move }}</strong>
                </div>
                <div class="stat-row">
                  <span class="font-mono">行动速率 // SPEED COST</span>
                  <div class="bar-track">
                    <div class="bar-fill is-volt" :style="{ width: `${(op.speed / 4) * 100}%` }" />
                  </div>
                  <strong class="font-mono">{{ op.speed }}</strong>
                </div>
                <div class="stat-row">
                  <span class="font-mono">背包携带力 // CARRY</span>
                  <div class="bar-track">
                    <div class="bar-fill is-orange" :style="{ width: `${(op.carry / 12) * 100}%` }" />
                  </div>
                  <strong class="font-mono">{{ op.carry }} 格</strong>
                </div>
              </div>

              <!-- 5-Axis Weapon Permission Matrix -->
              <div class="perm-block">
                <div class="perm-title font-mono">武器权限许可 // WEAPON ACCESS MATRIX</div>
                <div class="perm-grid">
                  <div
                    v-for="(label, idx) in PERMISSION_LABELS"
                    :key="label"
                    class="perm-cell font-mono"
                    :class="{ 'is-granted': op.permissions[idx] === 1 }"
                  >
                    <span class="perm-state">{{ op.permissions[idx] === 1 ? 'GRANTED' : 'LOCKED' }}</span>
                    <strong>{{ label }}</strong>
                  </div>
                </div>
              </div>

              <div class="tactical-tip">
                <span class="font-mono">TACTICAL NOTE //</span>
                <p>{{ op.tacticalNote }}</p>
              </div>
            </div>
          </Transition>
        </div>
      </div>

      <!-- Bottom Switchable Intelligence Shelf: Hostile Units vs Street Contractors -->
      <div class="intel-shelf" data-reveal>
        <div class="shelf-tabs">
          <button
            type="button"
            class="shelf-tab font-mono"
            :class="{ 'is-active': subTab === 'enemies' }"
            data-cursor="HOSTILES"
            @click="subTab = 'enemies'"
          >
            封锁区敌方单位档案 [06]
          </button>
          <button
            type="button"
            class="shelf-tab font-mono"
            :class="{ 'is-active': subTab === 'contractors' }"
            data-cursor="CREW"
            @click="subTab = 'contractors'"
          >
            街头外包雇员序列 [05]
          </button>
        </div>

        <div v-if="subTab === 'enemies'" class="enemy-grid">
          <article v-for="en in ENEMIES" :key="en.id" class="enemy-card">
            <div class="enemy-head">
              <img :src="en.avatar" :alt="en.name" class="enemy-avatar pixel-art" />
              <div>
                <span class="enemy-code font-mono">{{ en.codeName }}</span>
                <h4>{{ en.name }}</h4>
              </div>
              <span class="threat-badge font-mono" :class="`threat-${en.threat.toLowerCase()}`">
                {{ en.threat }}
              </span>
            </div>
            <p class="enemy-desc">{{ en.behavior }}</p>
            <div class="enemy-stats font-mono">
              <span>HP {{ en.hp }}</span>
              <span>ATK {{ en.atk }}</span>
              <span>MOV {{ en.move }}</span>
              <span>索敌 {{ en.detectRange }}</span>
            </div>
          </article>
        </div>

        <div v-else class="contractor-table-wrap">
          <table class="contractor-table font-mono">
            <thead>
              <tr>
                <th>雇员代号</th>
                <th>专属武器权限</th>
                <th>生命 HP</th>
                <th>移动 / 速率</th>
                <th>携带力</th>
                <th>出征费用</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="c in STREET_CONTRACTORS" :key="c.id">
                <td class="c-name">{{ c.name }}</td>
                <td><span class="license-chip">{{ c.license }}</span></td>
                <td>{{ c.hp }}</td>
                <td>{{ c.move }} / {{ c.speed }}</td>
                <td>{{ c.carry }} 格</td>
                <td>{{ c.cost === 0 ? '免费基础' : `¥${c.cost}` }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.operators-section {
  background: var(--bg-concrete);
  color: var(--ink-dark);
  padding: clamp(64px, 8vw, 112px) 0;
  border-bottom: 3px solid var(--bg-navy-bezel);
}

.op-quick-switcher {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.op-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: transparent;
  border: 1.5px solid var(--ink-dark);
  color: var(--ink-dark);
  cursor: pointer;
  font-size: 12px;
  transition: all 0.2s var(--ease-snap);
}

.op-pill:hover,
.op-pill.is-active {
  background: var(--ink-dark);
  color: var(--accent-volt);
}

.op-pill strong {
  font-family: var(--font-sans);
  font-size: 13px;
}

.dossier-stage {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  gap: 28px;
  margin-bottom: 36px;
}

.portrait-poster {
  position: relative;
  min-height: 500px;
  background: #d8d4c7;
  border: 1.5px solid var(--ink-dark);
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.poster-bg-word {
  position: absolute;
  top: 18px;
  left: -12px;
  font-size: clamp(4.5rem, 9vw, 8rem);
  font-weight: 700;
  line-height: 0.85;
  color: rgba(13, 15, 17, 0.08);
  white-space: nowrap;
  pointer-events: none;
  letter-spacing: -0.04em;
}

.poster-halftone {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.portrait-wrap {
  position: relative;
  z-index: 2;
  height: 440px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 36px;
}

.portrait-img {
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
  filter: drop-shadow(12px 10px 0 rgba(13, 15, 17, 0.24));
}

.portrait-stamp {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 3;
  background: var(--ink-dark);
  color: var(--ink-light);
  padding: 10px 16px;
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  letter-spacing: 0.14em;
}

.portrait-stamp span:last-child {
  color: var(--accent-orange);
}

/* Right Spec Sheet */
.spec-sheet {
  background: var(--bg-carbon);
  color: var(--ink-light);
  padding: clamp(22px, 3.2vw, 34px);
}

.sheet-inner {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.sheet-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--line-dark);
}

.sheet-faction {
  font-size: 10px;
  letter-spacing: 0.16em;
  color: var(--accent-orange);
}

.sheet-name {
  font-size: clamp(2rem, 3.5vw, 2.8rem);
  line-height: 1.05;
  margin-top: 4px;
}

.sheet-name small {
  font-size: 0.45em;
  color: var(--ink-muted);
  letter-spacing: 0.14em;
  margin-left: 8px;
}

.sheet-role {
  font-size: 12px;
  color: var(--accent-volt);
  margin-top: 6px;
}

.cost-box {
  border: 1px solid var(--line-dark-strong);
  padding: 8px 14px;
  text-align: right;
}

.cost-box span {
  display: block;
  font-size: 10px;
  color: var(--ink-muted);
}

.cost-box strong {
  font-size: 1.5rem;
  color: var(--accent-volt);
}

.sheet-summary {
  font-size: 14px;
  line-height: 1.75;
  color: #cdd2d8;
}

.stat-bars {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.stat-row {
  display: grid;
  grid-template-columns: 165px 1fr 54px;
  align-items: center;
  gap: 12px;
  font-size: 11px;
}

.stat-row strong {
  text-align: right;
  color: var(--ink-light);
}

.bar-track {
  height: 10px;
  background: rgba(243, 241, 232, 0.1);
}

.bar-fill {
  height: 100%;
  background: var(--ink-light);
  transition: width 0.45s var(--ease-snap);
}

.bar-fill.is-teal {
  background: var(--accent-teal);
}
.bar-fill.is-volt {
  background: var(--accent-volt);
}
.bar-fill.is-orange {
  background: var(--accent-orange);
}

.perm-title {
  font-size: 11px;
  color: var(--ink-muted);
  margin-bottom: 10px;
}

.perm-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 6px;
}

.perm-cell {
  border: 1px solid var(--line-dark);
  padding: 10px 6px;
  text-align: center;
  opacity: 0.38;
}

.perm-cell.is-granted {
  opacity: 1;
  background: var(--accent-orange);
  border-color: var(--accent-orange);
  color: var(--ink-dark);
}

.perm-state {
  display: block;
  font-size: 8px;
  letter-spacing: 0.1em;
}

.perm-cell strong {
  font-family: var(--font-sans);
  font-size: 13px;
}

.tactical-tip {
  border-left: 3px solid var(--accent-volt);
  background: rgba(216, 255, 0, 0.06);
  padding: 12px 14px;
  font-size: 12px;
  color: #dce0e6;
}

.tactical-tip span {
  color: var(--accent-volt);
  font-weight: 700;
  font-size: 11px;
}

/* Intel Shelf */
.intel-shelf {
  border: 1.5px solid var(--ink-dark);
  background: var(--bg-concrete-alt);
}

.shelf-tabs {
  display: flex;
  border-bottom: 1.5px solid var(--ink-dark);
}

.shelf-tab {
  flex: 1;
  padding: 14px 18px;
  background: transparent;
  border: none;
  border-right: 1px solid var(--ink-dark);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--ink-dark);
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}

.shelf-tab:last-child {
  border-right: none;
}

.shelf-tab.is-active {
  background: var(--ink-dark);
  color: var(--accent-volt);
}

.enemy-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.enemy-card {
  padding: 18px;
  border-right: 1px solid var(--line-light-strong);
  border-bottom: 1px solid var(--line-light-strong);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.enemy-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.enemy-avatar {
  width: 54px;
  height: 50px;
  object-fit: contain;
  background: var(--bg-carbon);
  border: 1px solid var(--ink-dark);
  padding: 3px;
}

.enemy-code {
  font-size: 9px;
  color: var(--ink-dark-muted);
  display: block;
}

.enemy-head h4 {
  font-size: 15px;
}

.threat-badge {
  margin-left: auto;
  font-size: 10px;
  font-weight: 700;
  padding: 3px 7px;
  border: 1px solid var(--ink-dark);
}

.threat-crit {
  background: var(--accent-crimson);
  border-color: var(--accent-crimson);
  color: #ffffff;
}

.threat-high {
  background: var(--ink-dark);
  color: var(--accent-volt);
}

.enemy-desc {
  font-size: 12px;
  color: var(--ink-dark-muted);
  line-height: 1.55;
}

.enemy-stats {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  font-weight: 700;
  padding-top: 8px;
  border-top: 1px solid var(--line-light);
}

.contractor-table-wrap {
  overflow-x: auto;
}

.contractor-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}

.contractor-table th,
.contractor-table td {
  padding: 13px 16px;
  border-bottom: 1px solid var(--line-light-strong);
  text-align: left;
}

.contractor-table th {
  background: rgba(13, 15, 17, 0.08);
  font-size: 11px;
}

.c-name {
  font-family: var(--font-sans);
  font-weight: 700;
}

.license-chip {
  background: var(--ink-dark);
  color: var(--accent-volt);
  padding: 3px 8px;
  font-size: 11px;
}

@media (max-width: 1024px) {
  .dossier-stage {
    grid-template-columns: 1fr;
  }
  .enemy-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .enemy-grid {
    grid-template-columns: 1fr;
  }
  .stat-row {
    grid-template-columns: 1fr;
    gap: 4px;
  }
}
</style>
