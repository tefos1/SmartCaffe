import { motion } from 'motion/react'

export default function AuroraBackground({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 -z-20 overflow-hidden ${className}`}>
      <div className="absolute inset-0 bg-bg" />
      <div className="absolute inset-0 grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,#000_40%,transparent_100%)]" />

      <motion.div
        className="absolute -top-1/4 left-1/4 h-[42rem] w-[42rem] rounded-full bg-primary/25 blur-[140px]"
        animate={{
          x: [0, 60, -30, 0],
          y: [0, 40, -20, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 -right-1/4 h-[40rem] w-[40rem] rounded-full bg-secondary/25 blur-[140px]"
        animate={{
          x: [0, -50, 30, 0],
          y: [0, -30, 20, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 h-[34rem] w-[34rem] rounded-full bg-primary/10 blur-[160px]"
        animate={{
          x: [0, 40, -40, 0],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />

      <div className="absolute inset-0 noise-overlay" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
    </div>
  )
}
