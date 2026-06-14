import { Hourglass, Users, AlertOctagon, Zap, ListChecks, Star, ArrowLeft } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import GlassCard from './ui/GlassCard.jsx'

const before = [
  { icon: Hourglass, label: 'انتظار طويل' },
  { icon: Users, label: 'ازدحام' },
  { icon: AlertOctagon, label: 'فوضى' },
]

const after = [
  { icon: Zap, label: 'سرعة' },
  { icon: ListChecks, label: 'تنظيم' },
  { icon: Star, label: 'تجربة أفضل' },
]

export default function WhyCafeSmart() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-secondary mb-4">
            <Star className="h-4 w-4" />
            لماذا Smart Caffè
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold">
            قبل وبعد <span className="text-gradient">Smart Caffè</span>
          </h2>
        </Reveal>

        <div className="relative grid md:grid-cols-2 gap-6 items-stretch">
          <Reveal direction="right">
            <GlassCard hover={false} className="p-8 sm:p-10 h-full border-white/5">
              <h3 className="font-display text-xl font-bold text-white/50 mb-6">
                قبل Smart Caffè
              </h3>
              <div className="space-y-4">
                {before.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-4 rounded-2xl bg-white/5 px-5 py-4"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-white/50">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-semibold text-white/60">{label}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </Reveal>

          {/* Arrow connector */}
          <div className="hidden md:flex absolute inset-y-0 left-1/2 -translate-x-1/2 items-center z-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary shadow-xl shadow-primary/30">
              <ArrowLeft className="h-6 w-6 text-bg" />
            </div>
          </div>

          <Reveal direction="left" delay={0.1}>
            <GlassCard hover={false} className="p-8 sm:p-10 h-full glow-primary border-primary/20">
              <h3 className="font-display text-xl font-bold text-gradient mb-6">
                مع Smart Caffè
              </h3>
              <div className="space-y-4">
                {after.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-4 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 px-5 py-4 border border-primary/10"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-bg">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-semibold">{label}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
