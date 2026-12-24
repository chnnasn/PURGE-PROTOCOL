<script setup lang="ts">
import BootShutter from './components/BootShutter.vue'
import TacticalCursor from './components/TacticalCursor.vue'
import TopTelemetryNav from './components/TopTelemetryNav.vue'
import HeroPosterStage from './components/HeroPosterStage.vue'
import KineticMarquee from './components/KineticMarquee.vue'
import TimeAxisSimulator from './components/TimeAxisSimulator.vue'
import ShuangjingSectorMap from './components/ShuangjingSectorMap.vue'
import OperatorDossier from './components/OperatorDossier.vue'
import ArsenalModBench from './components/ArsenalModBench.vue'
import ArchiveAndOutpost from './components/ArchiveAndOutpost.vue'
import { useScrollReveal } from './composables/useReveal'

useScrollReveal()
</script>

<template>
  <div class="app-shell">
    <BootShutter />
    <TacticalCursor />
    <TopTelemetryNav />

    <main>
      <HeroPosterStage />
      <KineticMarquee tone="orange" />
      <TimeAxisSimulator />
      <ShuangjingSectorMap />
      <OperatorDossier />
      <KineticMarquee
        tone="volt"
        top-text="XUANWU INDUSTRIES // 玄武工业 // CORONA TECH // 科罗纳科技 // MODULAR ARSENAL // 格子背包改装 //"
        bottom-text="MAGNUM LOAD PROTOCOL · HEATSINK HANDGUARD · WUDU HIGH-ZOOM SCOPE · CHRONOS SUPPRESSANT ·"
      />
      <ArsenalModBench />
      <ArchiveAndOutpost />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  background: var(--bg-carbon);
}
</style>
