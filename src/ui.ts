// Kelas bersama supaya tombol, label, dan lebar halaman tidak berbeda antar bagian.

export const wrap = 'mx-auto w-full max-w-[1160px] px-5 sm:px-8 lg:px-14'

export const eyebrow = 'font-mono text-xs leading-none uppercase tracking-[0.12em]'

const pill =
  'inline-flex items-center justify-center gap-2 rounded-full border text-sm transition-colors duration-200'

export const pillGhost = `${pill} border-hairline-strong text-ink hover:border-white/45 hover:bg-surface-2`
export const pillPrimary = `${pill} border-ink bg-ink text-canvas hover:border-[#fafaf7] hover:bg-[#fafaf7]`
export const pillSm = 'min-h-10 px-4 py-2'
export const pillLg = 'min-h-[46px] px-5 py-2.5'

export const link =
  'text-sm text-ink underline decoration-white/35 underline-offset-[0.3em] transition-colors hover:decoration-white'

export const h2 =
  'mt-3 text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.05] font-normal tracking-[-0.028em] text-ink'
