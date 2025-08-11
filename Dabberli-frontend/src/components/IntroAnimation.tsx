// Added based on conversation requirement
import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function IntroAnimation() {
  const shouldReduce = useReducedMotion()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const id = setTimeout(() => setHidden(true), shouldReduce ? 400 : 2200)
    return () => clearTimeout(id)
  }, [shouldReduce])

  if (hidden) return null

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-white">
      <div className="relative flex flex-col items-center gap-4">
        <div className="relative h-24 w-24">
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-cyan-400"
            animate={shouldReduce ? {} : { rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          />
          <motion.div
            className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded bg-gradient-to-br from-accent-from to-accent-to"
            initial={{ scale: 0 }}
            animate={shouldReduce ? { scale: 1 } : { scale: [0, 1.2, 1] }}
          />
          <motion.div
            className="absolute -left-4 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-pink-400"
            initial={{ opacity: 0, y: -6 }}
            animate={shouldReduce ? { opacity: 1, y: 0 } : { opacity: [0, 1], y: [ -6, 0 ] }}
          />
          <motion.div
            className="absolute -right-4 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-yellow-400"
            initial={{ opacity: 0, y: 6 }}
            animate={shouldReduce ? { opacity: 1, y: 0 } : { opacity: [0, 1], y: [ 6, 0 ] }}
          />
        </div>
        <button onClick={() => setHidden(true)} className="text-sm underline">تخطّي</button>
      </div>
    </div>
  )
}