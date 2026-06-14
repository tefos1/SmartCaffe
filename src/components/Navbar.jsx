import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Coffee, Menu, X } from 'lucide-react'

const links = [
  { label: 'المشكلة', href: '#problem' },
  { label: 'الحل', href: '#solution' },
  { label: 'الذكاء الاصطناعي', href: '#ai' },
  { label: 'الأثر', href: '#impact' },
  { label: 'المميزات', href: '#features' },
  { label: 'معرض الصور', href: '#gallery' },
  { label: 'المرشد الذكي', href: '#guide' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300 ${
            scrolled ? 'glass-strong shadow-xl shadow-black/20' : ''
          }`}
        >
          <a href="#" className="flex items-center gap-2 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform">
              <Coffee className="h-5 w-5 text-bg" strokeWidth={2.5} />
            </div>
            <span className="font-display text-xl font-bold tracking-tight">
              Smart Caffè
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm text-white/70 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#guide"
              className="px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors"
            >
              اسأل المشروع
            </a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="#solution"
              className="px-5 py-2.5 text-sm font-bold text-bg rounded-xl bg-gradient-to-r from-primary to-secondary shadow-lg shadow-primary/30"
            >
              تجربة النظام
            </motion.a>
          </div>

          <button
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl glass"
            aria-label="فتح القائمة"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden mt-2"
            >
              <div className="glass-strong rounded-2xl p-4 flex flex-col gap-1">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 text-sm text-white/80 hover:text-white rounded-xl hover:bg-white/5 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#solution"
                  onClick={() => setOpen(false)}
                  className="mt-2 px-5 py-3 text-center text-sm font-bold text-bg rounded-xl bg-gradient-to-r from-primary to-secondary"
                >
                  تجربة النظام
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
