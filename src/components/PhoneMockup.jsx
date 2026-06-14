import { motion } from 'motion/react'
import { Coffee, Bell, ShoppingBag, Sparkles, Wifi, Battery } from 'lucide-react'

export default function PhoneMockup({ className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateY: -14, rotateX: 8 }}
      animate={{ opacity: 1, y: 0, rotateY: -10, rotateX: 4 }}
      transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ rotateY: -2, rotateX: -1, scale: 1.02 }}
      style={{ perspective: 1400, transformStyle: 'preserve-3d' }}
      className={`relative mx-auto w-[270px] sm:w-[300px] ${className}`}
    >
      <div className="relative rounded-[2.75rem] border-[6px] border-card bg-card glow-secondary shadow-2xl shadow-black/60 overflow-hidden aspect-[9/19.2]" style={{ transformStyle: 'preserve-3d' }}>
        <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-10">
          <div className="h-5 w-28 bg-card rounded-b-2xl" />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-bg via-card to-bg p-4 pt-8 flex flex-col gap-3">
          <div className="flex items-center justify-between text-[10px] text-white/40 px-1 font-display">
            <span>9:41</span>
            <div className="flex items-center gap-1">
              <Wifi className="h-3 w-3" />
              <Battery className="h-3 w-3" />
            </div>
          </div>

          <div className="flex items-center justify-between mt-1">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/30">
                <Coffee className="h-4.5 w-4.5 text-bg" />
              </span>
              <span className="font-display font-bold text-sm tracking-tight">Smart Caffè</span>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-full glass">
              <Bell className="h-4 w-4" />
            </span>
          </div>

          <div className="mt-2">
            <p className="text-[11px] text-white/40">صباح الخير ☀️</p>
            <p className="text-[15px] font-bold mt-0.5">جاهز لطلبك اليوم؟</p>
          </div>

          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="rounded-2xl glass-strong p-4 mt-1 border border-white/10"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-primary">طلبك جاهز</span>
              <span className="text-[10px] text-white/40">#A-204</span>
            </div>
            <p className="mt-1.5 text-sm font-semibold">قهوة لاتيه + كرواسون</p>
            <div className="mt-3 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '85%' }}
                transition={{ duration: 2, delay: 1, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
              />
            </div>
            <p className="mt-2 text-[10px] text-white/40">جاهز للاستلام خلال دقيقتين</p>
          </motion.div>

          <div className="grid grid-cols-3 gap-2 mt-1">
            {['☕', '🥐', '🥪', '🧋', '🍰', '🥤'].map((emoji, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.9 + idx * 0.08 }}
                className="aspect-square rounded-2xl glass flex items-center justify-center text-xl border border-white/5"
              >
                {emoji}
              </motion.div>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-around rounded-2xl glass-strong py-3 border border-white/10">
            {[Coffee, ShoppingBag, Bell, Sparkles].map((Icon, idx) => (
              <span
                key={idx}
                className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                  idx === 0 ? 'bg-gradient-to-br from-primary to-secondary text-bg' : 'text-white/30'
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Reflection glow under phone */}
      <div className="absolute -bottom-10 inset-x-10 h-20 bg-primary/30 blur-3xl rounded-full -z-10" />
    </motion.div>
  )
}
