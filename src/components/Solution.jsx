import { motion } from 'motion/react'
import { Lightbulb, ListOrdered, LayoutGrid, ClipboardCheck, PackageCheck } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import GlassCard from './ui/GlassCard.jsx'

const features = [
  {
    icon: ListOrdered,
    title: 'الطلب المسبق',
    desc: 'اطلب وجبتك من هاتفك قبل وصولك للكافتيريا، ووفّر وقتك.',
  },
  {
    icon: LayoutGrid,
    title: 'القائمة التفاعلية',
    desc: 'استعرض الأصناف المتاحة بصور وأسعار وتفاصيل محدّثة لحظيًا.',
  },
  {
    icon: ClipboardCheck,
    title: 'إدارة الطلبات',
    desc: 'نظام ذكي يدير تدفق الطلبات ويوزّعها بكفاءة على فريق العمل.',
  },
  {
    icon: PackageCheck,
    title: 'الاستلام السريع',
    desc: 'استلم طلبك الجاهز مباشرة دون انتظار في الطابور.',
  },
]

export default function Solution() {
  return (
    <section id="solution" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 -z-10 h-96 bg-primary/10 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-primary mb-4">
            <Lightbulb className="h-4 w-4" />
            الحل
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold">الحل</h2>
          <p className="mt-4 text-white/60 text-lg leading-relaxed">
            نظام طلب ذكي يربط الطلاب بالكافتيريا رقميًا، لتجربة أسرع وأكثر تنظيمًا
            من أول طلب وحتى الاستلام.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }, idx) => (
            <Reveal key={title} delay={idx * 0.1}>
              <GlassCard className="p-6 h-full text-center group">
                <motion.div
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-bg mb-5 shadow-lg shadow-primary/30"
                >
                  <Icon className="h-6 w-6" />
                </motion.div>
                <h3 className="font-display text-lg font-bold mb-2">{title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{desc}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
