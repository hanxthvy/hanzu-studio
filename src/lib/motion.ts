import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const reduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const hiddenTab = () => typeof document !== 'undefined' && document.visibilityState === 'hidden'

/** Animasi masuk untuk elemen bertanda data-reveal dan grup data-reveal-group. */
export function useScrollReveal() {
  useEffect(() => {
    if (reduced() || hiddenTab()) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.85,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
        const items = group.querySelectorAll('[data-reveal-item]')
        if (!items.length) return
        gsap.from(items, {
          y: 26,
          opacity: 0,
          duration: 0.85,
          ease: 'expo.out',
          stagger: 0.07,
          scrollTrigger: { trigger: group, start: 'top 88%', once: true },
        })
      })
    })

    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh).catch(() => {})

    return () => ctx.revert()
  }, [])
}

/** Urutan masuk untuk hero. */
export function useHeroIntro(scope: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (reduced() || hiddenTab() || !scope.current) return

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'expo.out' } })
      timeline
        .from('[data-hero-eyebrow]', { y: 12, opacity: 0, duration: 0.6 })
        .from('[data-hero-fade]', { y: 16, opacity: 0, duration: 0.8, stagger: 0.12 }, 0.45)
    }, scope)

    return () => ctx.revert()
  }, [scope])
}
