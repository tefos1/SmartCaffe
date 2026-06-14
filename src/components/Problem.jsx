import { motion } from 'motion/react'
import { AlertTriangle, Clock, Users, Frown } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import GlassCard from './ui/GlassCard.jsx'

const points = [
  {
    icon: Clock,
    title: 'أوقات انتظار طويلة',
    desc: 'الطلاب يقضون دقائق ثمينة من وقت الاستراحة في طوابير الانتظار.',
  },
  {
    icon: Users,
    title: 'ازدحام شديد',
    desc: 'تكدّس كبير داخل الكافتيريا خصوصًا في أوقات الذروة بين الحصص.',
  },
  {
    icon: Frown,
    title: 'تجربة غير منظمة',
    desc: 'صعوبة في الطلب والمتابعة بدون نظام رقمي يدير العملية بكفاءة.',
  },
]

export default function Problem() {
  return (
    <section id="problem" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-secondary mb-4">
            <AlertTriangle className="h-4 w-4" />
            التحدي
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold">
            المشكلة
          </h2>
          <p className="mt-4 text-white/60 text-lg leading-relaxed">
            يعاني الطلاب وأعضاء هيئة التدريس يوميًا من ازدحام الكافتيريا وطول أوقات الانتظار،
            مما يهدر وقت الاستراحة ويخلق فوضى في تنظيم الطلبات.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {points.map(({ icon: Icon, title, desc }, idx) => (
            <Reveal key={title} delay={idx * 0.12}>
              <GlassCard className="p-8 h-full relative overflow-hidden group">
                <motion.div
                  className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-secondary/10 blur-2xl group-hover:bg-secondary/20 transition-colors"
                />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-secondary/20 to-secondary/5 text-secondary mb-6">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="relative font-display text-xl font-bold mb-3">{title}</h3>
                <p className="relative text-white/60 leading-relaxed">{desc}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
