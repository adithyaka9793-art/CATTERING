import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/cateringData';

interface HeroProps {
  visitKey: number;
  onExploreMenu: () => void;
  onJumpToEnquiry: () => void;
}

const SERVICE_HIGHLIGHTS = [
  {
    value: '25 – 2,000+',
    label: 'Guest Capacity',
    detail: 'Intimate housewarmings to full wedding banquets',
    surfaceClass: 'bg-[#FDE68A] border-2 border-[#D97706]',
    valueClass: 'text-[#78350F]',
    accentClass: 'text-[#B45309]',
  },
  {
    value: '24 Courses',
    label: 'Traditional Sadya',
    detail: 'Prepared in pure coconut oil & cow ghee',
    surfaceClass: 'bg-[#BBF7D0] border-2 border-[#15803D]',
    valueClass: 'text-[#14532D]',
    accentClass: 'text-[#15803D]',
  },
  {
    value: '100% Fresh',
    label: 'Plantain Leaf Packing',
    detail: 'Wilted banana leaves & food-grade hot boxes',
    surfaceClass: 'bg-[#FECDD3] border-2 border-[#BE123C]',
    valueClass: 'text-[#881337]',
    accentClass: 'text-[#BE123C]',
  },
  {
    value: 'No Dine-In',
    label: 'Dedicated Cloud Kitchen',
    detail: 'Dispatched from Singasandra across Bengaluru',
    surfaceClass: 'bg-[#FED7AA] border-2 border-[#C2410C]',
    valueClass: 'text-[#7C2D12]',
    accentClass: 'text-[#C2410C]',
  },
];

export default function Hero({ visitKey, onExploreMenu, onJumpToEnquiry }: HeroProps) {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Hello Theyyans Kitchen Bengaluru! I would like to enquire about Kerala Sadya / catering availability.'
  );

  return (
    <section
      id="top"
      className="bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FFEDD5] text-[#141715] border-b-4 border-[#B91C1C]"
    >
      <motion.div
        key={`hero-${visitKey}`}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16"
      >
        {/* 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2"
          >
            <div>
              {/* Regional Trust Marker */}
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-bold text-[#92400E] mb-5">
                <span className="inline-flex items-center gap-1.5 text-[#B91C1C]">
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Singasandra, Bengaluru</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#15803D]">Kerala Sadya Caterers</span>
                <span aria-hidden="true">·</span>
                <span>Catering Only (No Dine-In)</span>
              </div>

              <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.08] font-bold tracking-tight text-[#141715] text-balance mb-6">
                Authentic Kerala Sadya &amp; Malabar Feasts,{' '}
                <span className="text-[#B91C1C]">Dispatched Hot.</span>
              </h1>

              <p className="text-lg sm:text-xl font-bold leading-relaxed text-[#14532D] max-w-xl mb-8">
                From ceremonial 24-course Onam and wedding Sadyas to Thalassery dum biriyani and
                steamed banana-leaf Pothichoru parcels—cooked fresh in our Singasandra kitchen for
                gatherings across Bengaluru.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreMenu}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B91C1C]"
                >
                  <span>Explore Catering Menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15803D]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t-2 border-[#D97706]/35 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm font-bold">
              <button
                type="button"
                onClick={onJumpToEnquiry}
                className="text-[#15803D] hover:text-[#14532D] underline underline-offset-4 cursor-pointer"
              >
                Build Custom WhatsApp Enquiry ↓
              </button>
              <a
                href={BUSINESS_INFO.mapsShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B91C1C] hover:text-[#991B1B] hover:underline underline-offset-4 whitespace-nowrap"
              >
                View Kitchen on Google Maps →
              </a>
            </div>
          </motion.div>

          {/* Right Column: Editorial Stretched Visual */}
          <motion.div
            initial={{ opacity: 0, x: 18, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative rounded-2xl overflow-hidden border-4 border-[#D97706] bg-[#78350F] min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] shadow-xl"
          >
            <img
              src="/src/assets/images/hero_kerala_sadya_1796034951089.jpg"
              alt="Traditional 24-course Kerala Sadya served on a fresh green banana leaf with matta rice, sambar, avial, and brass payasam bowl"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 sm:p-6">
              <p className="text-xs font-bold text-[#FBBF24] mb-1">
                Flagship Offering · 24 Traditional Courses
              </p>
              <p className="font-display text-lg sm:text-xl font-bold text-white">
                Grand Kerala Sadya on Fresh Banana Leaf
              </p>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Colorful Service Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {SERVICE_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.16 + idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className={`rounded-xl p-5 shadow-xs ${item.surfaceClass}`}
            >
              <div className={`font-display text-2xl font-bold tabular-nums ${item.valueClass}`}>
                {item.value}
              </div>
              <div className={`text-sm font-bold mt-0.5 ${item.accentClass}`}>{item.label}</div>
              <p className="text-xs sm:text-sm font-bold text-[#1F2937] leading-relaxed mt-1">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
