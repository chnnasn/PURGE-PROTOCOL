<script setup lang="ts">
import { ref } from 'vue'
import { FIELD_ITEMS, OUTPOST_MODULES } from '../data/gameData'

const activeItemId = ref(FIELD_ITEMS[0].id)
</script>

<template>
  <section id="archive" class="archive-section swiss-grid-light">
    <div class="spec-container">
      <div class="section-header-bar" data-reveal>
        <div class="section-index-giant">05</div>
        <div class="section-title-block">
          <span class="section-kicker">FIELD RELICS & OUTPOST HIDEOUT // 废墟遗物与据点</span>
          <h2>污染区物证标本与前哨据点</h2>
        </div>
        <div class="archive-note font-mono">
          <span>EACH ITEM CARRIES A REMNANT</span>
          <span>EVERY EXTRACTION FEEDS THE HIDEOUT</span>
        </div>
      </div>

      <!-- Field Items Specimen Gallery -->
      <div class="relic-grid" data-reveal>
        <article
          v-for="item in FIELD_ITEMS"
          :key="item.id"
          class="relic-card"
          :class="{ 'is-expanded': activeItemId === item.id }"
          data-cursor="SPECIMEN"
          @click="activeItemId = item.id"
        >
          <div class="relic-top font-mono">
            <span>{{ item.category }} // {{ item.size }}</span>
            <span>¥{{ item.value }}</span>
          </div>

          <div class="relic-visual">
            <img :src="item.image" :alt="item.name" class="relic-img pixel-art" />
            <span class="combat-flag font-mono" :class="{ 'is-combat': item.inCombat }">
              {{ item.inCombat ? '战中可用' : '局外 / 交易' }}
            </span>
          </div>

          <h3 class="relic-name">{{ item.name }}</h3>
          <div class="relic-fx font-mono">{{ item.effect }}</div>
          <p class="relic-lore">{{ item.lore }}</p>
        </article>
      </div>

      <!-- Outpost Hideout Architecture -->
      <div class="outpost-block" data-reveal>
        <div class="outpost-header">
          <div>
            <span class="font-mono op-kicker">OUTPOST INFRASTRUCTURE // 藏身处据点建设</span>
            <h3 class="font-display">带出建材与元件，扩建你的封锁区据点</h3>
          </div>
          <div class="outpost-materials font-mono">
            <span>核心建材：建材 · 机械部件 · 电子元件</span>
          </div>
        </div>

        <div class="outpost-grid">
          <article v-for="mod in OUTPOST_MODULES" :key="mod.kind" class="mod-card chamfer-tr">
            <div class="mod-code font-mono">{{ mod.code }}</div>
            <h4 class="font-display">{{ mod.name }}</h4>
            <p class="mod-summary">{{ mod.summary }}</p>

            <div class="mod-specs font-mono">
              <div>
                <span>建造/升级消耗</span>
                <strong>{{ mod.buildCost }}</strong>
              </div>
              <div>
                <span>容量梯度</span>
                <strong>{{ mod.capacities }}</strong>
              </div>
            </div>

            <ul class="mod-levels">
              <li v-for="lv in mod.levels" :key="lv">{{ lv }}</li>
            </ul>
          </article>
        </div>
      </div>
    </div>

    <!-- Avant-Garde Monumental Footer -->
    <footer class="protocol-footer">
      <div class="hazard-stripe footer-tape" />
      <div class="spec-container footer-inner">
        <div class="footer-col">
          <span class="font-mono footer-kicker">END OF DOSSIER // CORRECTION PROTOCOL ARCHIVE</span>
          <div class="footer-giant font-display">肃正协议</div>
          <p class="footer-sub font-mono">
            GODOT 4.5 FORWARD+ · 像素战术撤离战棋 · SHUANGJING SECTOR
          </p>
        </div>

        <div class="footer-right">
          <div class="footer-stamp font-mono">
            <span>DESIGN STYLE: INDUSTRIAL FUNCTIONALISM</span>
            <span>MOTION GRAMMAR: AVANT-GARDE GRAPHIC</span>
            <span>DATA SOURCE: LIVE GODOT PROJECT ASSETS</span>
          </div>
          <a href="#hero" class="btn-kinetic btn-kinetic--primary chamfer-sm" data-cursor="TOP">
            <span>返回顶部 // RETURN TO SEC-00</span>
            <span>↑</span>
          </a>
        </div>
      </div>
    </footer>
  </section>
</template>

<style scoped>
.archive-section {
  background: var(--bg-concrete);
  color: var(--ink-dark);
  padding-top: clamp(64px, 8vw, 112px);
}

.archive-note {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  font-size: 11px;
  color: var(--ink-dark-muted);
}

.relic-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1.5px solid var(--ink-dark);
  border-left: 1.5px solid var(--ink-dark);
  margin-bottom: 56px;
}

.relic-card {
  padding: 18px;
  border-right: 1.5px solid var(--ink-dark);
  border-bottom: 1.5px solid var(--ink-dark);
  background: var(--bg-concrete);
  display: flex;
  flex-direction: column;
  gap: 10px;
  cursor: pointer;
  transition: background 0.24s var(--ease-snap), color 0.24s var(--ease-snap), transform 0.24s var(--ease-snap);
}

.relic-card:hover,
.relic-card.is-expanded {
  background: var(--bg-carbon);
  color: var(--ink-light);
}

.relic-top {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  opacity: 0.72;
}

.relic-visual {
  position: relative;
  height: 86px;
  background: rgba(13, 15, 17, 0.08);
  border: 1px solid currentColor;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
}

.relic-card:hover .relic-visual,
.relic-card.is-expanded .relic-visual {
  background: #14181d;
  border-color: var(--line-dark-strong);
}

.relic-img {
  max-height: 62px;
  max-width: 80%;
  object-fit: contain;
}

.combat-flag {
  position: absolute;
  bottom: 5px;
  right: 5px;
  font-size: 9px;
  padding: 2px 5px;
  background: var(--ink-dark);
  color: var(--ink-light);
}

.combat-flag.is-combat {
  background: var(--accent-crimson);
  color: #ffffff;
  font-weight: 700;
}

.relic-name {
  font-size: 16px;
  font-weight: 800;
}

.relic-fx {
  font-size: 11px;
  color: var(--accent-orange);
  font-weight: 700;
}

.relic-card.is-expanded .relic-fx,
.relic-card:hover .relic-fx {
  color: var(--accent-volt);
}

.relic-lore {
  font-size: 12px;
  line-height: 1.65;
  opacity: 0.82;
}

/* Outpost */
.outpost-block {
  margin-bottom: 72px;
}

.outpost-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  margin-bottom: 22px;
}

.op-kicker {
  font-size: 11px;
  color: var(--accent-orange);
  font-weight: 700;
  letter-spacing: 0.14em;
}

.outpost-header h3 {
  font-size: clamp(1.5rem, 2.8vw, 2.2rem);
  margin-top: 4px;
}

.outpost-materials {
  font-size: 11px;
  padding: 7px 12px;
  background: var(--ink-dark);
  color: var(--accent-volt);
}

.outpost-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.mod-card {
  background: var(--bg-carbon);
  color: var(--ink-light);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.mod-code {
  font-size: 10px;
  color: var(--accent-orange);
  letter-spacing: 0.14em;
}

.mod-card h4 {
  font-size: 1.55rem;
}

.mod-summary {
  font-size: 13px;
  color: #c8cdd3;
  line-height: 1.6;
}

.mod-specs {
  display: grid;
  grid-template-columns: 1fr;
  gap: 8px;
  padding: 12px 0;
  border-top: 1px solid var(--line-dark);
  border-bottom: 1px solid var(--line-dark);
  font-size: 11px;
}

.mod-specs span {
  display: block;
  color: var(--ink-muted);
  font-size: 10px;
}

.mod-specs strong {
  color: var(--accent-volt);
}

.mod-levels {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 12px;
  color: #d7dbe0;
}

.mod-levels li::before {
  content: '▸ ';
  color: var(--accent-orange);
}

/* Footer */
.protocol-footer {
  background: var(--bg-carbon);
  color: var(--ink-light);
}

.footer-tape {
  height: 12px;
  width: 100%;
}

.footer-inner {
  padding: 52px clamp(20px, 4vw, 56px);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 32px;
}

.footer-kicker {
  font-size: 11px;
  color: var(--accent-orange);
  letter-spacing: 0.16em;
}

.footer-giant {
  font-size: clamp(3.4rem, 8vw, 6.6rem);
  font-weight: 900;
  line-height: 0.92;
  letter-spacing: -0.04em;
  margin: 10px 0 12px;
}

.footer-sub {
  font-size: 11px;
  color: var(--ink-muted);
  letter-spacing: 0.14em;
}

.footer-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 18px;
}

.footer-stamp {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
  font-size: 10px;
  color: var(--ink-muted);
  letter-spacing: 0.12em;
}

@media (max-width: 1100px) {
  .relic-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .outpost-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .relic-grid {
    grid-template-columns: 1fr;
  }
  .footer-right,
  .footer-stamp {
    align-items: flex-start;
  }
}
</style>
