import { Coffee, Code2, Mail, Sparkles } from 'lucide-react'

const links = [
  { label: 'المشكلة', href: '#problem' },
  { label: 'الحل', href: '#solution' },
  { label: 'الذكاء الاصطناعي', href: '#ai' },
  { label: 'الأثر', href: '#impact' },
  { label: 'المميزات', href: '#features' },
  { label: 'معرض الصور', href: '#gallery' },
  { label: 'المرشد الذكي', href: '#guide' },
]

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-10 border-t border-white/5">
      <div className="absolute inset-x-0 bottom-0 -z-10 h-72 bg-primary/10 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-strong rounded-3xl p-8 sm:p-12 mb-12 text-center">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-primary mb-4">
            <Sparkles className="h-4 w-4" />
            ابدأ الآن
          </span>
          <h3 className="font-display text-3xl sm:text-4xl font-extrabold mb-4">
            جاهز لتجربة <span className="text-gradient">Smart Caffè؟</span>
          </h3>
          <p className="text-white/60 max-w-xl mx-auto mb-8">
            انضم إلينا في رحلة تحويل تجربة الكافتيريا داخل الحرم الجامعي إلى تجربة ذكية وسلسة.
          </p>
          <a
            href="#solution"
            className="inline-flex px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-secondary text-bg font-bold shadow-xl glow-primary"
          >
            تجربة النظام
          </a>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary">
              <Coffee className="h-5 w-5 text-bg" strokeWidth={2.5} />
            </div>
            <div>
              <p className="font-display text-lg font-bold">Smart Caffè</p>
              <p className="text-xs text-white/50">Smart Campus Experience Powered by AI</p>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/60">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-xl glass hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Code2 className="h-4.5 w-4.5" />
            </a>
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-xl glass hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-white/30">
          © {new Date().getFullYear()} Smart Caffè — جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  )
}
