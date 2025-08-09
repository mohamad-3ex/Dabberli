import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

interface IntroAnimationProps {
  onSkip?: () => void
}

function IntroAnimation({ onSkip }: IntroAnimationProps) {
  const prefersReducedMotion = useReducedMotion()
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 3000)
    return () => clearTimeout(timer)
  }, [])

  if (!visible) return null

  const variants = prefersReducedMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, scale: 0.9 },
        show: { opacity: 1, scale: 1, transition: { duration: 0.8 } },
      }

  return (
    <div className="fixed inset-0 z-40 grid place-items-center bg-white/95">
      <button
        onClick={() => {
          setVisible(false)
          onSkip?.()
        }}
        className="absolute top-4 left-4 button-secondary"
        aria-label="تخطى"
      >
        تخطى
      </button>
      <motion.div initial="hidden" animate="show" variants={variants} className="flex flex-col items-center gap-4">
        <motion.div
          className="w-24 h-24 rounded-full grid place-items-center" 
          style={{ backgroundImage: 'linear-gradient(to right, var(--color-primary-from), var(--color-primary-to))' }}
        >
          <motion.div
            aria-label="gear"
            initial={{ rotate: 0 }}
            animate={prefersReducedMotion ? {} : { rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
            className="text-3xl"
          >
            ⚙️
          </motion.div>
        </motion.div>
        <div className="flex items-center gap-6 text-2xl">
          <motion.span initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>🤝</motion.span>
          <motion.span initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>❤️</motion.span>
          <motion.span initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>⭐</motion.span>
        </div>
      </motion.div>
    </div>
  )
}

export default IntroAnimation