// Pindah bagian tanpa mengubah alamat di bilah browser.

const offset = () => (window.innerWidth < 768 ? 80 : 92)

export function scrollToId(id: string) {
  if (id === 'atas') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  const target = document.getElementById(id)
  if (!target) return

  const top = target.getBoundingClientRect().top + window.scrollY - offset()
  window.scrollTo({ top, behavior: 'smooth' })
}

export function onAnchorClick(event: { preventDefault: () => void; currentTarget: HTMLAnchorElement }) {
  const href = event.currentTarget.getAttribute('href')
  if (!href || !href.startsWith('#')) return
  event.preventDefault()
  scrollToId(href.slice(1))
}
