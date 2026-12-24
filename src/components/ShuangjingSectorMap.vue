<script setup lang="ts">
import { computed, ref } from 'vue'
import { SHUANGJING_NODES, type MapNodeSpec } from '../data/gameData'

const selectedIndex = ref(5) // 双井十字核心
const simRound = ref(1)
const squadLocations = ref<number[]>([0, 2, 3, 4, 6, 9, 10, 11, 12, 15])

const selectedNode = computed<MapNodeSpec>(
  () => SHUANGJING_NODES.find((n) => n.index === selectedIndex.value) || SHUANGJING_NODES[5]
)

function getNodeAt(r: number, c: number) {
  return SHUANGJING_NODES.find((n) => n.row === r && n.col === c) || null
}

function squadsAtNode(nodeIdx: number) {
  return squadLocations.value.filter((loc) => loc === nodeIdx).length
}

function advanceSquadSimulation() {
  simRound.value += 1
  const evacTargets = [7, 8, 0, 15]
  const coreTargets = [5, 10, 4, 6, 9, 11]

  squadLocations.value = squadLocations.value.map((loc, idx) => {
    const cur = SHUANGJING_NODES.find((n) => n.index === loc)
    if (!cur) return loc
    const neighbors = SHUANGJING_NODES.filter(
      (n) => Math.abs(n.row - cur.row) + Math.abs(n.col - cur.col) === 1
    )
    if (!neighbors.length) return loc

    // Round >= 6 squads converge toward evac; earlier they push into Core Zone
    const targetIdx =
      simRound.value >= 6
        ? evacTargets[idx % evacTargets.length]
        : coreTargets[(idx + simRound.value) % coreTargets.length]
    const target = SHUANGJING_NODES.find((n) => n.index === targetIdx)!

    neighbors.sort((a, b) => {
      const da = Math.abs(a.row - target.row) + Math.abs(a.col - target.col)
      const db = Math.abs(b.row - target.row) + Math.abs(b.col - target.col)
      return da - db
    })
    return neighbors[0].index
  })
}

function zoneTag(node: MapNodeSpec) {
  if (node.coreZone === 2) return 'CORE LV.2'
  if (node.coreZone === 1) return 'CORE LV.1'
  if (node.evacType === 2) return 'R7 PUBLIC EVAC'
  if (node.evacType === 1) return 'REGULAR EVAC'
  return 'PERIMETER'
}
</script>

<template>
  <section id="sector-map" class="map-section swiss-grid-dark">
    <img :src="'./assets/streets/satellite-map.png'" alt="" class="map-sat-bg pixel-art" aria-hidden="true" />
    <div class="spec-container">
      <div class="section-header-bar" data-reveal>
        <div class="section-index-giant">02</div>
        <div class="section-title-block">
          <span class="section-kicker">SECTOR BLUEPRINT // SHUANGJING ELECTRIC STREET</span>
          <h2>双井电街 · 4×5 节点拓扑</h2>
        </div>
        <div class="map-controls">
          <button
            type="button"
            class="btn-kinetic btn-kinetic--primary chamfer-sm"
            data-cursor="STEP"
            @click="advanceSquadSimulation"
          >
            <span>推演 AI 小队迁移 (R{{ String(simRound).padStart(2, '0') }})</span>
            <span>↻</span>
          </button>
        </div>
      </div>

      <div class="map-layout">
        <!-- Left 4x5 Interactive Node Matrix -->
        <div class="blueprint-board reg-frame" data-reveal>
          <div class="board-meta font-mono">
            <span>MAP_ID: shuang_jing_dian_street // 16 ACTIVE NODES</span>
            <span class="legend-inline">
              <i class="dot dot-core2" />核心LV.2
              <i class="dot dot-core1" />外环LV.1
              <i class="dot dot-pub" />第7回合红出口
              <i class="dot dot-evac" />常规撤离
            </span>
          </div>

          <div class="node-matrix">
            <template v-for="r in 4" :key="r">
              <template v-for="c in 5" :key="`${r}-${c}`">
                <button
                  v-if="getNodeAt(r, c)"
                  type="button"
                  class="map-node"
                  :class="[
                    `core-${getNodeAt(r, c)!.coreZone}`,
                    `evac-${getNodeAt(r, c)!.evacType}`,
                    { 'is-selected': selectedIndex === getNodeAt(r, c)!.index }
                  ]"
                  data-cursor="NODE"
                  @click="selectedIndex = getNodeAt(r, c)!.index"
                >
                  <div class="node-top font-mono">
                    <span>{{ getNodeAt(r, c)!.sectorCode }}</span>
                    <span v-if="squadsAtNode(getNodeAt(r, c)!.index) > 0" class="squad-ping">
                      ×{{ squadsAtNode(getNodeAt(r, c)!.index) }}
                    </span>
                  </div>
                  <div class="node-title">{{ getNodeAt(r, c)!.label }}</div>
                  <div class="node-foot font-mono">
                    <span>{{ zoneTag(getNodeAt(r, c)!) }}</span>
                    <span>H:{{ getNodeAt(r, c)!.heatLevel }}</span>
                  </div>
                </button>
                <div v-else class="map-void font-mono">
                  <span>// VOID</span>
                  <small>R{{ r }}·C{{ c }}</small>
                </div>
              </template>
            </template>
          </div>

          <div class="board-note font-mono">
            <span>※ 点击任意街区节点查看实景侦察图与交火热度；点击右上角按钮推演 10 支 AI 小队向核心区与公共撤离点收束。</span>
          </div>
        </div>

        <!-- Right Sector Recon Dossier -->
        <div class="recon-panel chamfer-md" data-reveal="slide-x">
          <div class="recon-head font-mono">
            <span>RECON FEED // {{ selectedNode.sectorCode }}</span>
            <span>ROW 0{{ selectedNode.row }} · COL 0{{ selectedNode.col }}</span>
          </div>

          <div class="recon-preview">
            <Transition name="shutter-blade" mode="out-in">
              <img
                :key="selectedNode.index"
                :src="selectedNode.streetImage"
                :alt="selectedNode.streetName"
                class="recon-img pixel-art"
              />
            </Transition>
            <div class="recon-badge font-mono">{{ zoneTag(selectedNode) }}</div>
          </div>

          <div class="recon-body">
            <div class="recon-title-row">
              <h3 class="font-display">{{ selectedNode.label }}</h3>
              <span class="font-mono street-sub">{{ selectedNode.streetName }}</span>
            </div>
            <p class="recon-desc">{{ selectedNode.desc }}</p>

            <div class="recon-metrics">
              <div class="metric-box">
                <span class="font-mono">房间热度 HEAT</span>
                <strong class="font-display">{{ selectedNode.heatLevel }}%</strong>
                <div class="mini-bar">
                  <div class="mini-bar-fill" :style="{ width: `${selectedNode.heatLevel}%` }" />
                </div>
              </div>
              <div class="metric-box">
                <span class="font-mono">当前监测 AI 小队</span>
                <strong class="font-display">{{ squadsAtNode(selectedNode.index) }} <small>支</small></strong>
                <span class="metric-hint font-mono">
                  {{ squadsAtNode(selectedNode.index) >= 2 ? '⚠ 多队交火高危' : squadsAtNode(selectedNode.index) === 1 ? '声纹活动' : '暂未侦测' }}
                </span>
              </div>
            </div>

            <div class="restriction-strip font-mono">
              <span>区域管制：入境限制 · 装备管制</span>
              <span>{{ selectedNode.coreZone === 2 ? '暴露概率 40%/R' : '常规侦察区' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.map-section {
  position: relative;
  background: var(--bg-carbon);
  color: var(--ink-light);
  padding: clamp(64px, 8vw, 112px) 0;
  border-bottom: 1px solid var(--line-dark-strong);
  overflow: hidden;
}

.map-sat-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.16;
  pointer-events: none;
  z-index: 0;
}

.map-section > .spec-container {
  position: relative;
  z-index: 2;
}

.map-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.32fr) minmax(0, 0.78fr);
  gap: 28px;
  align-items: start;
}

.blueprint-board {
  background: rgba(19, 23, 27, 0.9);
  border: 1px solid var(--line-dark-strong);
  padding: 20px;
}

.board-meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  font-size: 11px;
  color: var(--ink-muted);
  padding-bottom: 14px;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--line-dark);
}

.legend-inline {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-right: 4px;
}

.dot-core2 {
  background: var(--accent-orange);
}
.dot-core1 {
  background: var(--accent-volt);
}
.dot-pub {
  background: var(--accent-danger);
}
.dot-evac {
  background: var(--accent-teal);
}

.node-matrix {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
}

.map-node {
  position: relative;
  min-height: 92px;
  padding: 10px;
  background: #101317;
  border: 1px solid var(--line-dark);
  color: var(--ink-light);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: left;
  cursor: pointer;
  transition: transform 0.2s var(--ease-snap), border-color 0.2s ease, background 0.2s ease;
}

.map-node:hover {
  transform: translateY(-3px);
  border-color: var(--ink-light);
}

.map-node.core-2 {
  border-color: rgba(255, 77, 0, 0.8);
  background: linear-gradient(135deg, rgba(255, 77, 0, 0.24), #12151a 65%);
}

.map-node.core-1 {
  border-color: rgba(216, 255, 0, 0.45);
}

.map-node.evac-2 {
  border-color: rgba(255, 42, 66, 0.8);
  background: linear-gradient(135deg, rgba(255, 42, 66, 0.22), #12151a 70%);
}

.map-node.evac-1 {
  border-color: rgba(0, 224, 198, 0.55);
}

.map-node.is-selected {
  background: var(--accent-volt);
  color: var(--ink-dark);
  border-color: var(--accent-volt);
  transform: scale(1.03);
  z-index: 2;
}

.node-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 10px;
  opacity: 0.78;
}

.squad-ping {
  background: var(--accent-orange);
  color: var(--ink-dark);
  font-weight: 700;
  padding: 1px 5px;
  font-size: 10px;
}

.map-node.is-selected .squad-ping {
  background: var(--ink-dark);
  color: var(--accent-volt);
}

.node-title {
  font-size: 12px;
  font-weight: 700;
  line-height: 1.25;
}

.node-foot {
  display: flex;
  justify-content: space-between;
  font-size: 9px;
  opacity: 0.75;
}

.map-void {
  min-height: 92px;
  border: 1px dashed rgba(243, 241, 232, 0.08);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: rgba(243, 241, 232, 0.16);
}

.board-note {
  margin-top: 14px;
  font-size: 11px;
  color: var(--ink-muted);
}

/* Right Recon Panel */
.recon-panel {
  background: var(--bg-panel-elev);
  border: 1px solid var(--line-dark-strong);
  overflow: hidden;
}

.recon-head {
  display: flex;
  justify-content: space-between;
  padding: 12px 16px;
  font-size: 11px;
  color: var(--ink-muted);
  border-bottom: 1px solid var(--line-dark);
}

.recon-preview {
  position: relative;
  aspect-ratio: 16 / 10.5;
  overflow: hidden;
  background: #07090b;
}

.recon-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 53%;
}

.recon-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  background: var(--accent-crimson);
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  padding: 4px 8px;
}

.recon-body {
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.recon-title-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
}

.recon-title-row h3 {
  font-size: 1.45rem;
}

.street-sub {
  font-size: 11px;
  color: var(--accent-teal);
}

.recon-desc {
  font-size: 13px;
  color: #c8cdd3;
  line-height: 1.65;
}

.recon-metrics {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.metric-box {
  background: var(--bg-carbon);
  border: 1px solid var(--line-dark);
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.metric-box > span:first-child {
  font-size: 10px;
  color: var(--ink-muted);
}

.metric-box strong {
  font-size: 1.55rem;
  line-height: 1;
}

.metric-box strong small {
  font-size: 12px;
  color: var(--ink-muted);
}

.mini-bar {
  height: 5px;
  background: rgba(243, 241, 232, 0.12);
}

.mini-bar-fill {
  height: 100%;
  background: var(--accent-orange);
  transition: width 0.35s var(--ease-snap);
}

.metric-hint {
  font-size: 10px;
  color: var(--accent-volt);
}

.restriction-strip {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--line-dark);
  color: var(--ink-muted);
}

@media (max-width: 1100px) {
  .map-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .node-matrix {
    grid-template-columns: repeat(2, 1fr);
  }
  .map-void {
    display: none;
  }
}
</style>
