import { GraduationCap, Lightbulb, Rocket, Users, Puzzle, Cpu, Sparkles } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import GlassCard from './ui/GlassCard.jsx'

const values = [
  { icon: Lightbulb, title: 'الإبداع', desc: 'تحويل فكرة بسيطة إلى منتج رقمي متكامل بصياغة مبتكرة.' },
  { icon: Rocket, title: 'ريادة الأعمال', desc: 'بناء عقلية ريادية لحل مشكلة حقيقية بحلول قابلة للتطبيق.' },
  { icon: Users, title: 'العمل الجماعي', desc: 'تعاون فريق متعدد المهارات لإنجاز مشروع مشترك.' },
  { icon: Puzzle, title: 'حل المشكلات', desc: 'تحليل تحدٍ واقعي وتصميم حل منظم وفعّال له.' },
  { icon: Cpu, title: 'الثقافة الرقمية', desc: 'استخدام أدوات وتقنيات حديثة في بناء المنتج.' },
  { icon: Sparkles, title: 'الابتكار', desc: 'دمج الذكاء الاصطناعي ضمن منظومة العمل اليومي.' },
]

export default function EducationalValue() {
  return (
    <section id="education" className="relative py-24 sm:py-32">
      <div className="absolute inset-x-0 top-0 -z-10 h-96 bg-secondary/10 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-secondary mb-4">
            <GraduationCap className="h-4 w-4" />
            القيمة التعليمية
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold">القيمة التعليمية</h2>
          <p className="mt-4 text-white/60 text-lg leading-relaxed">
            مشروع Smart Caffè لم يكن مجرد تطبيق، بل تجربة تعليمية متكاملة
            صقلت مهارات حقيقية لدى فريق العمل.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(({ icon: Icon, title, desc }, idx) => (
            <Reveal key={title} delay={idx * 0.08}>
              <GlassCard className="p-6 h-full flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-secondary/20 to-primary/20 text-secondary">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold mb-1.5">{title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{desc}</p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
