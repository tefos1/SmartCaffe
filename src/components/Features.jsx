import { motion } from 'motion/react'
import { ShoppingBag, ListTree, PackageCheck, ClipboardList, Users2, Sparkles } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'

const features = [
  { icon: ShoppingBag, title: 'طلب مسبق', desc: 'اطلب طعامك ومشروبك قبل وصولك بدقائق ووفر وقتك الثمين.' },
  { icon: ListTree, title: 'قائمة ذكية', desc: 'قائمة تفاعلية تعرض الأصناف المتاحة والأسعار بشكل لحظي.' },
  { icon: PackageCheck, title: 'استلام سريع', desc: 'نقطة استلام مخصصة للطلبات الجاهزة دون انتظار.' },
  { icon: ClipboardList, title: 'إدارة الطلبات', desc: 'لوحة تحكم لفريق الكافتيريا لمتابعة وتنظيم الطلبات.' },
  { icon: Users2, title: 'تقليل الازدحام', desc: 'توزيع الطلبات على فترات زمنية لتقليل التكدّس داخل المكان.' },
  { icon: Sparkles, title: 'دعم الذكاء الاصطناعي', desc: 'مرشد ذكي يساعد المستخدمين ويُحسّن تجربة الاستخدام باستمرار.' },
]

export default function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-primary mb-4">
            <Sparkles className="h-4 w-4" />
            المميزات
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold">
            كل ما تحتاجه في مكان واحد
          </h2>
          <p className="mt-4 text-white/60 text-lg leading-relaxed">
            مجموعة من المميزات المصممة لتحسين تجربة الطلب داخل الكافتيريا من البداية للنهاية.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }, idx) => (
            <Reveal key={title} delay={idx * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="relative h-full p-8 rounded-3xl glass overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-secondary/0 group-hover:from-primary/10 group-hover:to-secondary/10 transition-all duration-500" />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-bg mb-6 shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="relative font-display text-xl font-bold mb-3">{title}</h3>
                <p className="relative text-white/60 leading-relaxed">{desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
