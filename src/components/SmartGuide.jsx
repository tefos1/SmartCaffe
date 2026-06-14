import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Sparkles, Send, Bot } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'

const questions = [
  {
    q: 'ما المشكلة؟',
    a: 'يعاني الطلاب من ازدحام شديد وأوقات انتظار طويلة داخل الكافتيريا، خصوصًا في فترات الاستراحة القصيرة بين الحصص.',
  },
  {
    q: 'ما الحل؟',
    a: 'منصة Smart Caffè تتيح الطلب المسبق، وقائمة تفاعلية، وإدارة ذكية للطلبات، مع استلام سريع دون انتظار في الطابور.',
  },
  {
    q: 'كيف استخدمتم الذكاء الاصطناعي؟',
    a: 'استخدمنا الذكاء الاصطناعي لتطوير الفكرة، وبناء النموذج الأولي MVP، وتصميم واجهات الاستخدام، وهيكلة المنطق البرمجي للنظام بالكامل.',
  },
  {
    q: 'ما القيمة التعليمية؟',
    a: 'صقل المشروع مهارات الإبداع وريادة الأعمال والعمل الجماعي وحل المشكلات والابتكار لدى فريق العمل بشكل عملي وواقعي.',
  },
]

export default function SmartGuide() {
  const [active, setActive] = useState(null)

  return (
    <section id="guide" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[34rem] w-[34rem] rounded-full bg-primary/10 blur-[150px]" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-primary mb-4">
            <Sparkles className="h-4 w-4" />
            مساعد ذكي
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold">المرشد الذكي</h2>
          <p className="mt-4 text-white/60 text-lg leading-relaxed">
            اسأل المرشد الذكي عن أي شيء يخص مشروع Smart Caffè، وسيجيبك فورًا.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative">
            {/* Glow ring */}
            <motion.div
              className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-r from-primary via-secondary to-primary opacity-30 blur-2xl"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            <div className="relative glass-strong rounded-[2.5rem] p-6 sm:p-10">
              {/* Assistant header */}
              <div className="flex items-center gap-4 mb-8">
                <motion.div
                  animate={{
                    boxShadow: [
                      '0 0 0px 0px rgba(34,197,94,0.4)',
                      '0 0 30px 6px rgba(34,197,94,0.3)',
                      '0 0 0px 0px rgba(34,197,94,0.4)',
                    ],
                  }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary"
                >
                  <Bot className="h-7 w-7 text-bg" />
                </motion.div>
                <div>
                  <p className="font-display font-bold text-lg">مرشد Smart Caffè</p>
                  <p className="text-sm text-white/50 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    متصل الآن — جاهز للإجابة
                  </p>
                </div>
              </div>

              {/* Answer area */}
              <div className="min-h-[120px] mb-8">
                <AnimatePresence mode="wait">
                  {active !== null ? (
                    <motion.div
                      key={active}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35 }}
                      className="rounded-2xl glass p-5"
                    >
                      <p className="text-sm font-bold text-primary mb-2">
                        {questions[active].q}
                      </p>
                      <p className="text-white/80 leading-relaxed">{questions[active].a}</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="placeholder"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="rounded-2xl glass p-5 flex items-center gap-3 text-white/50"
                    >
                      <Send className="h-4 w-4 rotate-180" />
                      اختر سؤالًا للتعرف أكثر على المشروع
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Suggested questions */}
              <div className="grid sm:grid-cols-2 gap-3">
                {questions.map((item, idx) => (
                  <motion.button
                    key={item.q}
                    onClick={() => setActive(idx)}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className={`text-right px-5 py-3.5 rounded-2xl transition-colors ${
                      active === idx
                        ? 'bg-gradient-to-r from-primary to-secondary text-bg font-bold'
                        : 'glass text-white/80 hover:text-white'
                    }`}
                  >
                    {item.q}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
