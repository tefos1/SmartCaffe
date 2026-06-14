import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Image, ChevronRight, ChevronLeft, X, Maximize2 } from 'lucide-react'
import Reveal from './ui/Reveal.jsx'
import GlassCard from './ui/GlassCard.jsx'

const imagesList = [
  { src: '/images/03b26eb7-9d9e-4b2a-a2bc-5b88eb541c0b.JPG', title: 'لقطة من لوحة التحكم' },
  { src: '/images/228eb6b8-a69b-4002-9e76-eedb6bc83108.JPG', title: 'إحصائيات المبيعات والأداء' },
  { src: '/images/412f9c45-938a-4cd0-8d71-8249721c0cc3.JPG', title: 'قائمة الطلبات الجارية' },
  { src: '/images/5a1e659c-8928-408d-9422-3feee00e948f.JPG', title: 'تفاصيل الطلب والدفع' },
  { src: '/images/5c6fd4a6-fed5-4b7d-bad1-6d992fa9daf6.JPG', title: 'إدارة المنتجات والقائمة' },
  { src: '/images/5dc97fa4-4f77-45d0-baea-77f961f6a79a.JPG', title: 'تنبيهات وتحديثات فورية' },
  { src: '/images/7c6e5290-e703-4e7f-bfa1-940cd52f9fd9.JPG', title: 'إعدادات النظام الذكية' },
  { src: '/images/82b7f19e-d9af-43d5-b579-9a1b969b9f7b.JPG', title: 'التحليلات الذكية للمخزون' },
  { src: '/images/83c707dc-9a41-4499-8867-4354f1ab00ef.JPG', title: 'إدارة المستخدمين والصلاحيات' },
  { src: '/images/92f564c4-3921-4cd6-967e-d0042ed41e49.JPG', title: 'التقارير اليومية والشهرية' },
  { src: '/images/96d36d72-f89a-4eeb-8776-a633c33b8347.JPG', title: 'واجهة العميل للطلب السريع' },
  { src: '/images/98afdf8c-c1ed-47ae-99e1-97d990459ee7.JPG', title: 'قائمة المشروبات والمأكولات' },
  { src: '/images/9a716800-3100-4d3e-a0a8-62276c7dfc53.JPG', title: 'تأكيد الطلب والدفع الرقمي' },
  { src: '/images/9bb0da43-ad7b-4a69-addf-ea02a04a6b6f.JPG', title: 'تقييم تجربة العميل' },
  { src: '/images/a948a267-6f88-4b91-a4ef-347a57384d4e.JPG', title: 'لوحة التحكم وإدارة الفروع' },
  { src: '/images/aebde43d-8380-45d5-b8c2-faba7dc22583.JPG', title: 'توقعات الازدحام بالذكاء الاصطناعي' },
  { src: '/images/bc7b01f2-630a-4cbf-978e-90ecf0161cc7.JPG', title: 'متابعة أداء الموظفين' },
  { src: '/images/d1c90ca0-9245-4699-8a96-f14cf875cae5.JPG', title: 'العروض الترويجية والخصومات' },
  { src: '/images/d20f5e21-fb17-44be-8f22-d8468c47dbf1.JPG', title: 'الإشعارات التفاعلية للعملاء' },
  { src: '/images/d8cdcae7-3cf9-4816-b27b-c89f4b68ca4f.JPG', title: 'سجل الطلبات والفواتير' },
  { src: '/images/f57df520-c65b-4096-a8bd-044f73bef610.JPG', title: 'واجهة لوحة المطبخ الفورية' }
]

export default function ImageGallery() {
  const [showAll, setShowAll] = useState(false)
  const [activeIdx, setActiveIdx] = useState(null)

  const visibleImages = showAll ? imagesList : imagesList.slice(0, 6)

  const handlePrev = (e) => {
    e.stopPropagation()
    setActiveIdx((prev) => (prev === 0 ? imagesList.length - 1 : prev - 1))
  }

  const handleNext = (e) => {
    e.stopPropagation()
    setActiveIdx((prev) => (prev === imagesList.length - 1 ? 0 : prev + 1))
  }

  return (
    <section id="gallery" className="relative py-24 sm:py-32">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[600px] h-[600px] bg-secondary/5 blur-[160px] rounded-full" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm text-primary mb-4">
            <Image className="h-4 w-4" />
            معرض لقطات الشاشة
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold mb-4">
            واجهات نظام <span className="text-gradient">Smart Caffè</span>
          </h2>
          <p className="text-white/60 text-lg">
            تصفح لقطات شاشة حية توضح قوة النظام، سهولة التصميم، ولوحات التحكم المدعومة بالذكاء الاصطناعي.
          </p>
        </Reveal>

        {/* Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleImages.map((img, idx) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="break-inside-avoid mb-6"
              >
                <GlassCard
                  onClick={() => setActiveIdx(idx)}
                  className="group cursor-pointer overflow-hidden p-2 border-white/5 bg-white/[0.02]"
                >
                  <div className="relative rounded-2xl overflow-hidden bg-black/20">
                    <img
                      src={img.src}
                      alt="Project Screenshot"
                      className="w-full h-auto block transition-transform duration-500 group-hover:scale-102"
                      loading="lazy"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 backdrop-blur text-primary scale-90 group-hover:scale-100 transition-transform">
                        <Maximize2 className="h-6 w-6" />
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Load More Button */}
        <Reveal className="flex justify-center mt-12 sm:mt-16">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-8 py-3.5 rounded-2xl glass font-bold text-white hover:bg-white/5 border border-white/10 hover:border-primary/30 transition-all shadow-lg hover:shadow-primary/5 cursor-pointer"
          >
            {showAll ? 'عرض أقل' : `عرض جميع الصور (${imagesList.length})`}
          </button>
        </Reveal>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md px-4 py-8"
            onClick={() => setActiveIdx(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveIdx(null)}
              className="absolute top-4 right-4 z-50 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-black/40 sm:bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10 cursor-pointer"
            >
              <X className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>

            {/* Left/Prev Arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-2 sm:left-8 top-1/2 -translate-y-1/2 z-50 flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl bg-black/40 sm:bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10 cursor-pointer"
              dir="ltr"
            >
              <ChevronLeft className="h-5 w-5 sm:h-8 sm:w-8" />
            </button>

            {/* Right/Next Arrow */}
            <button
              onClick={handleNext}
              className="absolute right-2 sm:right-8 top-1/2 -translate-y-1/2 z-50 flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl bg-black/40 sm:bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10 cursor-pointer"
              dir="ltr"
            >
              <ChevronRight className="h-5 w-5 sm:h-8 sm:w-8" />
            </button>

            {/* Content Card */}
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl w-full max-h-[85vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full h-full max-h-[75vh] flex items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/40 p-2 shadow-2xl">
                <img
                  src={imagesList[activeIdx].src}
                  alt="Project Screenshot Detail"
                  className="max-w-full max-h-[70vh] object-contain rounded-lg"
                />
              </div>
              <div className="mt-4 text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs text-white/50 border border-white/10 font-mono">
                  {activeIdx + 1} / {imagesList.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
