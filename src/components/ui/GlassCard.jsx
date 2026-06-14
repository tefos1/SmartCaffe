import { motion } from 'motion/react'

export default function GlassCard({ children, className = '', hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -6, borderColor: 'rgba(34, 197, 94, 0.4)' } : undefined}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`glass rounded-3xl shadow-2xl shadow-black/20 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}
