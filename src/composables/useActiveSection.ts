import { onMounted, onUnmounted, ref } from 'vue'

export function useActiveSection(sectionIds: readonly string[], offset = 140) {
  const activeSection = ref<string>(sectionIds[0] ?? '')
  let rafId: number | null = null

  function updateActiveSection() {
    rafId = null

    const scrollPosition = window.scrollY + offset
    const isNearBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 48

    if (isNearBottom) {
      const lastId = sectionIds[sectionIds.length - 1]
      if (lastId) {
        activeSection.value = lastId
        return
      }
    }

    let current = sectionIds[0] ?? ''

    for (const id of sectionIds) {
      const element = document.getElementById(id)
      if (!element) continue

      const top = element.getBoundingClientRect().top + window.scrollY
      if (scrollPosition >= top) {
        current = id
      }
    }

    activeSection.value = current
  }

  function onScroll() {
    if (rafId !== null) return
    rafId = window.requestAnimationFrame(updateActiveSection)
  }

  function setActiveSection(id: string) {
    activeSection.value = id
  }

  onMounted(() => {
    updateActiveSection()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
  })

  onUnmounted(() => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId)
    }
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })

  return {
    activeSection,
    setActiveSection,
  }
}
