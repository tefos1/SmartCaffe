import { motion } from 'motion/react'
import { Brain, Code2, Palette, Workflow, BotMessageSquare } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import GlassCard from './ui/GlassCard.jsx'

const aiPoints = [
  { icon: Workflow, title: 'تطوير الفكرة', desc: 'من فكرة أولية إلى مشروع متكامل عبر التخطيط الذكي بمساعدة الذكاء الاصطناعي.' },
  { icon: Code2, title: 'إنشاء MVP وبرمجة', desc: 'توليد المنطق البرمجي والكود الأساسي لتحويل الفكرة إلى نظام يعمل فعليًا.' },
  { icon: Palette, title: 'تصميم UX/UI', desc: 'تصميم واجهات حديثة واحترافية تحاكي منتجات الشركات الناشئة العالمية.' },
  { icon: BotMessageSquare, title: 'بناء المنطق البرمجي', desc: 'هيكلة منطق التطبيق وتدفق البيانات بطريقة ذكية وقابلة للتطوير.' },
]

export default function AI() {
  return (
    <section id="ai" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -z-10 h-[28rem] w-[28rem] rounded-full bg-secondary/15 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <Reveal direction="right" className="order-2 lg:order-1">
            <div className="relative mx-auto max-w-md aspect-square">
              {/* Orbiting rings */}
              <motion.div
                className="absolute inset-0 rounded-full border border-secondary/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-8 rounded-full border border-primary/20 border-dashed"
                animate={{ rotate: -360 }}
                transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-16 rounded-full border border-secondary/10"
                animate={{ rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              />

              {/* Orbiting dots */}
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12 + i * 4, repeat: Infinity, ease: 'linear' }}
                  style={{ rotate: i * 90 }}
                >
                  <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/50" />
                </motion.div>
              ))}

              {/* Center brain */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 40px 0px rgba(34,197,94,0.3)',
                      '0 0 70px 10px rgba(56,189,248,0.4)',
                      '0 0 40px 0px rgba(34,197,94,0.3)',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="flex h-32 w-32 sm:h-40 sm:w-40 items-center justify-center rounded-full glass-strong"
                >
                  <Brain className="h-14 w-14 sm:h-16 sm:w-16 text-gradient" strokeWidth={1.5} />
                </motion.div>
              </div>
            </div>
          </Reveal>

          {/* Text content */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-secondary mb-4">
                <Brain className="h-4 w-4" />
                دور الذكاء الاصطناعي
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-extrabold mb-4">
                الذكاء الاصطناعي
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-10">
                ساعد الذكاء الاصطناعي في تحويل فكرة المشروع إلى نموذج عملي MVP،
                ودعم فريق العمل غير المتخصص في البرمجة كمرشد تقني في كل خطوة.
              </p>
            </Reveal>

            <div className="space-y-4">
              {aiPoints.map(({ icon: Icon, title, desc }, idx) => (
                <Reveal key={title} delay={idx * 0.1} direction="left">
                  <GlassCard hover={false} className="p-5 flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold mb-1">{title}</h3>
                      <p className="text-sm text-white/60 leading-relaxed">{desc}</p>
                    </div>
                  </GlassCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
