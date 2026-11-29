import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

type FaqItemProps = {
  q: string
  a: string
}

const ease = [0.16, 1, 0.3, 1] as const

export default function FaqItem({ q, a }: FaqItemProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-hairline">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-base text-ink"
      >
        <span>{q}</span>
        <motion.span
          aria-hidden="true"
          animate={{ rotate: open ? 90 : 0 }}
          transition={{ duration: 0.32, ease }}
          className="relative h-3 w-3 shrink-0 text-mute"
        >
          <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 bg-current" />
          <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 rotate-90 bg-current" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="jawaban"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.34, ease }}
            className="overflow-hidden"
          >
            <p className="max-w-[68ch] pb-6 text-[0.9375rem] leading-relaxed text-mute">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
