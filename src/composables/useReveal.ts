import { onMounted, onUnmounted } from 'vue'

export function useScrollReveal() {
  let observer: IntersectionObserver | null = null

  const revealVisibleOrPassed = () => {
    const vh = window.innerHeight
    document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => {
      const rect = el.getBoundingClientRect()
      if (rect.top < vh * 0.96) {
        el.classList.add('is-revealed')
        observer?.unobserve(el)
      }
    })
  }

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer?.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.02, rootMargin: '0px 0px -10px 0px' }
    )

    document.querySelectorAll('[data-reveal]').forEach((el) => {
      observer?.observe(el)
    })

    window.addEventListener('hashchange', revealVisibleOrPassed)
    window.addEventListener('scroll', revealVisibleOrPassed, { passive: true })
    window.setTimeout(revealVisibleOrPassed, 120)
  })

  onUnmounted(() => {
    observer?.disconnect()
    window.removeEventListener('hashchange', revealVisibleOrPassed)
    window.removeEventListener('scroll', revealVisibleOrPassed)
  })
}
