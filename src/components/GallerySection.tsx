import { ArrowDown, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { GALLERY_PHOTOS, GalleryPhoto, MenuCategory } from '../data/cateringData';

interface GallerySectionProps {
  visitKey: number;
  onSelectCategoryForMenu: (category: MenuCategory) => void;
  onNextSection: () => void;
}

const GALLERY_FILTERS: Array<GalleryPhoto['category'] | 'All Photos'> = [
  'All Photos',
  'Sadya Spreads',
  'Live Banquets',
  'Regional Specialties',
];

export default function GallerySection({
  visitKey,
  onSelectCategoryForMenu,
  onNextSection,
}: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryPhoto['category'] | 'All Photos'>('All Photos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (filter === 'All Photos') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === filter);
  }, [filter]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      className="py-16 lg:py-20 bg-gradient-to-b from-[#5B1318] to-[#3E0D11] text-white border-b-4 border-[#F59E0B]"
    >
      <motion.div
        key={`gallery-${visitKey}`}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-bold text-[#FBBF24] mb-2">
              02. Catering Photo Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Recent Bengaluru Banquets, Sadya Spreads &amp; Parcels
            </h2>
            <p className="mt-3 text-sm sm:text-base font-semibold text-[#FDE68A] leading-relaxed">
              Click any photograph to inspect plating details, brass vessels, and event guest scale.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Gallery Categories"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-black/30 border border-white/15 rounded-xl self-start lg:self-end"
          >
            {GALLERY_FILTERS.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setFilter(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#FBBF24] text-[#141715]'
                      : 'text-[#FEF3C7] hover:text-white hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Asymmetric Editorial Gallery Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visiblePhotos.map((photo, index) => {
              const isLead = index === 0 && visiblePhotos.length >= 4;
              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.05, 0.25),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => setLightboxIndex(index)}
                  className={`group relative text-left rounded-2xl overflow-hidden border-2 border-[#FBBF24]/50 bg-[#240709] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] ${
                    isLead ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent flex flex-col justify-between p-5">
                    <div className="flex justify-end">
                      <span className="w-9 h-9 rounded-lg bg-black/55 text-[#FBBF24] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Expand className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div>
                      <div className="text-xs text-[#FBBF24] font-bold mb-1">
                        {photo.category} · {photo.eventScale}
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                        {photo.title}
                      </h3>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Smooth Next Page Trigger */}
        <div className="mt-12 flex justify-end">
          <button
            type="button"
            onClick={onNextSection}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#141715] bg-[#FBBF24] hover:bg-[#F59E0B] rounded-lg transition-colors cursor-pointer"
          >
            <span>Next: WhatsApp Catering Enquiry</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            key="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#FFFDF5] rounded-2xl max-w-4xl w-full overflow-hidden border-2 border-[#FBBF24] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[16/10] bg-[#141715]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.image}
                    alt={activePhoto.alt}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.2 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photo preview"
                  className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-black/70 hover:bg-black/90 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                {visiblePhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-black/70 hover:bg-black/90 text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)}
                      aria-label="Next photo"
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-black/70 hover:bg-black/90 text-white flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold text-[#B91C1C] mb-1">
                    {activePhoto.category} · {activePhoto.eventScale}
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#141715]">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-[#374151]">
                    {activePhoto.caption}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const targetCat = activePhoto.linkedCategory;
                    setLightboxIndex(null);
                    onSelectCategoryForMenu(targetCat);
                  }}
                  className="px-4 py-2.5 text-sm font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View {activePhoto.linkedCategory}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
