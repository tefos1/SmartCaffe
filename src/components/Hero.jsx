import React from 'react'
import { motion } from 'motion/react'
import { ArrowLeft, MessageCircleQuestion, ShieldCheck, Cpu, Gauge, Zap, ShoppingBag, Timer, Sparkles } from 'lucide-react'
import AuroraBackground from './ui/AuroraBackground.jsx'
import Scene from './three/Scene.jsx'
import PhoneMockup from './PhoneMockup.jsx'

class CanvasErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError(error) {
    return { hasError: true }
  }
  componentDidCatch(error, errorInfo) {
    console.error("ThreeJS Scene crash captured by Error Boundary:", error, errorInfo)
  }
  render() {
    if (this.state.hasError) {
      return null
    }
    return this.props.children
  }
}

const trustItems = [
  { icon: Cpu, label: 'مبني بالكامل بالذكاء الاصطناعي' },
  { icon: Gauge, label: 'أداء فوري وتجربة سلسة' },
  { icon: ShieldCheck, label: 'تصميم موثوق وآمن' },
]

const floatingBadges = [
  { label: 'تقليل الازدحام', icon: Zap, iconClass: 'bg-primary/15 text-primary', position: 'top-[6%] -left-2 sm:left-2 lg:-left-6', delay: 0 },
  { label: 'طلب مسبق', icon: ShoppingBag, iconClass: 'bg-secondary/15 text-secondary', position: 'top-[26%] -right-2 sm:right-0 lg:-right-10', delay: 0.7 },
  { label: 'استلام سريع', icon: Timer, iconClass: 'bg-secondary/15 text-secondary', position: 'bottom-[22%] -left-4 sm:left-0 lg:-left-12', delay: 1.4 },
  { label: 'ذكاء اصطناعي', icon: Sparkles, iconClass: 'bg-primary/15 text-primary', position: 'bottom-[4%] -right-2 sm:right-2 lg:-right-4', delay: 2.1 },
]

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden pt-28 pb-16 sm:pt-32">
      <AuroraBackground />

      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-y-20 gap-x-8 items-center">
          {/* Left: copy */}
          <div className="text-center lg:text-right">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 rounded-full border-gradient px-4 py-1.5 text-xs sm:text-sm font-medium text-white/80 mb-8 backdrop-blur-xl"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              مشروع تقني مبتكر مدعوم بالذكاء الاصطناعي
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="font-display text-balance text-4xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-extrabold leading-[1.1] tracking-tight"
            >
              <span className="text-gradient">Smart Caffè</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mt-7 text-balance text-lg sm:text-2xl text-white/65 leading-relaxed font-light max-w-xl mx-auto lg:mx-0 lg:mr-0 lg:ml-auto"
            >
              منصة ذكية لإدارة طلبات الكافتيريا باستخدام الذكاء الاصطناعي —
              بنية تقنية، تجربة استخدام، وسرعة بمعايير منتجات الـ SaaS العالمية.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26 }}
              className="mt-11 flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-4"
            >
              <motion.a
                href="#solution"
                whileHover={{ scale: 1.03, boxShadow: '0 20px 60px -15px rgba(34,197,94,0.6)' }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-bg font-bold shadow-xl glow-primary"
              >
                تجربة النظام
                <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              </motion.a>
              <motion.a
                href="#guide"
                whileHover={{ scale: 1.03, borderColor: 'rgba(255,255,255,0.25)' }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl glass font-bold text-white border border-white/10"
              >
                <MessageCircleQuestion className="h-4 w-4" />
                اسأل المشروع
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-14 flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-4 sm:gap-8"
            >
              {trustItems.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-white/45">
                  <Icon className="h-4 w-4 text-primary/70" />
                  {label}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: 3D scene + phone */}
          <div className="relative h-[440px] sm:h-[540px] lg:h-[640px]">
            <CanvasErrorBoundary>
              <Scene />
            </CanvasErrorBoundary>

            {floatingBadges.map(({ label, icon: Icon, iconClass, position, delay }) => (
              <motion.div
                key={label}
                className={`hidden sm:flex absolute ${position} z-20 items-center gap-2 rounded-2xl glass-strong px-4 py-3 shadow-2xl border border-white/10`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -14, 0],
                }}
                transition={{
                  opacity: { duration: 0.6, delay: delay * 0.3 + 0.6 },
                  scale: { duration: 0.6, delay: delay * 0.3 + 0.6 },
                  y: { duration: 5, repeat: Infinity, delay, ease: 'easeInOut' },
                }}
              >
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${iconClass}`}>
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <span className="text-sm font-semibold whitespace-nowrap">{label}</span>
              </motion.div>
            ))}

            <div className="relative z-10 flex items-center justify-center h-full">
              <PhoneMockup />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade for smooth section transition */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent -z-10" />
    </section>
  )
}
