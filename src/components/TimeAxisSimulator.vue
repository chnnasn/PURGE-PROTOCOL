<script setup lang="ts">
import { computed, ref } from 'vue'
import { WORLD_PIPELINE_STAGES } from '../data/gameData'

const TIME_MAX = 16
const STAMINA_MAX = 150

const timeAxis = ref(TIME_MAX)
const stamina = ref(STAMINA_MAX)
const worldRound = ref(1)
const activeStage = ref(-1)
const flashTrigger = ref(false)
const eventLogs = ref<Array<{ round: number; tag: string; text: string }>>([
  {
    round: 1,
    tag: 'INIT',
    text: '小队已空降双井电街北哨卡。10 支 AI 敌方小队正在封锁区同步行动。'
  }
])

const isHungry = computed(() => stamina.value <= 0)
const publicEvacOpen = computed(() => worldRound.value >= 7)

const scriptedWorldEvents = [
  { tag: 'COMBAT', text: 'AI 小队 #03 与 #08 在「内环东百货口」遭遇并发生真实扣血交火，地面遗留战利品尸体箱。' },
  { tag: 'INTEL', text: '核心区 LV.2 触发 40% 情报暴露判定！「双井十字核心」敌军位置已暴露 1 回合。' },
  { tag: 'DROP', text: '清道夫增援小队已空降落位，向高热房间「旧网吧数据核」高速收束。' },
  { tag: 'HEAT', text: '无人房间产热上升，声纹雷达截获「内环西南诊所」容器翻找声。' },
  { tag: 'BT-AI', text: '残编小队 #05 触发避战意图，放弃搜刮并向常规撤离点逃逸。' }
]

function pushLog(tag: string, text: string) {
  eventLogs.value.unshift({ round: worldRound.value, tag, text })
  if (eventLogs.value.length > 6) eventLogs.value.pop()
}

function triggerWorldAdvance() {
  worldRound.value += 1
  flashTrigger.value = true
  window.setTimeout(() => {
    flashTrigger.value = false
  }, 420)

  // Sweep the 9 deterministic stages visually
  activeStage.value = 0
  let step = 0
  const timer = window.setInterval(() => {
    step += 1
    if (step >= WORLD_PIPELINE_STAGES.length) {
      window.clearInterval(timer)
      window.setTimeout(() => {
        activeStage.value = -1
      }, 280)
    } else {
      activeStage.value = step
    }
  }, 65)

  if (worldRound.value === 7) {
    pushLog('EVAC-OPEN', '第 7 世界回合抵达！东/西两侧「公共撤离点（红出口）」现已全面开放！')
  } else {
    const ev = scriptedWorldEvents[(worldRound.value - 2) % scriptedWorldEvents.length]
    pushLog(ev.tag, ev.text)
  }
}

function consumeTime(cost: number, staminaCost: number, label: string) {
  if (staminaCost > 0) {
    stamina.value = Math.max(0, stamina.value - staminaCost)
  }
  let remaining = cost
  let advanced = false
  while (remaining > 0) {
    if (timeAxis.value > remaining) {
      timeAxis.value -= remaining
      remaining = 0
    } else {
      remaining -= timeAxis.value
      timeAxis.value = TIME_MAX
      advanced = true
      triggerWorldAdvance()
    }
  }
  pushLog('ACT', `${label}：时间轴 -${cost}${staminaCost > 0 ? ` / 团队体力 -${staminaCost}` : ''}${advanced ? ' → 触发世界回合推进！' : ''}`)
}

function eatCannedFish() {
  stamina.value = Math.min(STAMINA_MAX, stamina.value + 40)
  pushLog('SUPPLY', '开启「深海小鱼罐头」：团队体力 +40，同步回复 1 点生命值。')
}

function resetSim() {
  timeAxis.value = TIME_MAX
  stamina.value = STAMINA_MAX
  worldRound.value = 1
  activeStage.value = -1
  eventLogs.value = [
    {
      round: 1,
      tag: 'RESET',
      text: '战局推演已重置。时间轴 16/16，共享体力 150/150。'
    }
  ]
}
</script>

<template>
  <section id="timeline" class="timeline-section swiss-grid-light">
    <div class="spec-container">
      <div class="section-header-bar" data-reveal>
        <div class="section-index-giant">01</div>
        <div class="section-title-block">
          <span class="section-kicker">CORE LOOP // TIME AXIS & LIVING WORLD</span>
          <h2>16 单位时间轴 · 活体世界回合</h2>
        </div>
        <div class="section-side-note font-mono">
          <span>MIN COST: 6 PTS / TURN</span>
          <span>STAMINA POOL: 150</span>
        </div>
      </div>

      <div class="sim-layout" :class="{ 'is-flashing': flashTrigger }">
        <!-- Left Interactive Telemetry Console -->
        <div class="console-card chamfer-md" data-reveal>
          <div class="console-head font-mono">
            <span>TACTICAL TIMELINE CONSOLE // 可交互推演</span>
            <div class="round-badges">
              <span class="badge-round">WORLD ROUND {{ String(worldRound).padStart(2, '0') }}</span>
              <span class="badge-evac" :class="{ 'is-open': publicEvacOpen }">
                {{ publicEvacOpen ? '公共红出口：已开放' : `公共红出口：${7 - worldRound} 回合后` }}
              </span>
            </div>
          </div>

          <!-- 16-Unit Industrial Time Ruler -->
          <div class="meter-block">
            <div class="meter-meta font-mono">
              <span>时间轴剩余 // TIME AXIS</span>
              <strong>{{ timeAxis }} / {{ TIME_MAX }} UNIT</strong>
            </div>
            <div class="ruler-segments">
              <div
                v-for="seg in TIME_MAX"
                :key="seg"
                class="ruler-seg"
                :class="{
                  'is-filled': seg <= timeAxis,
                  'is-threshold': seg === 10
                }"
              >
                <span class="seg-num font-mono">{{ String(seg).padStart(2, '0') }}</span>
              </div>
            </div>
            <div class="ruler-foot font-mono">
              <span>▼ 归零即触发 9 阶段世界回合</span>
              <span>每回合最低消耗红线（6 点）</span>
            </div>
          </div>

          <!-- Shared Team Stamina Meter -->
          <div class="meter-block stamina-block">
            <div class="meter-meta font-mono">
              <span>全队共享体力 // SHARED STAMINA</span>
              <strong :class="{ 'text-danger': isHungry }">
                {{ stamina }} / {{ STAMINA_MAX }}
                <em v-if="isHungry">[饥饿：移动-1 / 伤害-1]</em>
              </strong>
            </div>
            <div class="stamina-track">
              <div
                class="stamina-fill"
                :class="{ 'is-low': stamina <= 45 }"
                :style="{ width: `${(stamina / STAMINA_MAX) * 100}%` }"
              />
            </div>
          </div>

          <!-- Interactive Action Triggers -->
          <div class="action-grid">
            <button
              type="button"
              class="act-btn"
              data-cursor="MOVE"
              @click="consumeTime(2, 7, '小队战术移动')"
            >
              <span class="act-code font-mono">ACT-01</span>
              <strong>战术移动</strong>
              <small class="font-mono">-2 时间 / -7 体力</small>
            </button>
            <button
              type="button"
              class="act-btn"
              data-cursor="FIRE"
              @click="consumeTime(3, 7, '武器开火交战')"
            >
              <span class="act-code font-mono">ACT-02</span>
              <strong>火铳开火</strong>
              <small class="font-mono">-3 时间 / -7 体力</small>
            </button>
            <button
              type="button"
              class="act-btn"
              data-cursor="LOOT"
              @click="consumeTime(3, 0, '翻找物资容器 (3件)')"
            >
              <span class="act-code font-mono">ACT-03</span>
              <strong>搜刮容器</strong>
              <small class="font-mono">1件=1时间 (-3T)</small>
            </button>
            <button
              type="button"
              class="act-btn is-hot"
              data-cursor="RAID"
              @click="consumeTime(6, 18, '突袭强攻切入房间')"
            >
              <span class="act-code font-mono">RAID ×2.0</span>
              <strong>突袭切入</strong>
              <small class="font-mono">-6 时间 / 2倍体力</small>
            </button>
            <button
              type="button"
              class="act-btn"
              data-cursor="AMBUSH"
              @click="consumeTime(6, 14, '伏击静默切入房间')"
            >
              <span class="act-code font-mono">AMBUSH ×1.5</span>
              <strong>伏击切入</strong>
              <small class="font-mono">-6 时间 / 1.5倍体力</small>
            </button>
            <button
              type="button"
              class="act-btn is-supply"
              data-cursor="HEAL"
              @click="eatCannedFish"
            >
              <span class="act-code font-mono">FOOD</span>
              <strong>深海小鱼罐头</strong>
              <small class="font-mono">回复 +40 共享体力</small>
            </button>
          </div>

          <!-- Live World Event Log -->
          <div class="log-panel">
            <div class="log-head font-mono">
              <span>LIVE TELEMETRY LOG // 战局事件流</span>
              <button type="button" class="reset-link font-mono" @click="resetSim">[ RESET ]</button>
            </div>
            <TransitionGroup name="log-slide" tag="ul" class="log-list">
              <li v-for="(entry, idx) in eventLogs" :key="`${entry.round}-${entry.tag}-${idx}`" class="log-item">
                <span class="log-round font-mono">R{{ String(entry.round).padStart(2, '0') }}</span>
                <span class="log-tag font-mono">{{ entry.tag }}</span>
                <span class="log-text">{{ entry.text }}</span>
              </li>
            </TransitionGroup>
          </div>
        </div>

        <!-- Right 9-Stage World Turn Deterministic Pipeline -->
        <div class="pipeline-card" data-reveal="slide-x">
          <div class="pipeline-head">
            <span class="font-mono pipe-kicker">WORLD TURN COORDINATOR // 确定性九阶管线</span>
            <h3>时间轴归零时，整个双井电街在幕后同步演化</h3>
            <p>
              玩家并非在静止的棋盘上独自探索。每当 16 单位时间耗尽，世界回合协调器将按严格因果顺序驱动全部 10 支 AI 小队演化。
            </p>
          </div>

          <ol class="pipeline-list">
            <li
              v-for="(st, idx) in WORLD_PIPELINE_STAGES"
              :key="st.step"
              class="pipe-row"
              :class="{ 'is-firing': activeStage === idx }"
            >
              <span class="pipe-num font-mono">{{ st.step }}</span>
              <span class="pipe-name">{{ st.name }}</span>
              <span class="pipe-tag font-mono">{{ st.tag }}</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.timeline-section {
  background-color: var(--bg-concrete);
  color: var(--ink-dark);
  padding: clamp(64px, 8vw, 112px) 0;
  border-bottom: 3px solid var(--bg-navy-bezel);
}

.section-side-note {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--ink-dark-muted);
}

.sim-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.85fr);
  gap: 28px;
  align-items: stretch;
}

.sim-layout.is-flashing .console-card {
  box-shadow: 0 0 0 3px var(--accent-orange);
}

.console-card {
  background: var(--bg-carbon);
  border: 1px solid var(--ink-dark);
  color: var(--ink-light);
  padding: clamp(20px, 3vw, 30px);
  display: flex;
  flex-direction: column;
  gap: 22px;
  transition: box-shadow 0.2s ease;
}

.console-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  font-size: 11px;
  letter-spacing: 0.12em;
  color: var(--ink-muted);
  padding-bottom: 14px;
  border-bottom: 1px solid var(--line-dark);
}

.round-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.badge-round {
  background: var(--accent-volt);
  color: var(--ink-dark);
  font-weight: 700;
  padding: 4px 10px;
}

.badge-evac {
  border: 1px solid var(--line-dark-strong);
  color: var(--ink-light);
  padding: 4px 10px;
}

.badge-evac.is-open {
  background: var(--accent-crimson);
  border-color: var(--accent-crimson);
  color: #ffffff;
  font-weight: 700;
}

.meter-meta {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  font-size: 12px;
  margin-bottom: 10px;
}

.meter-meta strong {
  color: var(--accent-volt);
  font-size: 15px;
}

.meter-meta .text-danger {
  color: var(--accent-danger);
}

.meter-meta em {
  font-style: normal;
  font-size: 11px;
  margin-left: 6px;
}

.ruler-segments {
  display: grid;
  grid-template-columns: repeat(16, minmax(0, 1fr));
  gap: 4px;
}

.ruler-seg {
  position: relative;
  height: 44px;
  background: rgba(243, 241, 232, 0.08);
  border: 1px solid rgba(243, 241, 232, 0.14);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 4px;
  transition: background 0.24s var(--ease-snap), transform 0.24s var(--ease-snap);
}

.ruler-seg.is-filled {
  background: var(--accent-orange);
  border-color: var(--accent-orange);
  color: var(--ink-dark);
}

.ruler-seg.is-threshold::after {
  content: '';
  position: absolute;
  top: -6px;
  right: -3px;
  width: 2px;
  height: 56px;
  background: var(--accent-volt);
  z-index: 2;
}

.seg-num {
  font-size: 9px;
  font-weight: 700;
}

.ruler-foot {
  display: flex;
  justify-content: space-between;
  margin-top: 8px;
  font-size: 10px;
  color: var(--ink-muted);
}

.stamina-track {
  height: 14px;
  background: rgba(243, 241, 232, 0.1);
  border: 1px solid var(--line-dark);
  overflow: hidden;
}

.stamina-fill {
  height: 100%;
  background: var(--accent-teal);
  transition: width 0.35s var(--ease-snap), background 0.25s ease;
}

.stamina-fill.is-low {
  background: var(--accent-danger);
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}

.act-btn {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  padding: 12px;
  background: var(--bg-panel);
  border: 1px solid var(--line-dark);
  color: var(--ink-light);
  cursor: pointer;
  text-align: left;
  transition: all 0.2s var(--ease-snap);
}

.act-btn:hover {
  background: var(--ink-light);
  color: var(--ink-dark);
  border-color: var(--ink-light);
  transform: translateY(-2px);
}

.act-btn.is-hot {
  border-color: rgba(255, 77, 0, 0.6);
}

.act-btn.is-hot:hover {
  background: var(--accent-orange);
  border-color: var(--accent-orange);
}

.act-btn.is-supply:hover {
  background: var(--accent-teal);
  border-color: var(--accent-teal);
}

.act-code {
  font-size: 10px;
  opacity: 0.7;
}

.act-btn strong {
  font-size: 14px;
}

.act-btn small {
  font-size: 10px;
  opacity: 0.75;
}

.log-panel {
  border-top: 1px solid var(--line-dark);
  padding-top: 14px;
}

.log-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  color: var(--ink-muted);
  margin-bottom: 10px;
}

.reset-link {
  background: none;
  border: none;
  color: var(--accent-orange);
  cursor: pointer;
  font-size: 11px;
}

.log-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-height: 120px;
}

.log-item {
  display: grid;
  grid-template-columns: auto auto 1fr;
  gap: 8px;
  align-items: baseline;
  font-size: 12px;
  padding: 6px 8px;
  background: rgba(243, 241, 232, 0.04);
  border-left: 2px solid var(--accent-orange);
}

.log-round {
  font-size: 10px;
  color: var(--accent-volt);
}

.log-tag {
  font-size: 10px;
  color: var(--accent-teal);
}

.log-text {
  color: #d6dae0;
}

.log-slide-enter-active {
  transition: all 0.28s var(--ease-snap);
}
.log-slide-enter-from {
  opacity: 0;
  transform: translateX(-14px);
}

/* Right Pipeline */
.pipeline-card {
  border: 1.5px solid var(--ink-dark);
  background: var(--bg-concrete-alt);
  padding: clamp(20px, 3vw, 28px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
}

.pipe-kicker {
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--accent-orange);
  font-weight: 700;
}

.pipeline-head h3 {
  font-family: var(--font-display);
  font-size: 1.45rem;
  line-height: 1.25;
  margin: 8px 0 10px;
}

.pipeline-head p {
  font-size: 13px;
  color: var(--ink-dark-muted);
  line-height: 1.65;
}

.pipeline-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line-light-strong);
}

.pipe-row {
  display: grid;
  grid-template-columns: 34px 1fr auto;
  align-items: center;
  gap: 10px;
  padding: 10px 8px;
  border-bottom: 1px solid var(--line-light);
  font-size: 13px;
  transition: background 0.14s ease, color 0.14s ease, transform 0.14s ease;
}

.pipe-row.is-firing {
  background: var(--ink-dark);
  color: var(--accent-volt);
  transform: translateX(6px);
}

.pipe-num {
  font-size: 11px;
  font-weight: 700;
  color: var(--accent-orange);
}

.pipe-row.is-firing .pipe-num {
  color: var(--accent-volt);
}

.pipe-name {
  font-weight: 600;
}

.pipe-tag {
  font-size: 10px;
  padding: 2px 6px;
  border: 1px solid currentColor;
  opacity: 0.72;
}

@media (max-width: 1024px) {
  .sim-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .action-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .ruler-segments {
    grid-template-columns: repeat(8, 1fr);
  }
}
</style>
