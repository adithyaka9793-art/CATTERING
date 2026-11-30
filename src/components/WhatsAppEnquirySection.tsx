import { ArrowDown, Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import {
  BUSINESS_INFO,
  buildWhatsAppUrl,
} from '../data/cateringData';

interface WhatsAppEnquirySectionProps {
  visitKey: number;
  onNextSection: () => void;
}

const EVENT_TYPES = [
  'Wedding / Engagement Sadya',
  'Onam / Vishu Festival Sadya',
  'Grihapravesham / Naming Ceremony',
  'Corporate Lunch & Pothichoru',
  'Birthday / Family Gathering',
];

const BENGALURU_AREAS = [
  'Singasandra / Kudlu / HSR Layout',
  'Electronic City Phase 1 & 2',
  'Koramangala / BTM Layout',
  'Bellandur / Sarjapur Road',
  'Jayanagar / JP Nagar',
  'Indiranagar / Domlur',
  'Whitefield / Brookefield',
  'Other Bengaluru Location',
];

function getTomorrowISO(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export default function WhatsAppEnquirySection({
  visitKey,
  onNextSection,
}: WhatsAppEnquirySectionProps) {
  const [contactName, setContactName] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [eventDate, setEventDate] = useState(getTomorrowISO());
  const [guestCount, setGuestCount] = useState<number>(50);
  const [area, setArea] = useState(BENGALURU_AREAS[0]);
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const formattedMessage = useMemo(() => {
    const lines = [
      'Hello Theyyans Kitchen Bengaluru! I would like to enquire about catering:',
      contactName.trim() ? `Name: ${contactName.trim()}` : null,
      `Event: ${eventType}`,
      `Date: ${eventDate || 'Flexible'}`,
      `Estimated Guests: ${guestCount}`,
      `Bengaluru Area: ${area}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ].filter(Boolean);

    return lines.join('\n');
  }, [contactName, eventType, eventDate, guestCount, area, notes]);

  const whatsappUrl = buildWhatsAppUrl(formattedMessage);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="whatsapp-enquiry"
      className="py-16 lg:py-20 bg-gradient-to-b from-[#FEF9E7] to-[#ECFDF5] border-b-4 border-[#0D4A2E]"
    >
      <motion.div
        key={`wa-${visitKey}`}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl mb-10">
          <p className="text-xs sm:text-sm font-bold text-[#15803D] mb-2">
            03. Direct WhatsApp Catering Enquiry
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141715] text-balance">
            Message Our Singasandra Kitchen Directly on WhatsApp
          </h2>
          <p className="mt-3 text-sm sm:text-base font-semibold text-[#374151] leading-relaxed">
            Share your event date, guest count, and Bengaluru location below to open a
            ready-to-send WhatsApp message directly with our catering team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Enquiry Preferences */}
          <div className="lg:col-span-7 bg-white border-2 border-[#D97706]/45 rounded-2xl p-5 sm:p-7 space-y-6 shadow-xs">
            <h3 className="font-display text-xl font-bold text-[#141715]">
              Event Details for WhatsApp Message
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="wa-name"
                  className="block text-xs font-bold text-[#374151] mb-1.5"
                >
                  Your Name (Optional)
                </label>
                <input
                  id="wa-name"
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="e.g., Arjun Menon"
                  className="w-full px-3.5 py-2.5 text-sm font-semibold bg-[#FFFDF5] border border-[#D6CFC0] rounded-lg text-[#141715] placeholder:text-[#6B7280] focus:outline-none focus:border-[#15803D]"
                />
              </div>

              <div>
                <label
                  htmlFor="wa-event"
                  className="block text-xs font-bold text-[#374151] mb-1.5"
                >
                  Occasion Type
                </label>
                <select
                  id="wa-event"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-semibold bg-[#FFFDF5] border border-[#D6CFC0] rounded-lg text-[#141715] focus:outline-none focus:border-[#15803D]"
                >
                  {EVENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="wa-date"
                  className="block text-xs font-bold text-[#374151] mb-1.5"
                >
                  Event Date
                </label>
                <input
                  id="wa-date"
                  type="date"
                  min={getTomorrowISO()}
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-semibold bg-[#FFFDF5] border border-[#D6CFC0] rounded-lg text-[#141715] tabular-nums focus:outline-none focus:border-[#15803D]"
                />
              </div>

              <div>
                <label
                  htmlFor="wa-area"
                  className="block text-xs font-bold text-[#374151] mb-1.5"
                >
                  Bengaluru Area
                </label>
                <select
                  id="wa-area"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm font-semibold bg-[#FFFDF5] border border-[#D6CFC0] rounded-lg text-[#141715] focus:outline-none focus:border-[#15803D]"
                >
                  {BENGALURU_AREAS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <label htmlFor="wa-guests" className="block text-xs font-bold text-[#374151]">
                  Approximate Guest Count
                </label>
                <div className="flex items-center gap-1.5">
                  {[25, 50, 100, 250].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setGuestCount(preset)}
                      className={`px-2.5 py-1 text-xs font-bold rounded-md border transition-colors tabular-nums cursor-pointer ${
                        guestCount === preset
                          ? 'bg-[#15803D] text-white border-[#15803D]'
                          : 'bg-[#FEF3C7] text-[#78350F] border-[#F59E0B]/40 hover:border-[#D97706]'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
              <input
                id="wa-guests"
                type="number"
                min={10}
                max={5000}
                value={guestCount}
                onChange={(e) => setGuestCount(Math.max(1, Number(e.target.value) || 20))}
                className="w-full px-3.5 py-2.5 text-sm font-bold bg-[#FFFDF5] border border-[#D6CFC0] rounded-lg text-[#141715] tabular-nums focus:outline-none focus:border-[#15803D]"
              />
            </div>

            <div>
              <label htmlFor="wa-notes" className="block text-xs font-bold text-[#374151] mb-1.5">
                Special Notes (Optional)
              </label>
              <textarea
                id="wa-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Live banana-leaf serving crew, no onion/garlic, morning breakfast timing, etc."
                className="w-full px-3.5 py-2.5 text-sm font-semibold bg-[#FFFDF5] border border-[#D6CFC0] rounded-lg text-[#141715] placeholder:text-[#6B7280] focus:outline-none focus:border-[#15803D]"
              />
            </div>
          </div>

          {/* Right Column: Live WhatsApp Message Preview & Direct Send */}
          <div className="lg:col-span-5 bg-[#0D4A2E] text-white border-2 border-[#FBBF24] rounded-2xl p-5 sm:p-7 lg:sticky lg:top-24 shadow-lg">
            <div className="pb-4 border-b border-white/20">
              <p className="text-xs font-bold text-[#FBBF24]">Instant Kitchen Contact</p>
              <h3 className="font-display text-2xl font-bold text-white mt-1">
                Ready-to-Send WhatsApp Message
              </h3>
              <p className="text-xs font-bold text-[#DCFCE7] mt-1 tabular-nums">
                WhatsApp &amp; Phone: {BUSINESS_INFO.phoneDisplay}
              </p>
            </div>

            <div className="my-5 p-4 rounded-xl bg-black/30 border border-white/15">
              <pre className="whitespace-pre-wrap font-sans text-sm font-semibold text-[#FEF9E7] leading-relaxed">
                {formattedMessage}
              </pre>
            </div>

            <div className="space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm font-bold text-[#141715] bg-[#FBBF24] hover:bg-[#F59E0B] rounded-lg transition-colors"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Send Enquiry on WhatsApp</span>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-bold text-white bg-white/15 hover:bg-white/25 border border-white/25 rounded-lg transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#86EFAC]" aria-hidden="true" />
                      <span>Message Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>

                <a
                  href={`tel:+${BUSINESS_INFO.whatsappNumber}`}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-bold text-white bg-white/15 hover:bg-white/25 border border-white/25 rounded-lg transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Kitchen</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Smooth Next Page Trigger */}
        <div className="mt-12 flex justify-end">
          <button
            type="button"
            onClick={onNextSection}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#0B3B24] hover:bg-[#15803D] rounded-lg transition-colors cursor-pointer"
          >
            <span>Next: Kitchen Location &amp; Map</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
