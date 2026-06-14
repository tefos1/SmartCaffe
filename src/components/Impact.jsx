import { TrendingUp, Clock3, Smile, ListChecks, Gauge } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import GlassCard from './ui/GlassCard.jsx'
import CountUp from './ui/CountUp.jsx'

const stats = [
  { icon: Clock3, value: 60, suffix: '%', label: 'تقليل وقت الانتظار' },
  { icon: Smile, value: 85, suffix: '%', label: 'زيادة رضا الطلاب' },
  { icon: ListChecks, value: 100, suffix: '%', label: 'تنظيم الطلبات' },
  { icon: Gauge, value: 70, suffix: '%', label: 'رفع كفاءة الكافتيريا' },
]

export default function Impact() {
  return (
    <section id="impact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-primary mb-4">
            <TrendingUp className="h-4 w-4" />
            النتائج المتوقعة
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold">الأثر المتوقع</h2>
          <p className="mt-4 text-white/60 text-lg leading-relaxed">
            مؤشرات تقديرية توضح الأثر الإيجابي لتطبيق Smart Caffè على تجربة
            الطلاب وكفاءة العمل داخل الكافتيريا.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ icon: Icon, value, suffix, label }, idx) => (
            <Reveal key={label} delay={idx * 0.1}>
              <GlassCard className="p-8 text-center h-full glow-primary/0 hover:glow-primary">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary mb-5">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="font-display text-4xl sm:text-5xl font-extrabold text-gradient mb-2">
                  <CountUp to={value} suffix={suffix} />
                </div>
                <p className="text-white/60 text-sm">{label}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
