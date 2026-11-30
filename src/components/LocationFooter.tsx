import { ArrowUp, Check, Clock, Copy, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/cateringData';

interface LocationFooterProps {
  visitKey: number;
  onBackToTop: () => void;
}

export default function LocationFooter({ visitKey, onBackToTop }: LocationFooterProps) {
  const [copied, setCopied] = useState(false);

  const fullAddress = `${BUSINESS_INFO.name}, ${BUSINESS_INFO.addressLine1}, ${BUSINESS_INFO.addressLine2}`;
  const footerWhatsAppUrl = buildWhatsAppUrl(
    'Hello Theyyans Kitchen Bengaluru! I have a catering enquiry.'
  );

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="location" className="bg-[#0B3B24] text-white">
      <motion.div
        key={`location-${visitKey}`}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/20">
          {/* Kitchen Hub Details */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold tracking-wide text-[#FBBF24]">
              04. Cloud Kitchen &amp; Catering Dispatch Hub
            </p>
            <h2 className="font-display text-3xl font-bold text-white text-balance">
              Theyyans Kitchen Bengaluru
            </h2>
            <p className="text-sm sm:text-base font-semibold text-[#ECFDF5] leading-relaxed max-w-xl">
              {BUSINESS_INFO.serviceMode}. All Sadya feasts, Malabar biriyanis, and Pothichoru
              parcels are cooked to order and dispatched hot from our Singasandra kitchen.
            </p>

            <div className="space-y-3.5 pt-2 text-sm font-semibold text-white">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FBBF24] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-bold text-white">{BUSINESS_INFO.addressLine1}</p>
                  <p className="text-[#DCFCE7]">{BUSINESS_INFO.addressLine2}</p>
                  <p className="text-xs text-[#FDE68A] mt-1 font-mono font-bold tabular-nums">
                    {BUSINESS_INFO.mapsCoordinates}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#FBBF24] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-bold text-white">{BUSINESS_INFO.hours}</p>
                  <p className="text-xs font-bold text-[#DCFCE7]">{BUSINESS_INFO.leadTimeNote}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#FBBF24] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-bold text-white tabular-nums">{BUSINESS_INFO.phoneDisplay}</p>
                  <p className="text-xs font-bold text-[#DCFCE7]">
                    Direct WhatsApp &amp; Phone Catering Desk
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={footerWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-[#141715] bg-[#FBBF24] hover:bg-[#F59E0B] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={BUSINESS_INFO.mapsShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-[#15803D] hover:bg-[#166534] border border-white/25 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#86EFAC]" aria-hidden="true" />
                    <span>Address Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Service Corridors */}
          <div className="lg:col-span-6 lg:pl-8 flex flex-col justify-between space-y-6">
            <div>
              <h3 className="font-display text-xl font-bold text-[#FBBF24] mb-3">
                Bengaluru Catering &amp; Bulk Delivery Zones
              </h3>
              <p className="text-sm font-semibold text-[#DCFCE7] leading-relaxed mb-5">
                Direct hot-box van dispatch across South, East, and Central Bengaluru neighborhoods.
                Outstation bulk Sadya inquiries considered for 150+ plates.
              </p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm font-bold text-white">
                {BUSINESS_INFO.serviceZones.map((zone) => (
                  <div key={zone} className="py-1.5 border-b border-white/15">
                    {zone}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={onBackToTop}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-[#FBBF24] hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>
        </div>

        {/* Quiet Bold Bottom Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-bold text-[#DCFCE7]">
          <div>
            © {new Date().getFullYear()} {BUSINESS_INFO.name} {BUSINESS_INFO.city}. Traditional
            Kerala Sadya &amp; Malabar Catering.
          </div>
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-6">
            <a href="#menu" className="hover:text-[#FBBF24] transition-colors">
              Menu
            </a>
            <a href="#gallery" className="hover:text-[#FBBF24] transition-colors">
              Gallery
            </a>
            <a href="#whatsapp-enquiry" className="hover:text-[#FBBF24] transition-colors">
              WhatsApp Enquiry
            </a>
            <a
              href={BUSINESS_INFO.mapsShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FBBF24] transition-colors"
            >
              Google Maps
            </a>
          </nav>
        </div>
      </motion.div>
    </footer>
  );
}
