import { ref } from 'vue'

const GLYPHS = '█▓▒░/\\|[]#0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export function useScramble(initialText: string) {
  const display = ref(initialText)
  let frameId = 0

  function trigger(target = initialText, duration = 380) {
    cancelAnimationFrame(frameId)
    const start = performance.now()
    const chars = Array.from(target)

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const locked = Math.floor(progress * chars.length)
      let out = ''
      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i]
        if (ch === ' ' || i < locked) {
          out += ch
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        }
      }
      display.value = out
      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      } else {
        display.value = target
      }
    }

    frameId = requestAnimationFrame(tick)
  }

  return { display, trigger }
}
