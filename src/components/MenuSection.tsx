import { ArrowDown, ChevronDown, ChevronUp, Search, Utensils } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import {
  DietaryType,
  MENU_ITEMS,
  MenuCategory,
} from '../data/cateringData';

interface MenuSectionProps {
  visitKey: number;
  activeCategory: MenuCategory | 'All';
  onCategoryChange: (cat: MenuCategory | 'All') => void;
  onNextSection: () => void;
}

const CATEGORIES: Array<MenuCategory | 'All'> = [
  'All',
  'Sadya Feasts',
  'Malabar Classics',
  'Pothichoru & Tiffins',
  'Payasam & Sides',
];

const DIETARY_FILTERS: Array<DietaryType | 'All'> = ['All', 'Pure Veg', 'Non-Veg'];

function getCategoryAccent(category: MenuCategory) {
  switch (category) {
    case 'Sadya Feasts':
      return {
        bg: 'bg-[#DCFCE7]',
        border: 'border-[#16A34A]/30',
        text: 'text-[#14532D]',
        leafFill: '#BBF7D0',
      };
    case 'Malabar Classics':
      return {
        bg: 'bg-[#FFE4E6]',
        border: 'border-[#E11D48]/30',
        text: 'text-[#881337]',
        leafFill: '#FECDD3',
      };
    case 'Pothichoru & Tiffins':
      return {
        bg: 'bg-[#FEF3C7]',
        border: 'border-[#D97706]/35',
        text: 'text-[#92400E]',
        leafFill: '#FDE68A',
      };
    case 'Payasam & Sides':
      return {
        bg: 'bg-[#FFEDD5]',
        border: 'border-[#EA580C]/35',
        text: 'text-[#9A3412]',
        leafFill: '#FED7AA',
      };
  }
}

function BotanicalPlateGraphic({ dietary, category }: { dietary: DietaryType; category: MenuCategory }) {
  const accent = getCategoryAccent(category);
  return (
    <div className={`h-full w-full ${accent.bg} flex flex-col justify-between p-5 border-b border-[#E5E5E0]`}>
      <div className="flex items-center justify-between text-xs font-bold">
        <span className={accent.text}>{category}</span>
        <span className={dietary === 'Pure Veg' ? 'text-[#15803D]' : 'text-[#B91C1C]'}>
          {dietary}
        </span>
      </div>
      <div className="my-auto flex items-center justify-center py-4">
        <svg
          width="112"
          height="64"
          viewBox="0 0 112 64"
          fill="none"
          aria-hidden="true"
          className={accent.text}
        >
          <path
            d="M10 38C24 14 78 10 102 26C88 46 38 52 10 38Z"
            stroke="currentColor"
            strokeWidth="2"
            fill={accent.leafFill}
          />
          <path
            d="M14 37C40 31 74 28 98 26"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <circle cx="52" cy="31" r="8" fill="#FFFDF5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="71" cy="28" r="5" fill="#FFFDF5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="36" cy="34" r="4.5" fill="#FFFDF5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </div>
      <div className={`flex items-center gap-1.5 text-xs font-bold ${accent.text}`}>
        <Utensils className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Prepared fresh to order in Singasandra</span>
      </div>
    </div>
  );
}

export default function MenuSection({
  visitKey,
  activeCategory,
  onCategoryChange,
  onNextSection,
}: MenuSectionProps) {
  const [dietaryFilter, setDietaryFilter] = useState<DietaryType | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCourses, setExpandedCourses] = useState<Record<string, boolean>>({
    'grand-onam-sadya': true,
  });

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'All' || item.category === activeCategory;
      const matchesDiet = dietaryFilter === 'All' || item.dietary === dietaryFilter;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        (item.courses?.some((c) => c.toLowerCase().includes(query)) ?? false);
      return matchesCat && matchesDiet && matchesQuery;
    });
  }, [activeCategory, dietaryFilter, searchQuery]);

  const toggleCourseList = (id: string) => {
    setExpandedCourses((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="menu" className="py-16 lg:py-20 bg-[#FFFDF5] border-b-4 border-[#15803D]">
      <motion.div
        key={`menu-${visitKey}`}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Section Header */}
        <div className="mb-10 max-w-2xl">
          <p className="text-xs sm:text-sm font-bold text-[#B91C1C] mb-2">
            01. Catering Menu Display
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141715] text-balance">
            Seasonal Sadya Packages, Malabar Classics &amp; Bulk Trays
          </h2>
          <p className="mt-3 text-lg sm:text-xl font-bold text-[#14532D] leading-relaxed">
            Browse our Kerala feast menus, course highlights, and per-plate reference rates.
          </p>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[#E5DEC9]">
          {/* Category Segmented Tabs */}
          <div
            role="tablist"
            aria-label="Menu Categories"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FEF3C7] border border-[#F59E0B]/35 rounded-xl"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onCategoryChange(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#15803D] text-white shadow-xs'
                      : 'text-[#78350F] hover:text-[#141715] hover:bg-white/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3">
            {/* Dietary Filter */}
            <div
              role="group"
              aria-label="Dietary Preference"
              className="flex items-center gap-1 p-1.5 bg-[#DCFCE7] border border-[#16A34A]/30 rounded-xl shrink-0"
            >
              {DIETARY_FILTERS.map((diet) => {
                const isActive = dietaryFilter === diet;
                return (
                  <button
                    key={diet}
                    type="button"
                    onClick={() => setDietaryFilter(diet)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#15803D] text-white shadow-xs'
                        : 'text-[#14532D] hover:bg-white/70'
                    }`}
                  >
                    {diet}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative flex-1 sm:w-60">
              <Search
                className="w-4 h-4 text-[#575B56] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Sadya, biriyani..."
                aria-label="Search catering menu"
                className="w-full pl-9 pr-3 py-2.5 text-sm font-semibold bg-white border border-[#D6CFC0] rounded-xl text-[#141715] placeholder:text-[#6B7280] focus:outline-none focus:border-[#15803D]"
              />
            </div>
          </div>
        </div>

        {/* Animated Menu Grid Transitions */}
        <AnimatePresence mode="wait">
          {filteredItems.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="py-16 text-center border border-[#E5DEC9] rounded-2xl mt-8 bg-white"
            >
              <p className="font-display text-xl font-bold text-[#141715]">
                No dishes matched your filter
              </p>
              <p className="mt-2 text-sm font-semibold text-[#4B5563]">
                Clear the search query or switch category tabs to view all catering packages.
              </p>
              <button
                type="button"
                onClick={() => {
                  onCategoryChange('All');
                  setDietaryFilter('All');
                  setSearchQuery('');
                }}
                className="mt-5 px-5 py-2.5 text-sm font-bold text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors cursor-pointer"
              >
                Reset Menu Filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${activeCategory}-${dietaryFilter}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            >
              {filteredItems.map((item, idx) => {
                const isExpanded = !!expandedCourses[item.id];

                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(idx * 0.04, 0.24),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -4 }}
                    className="flex flex-col bg-white border-2 border-[#E5DEC9] rounded-2xl overflow-hidden hover:border-[#D97706] transition-colors shadow-xs"
                  >
                    {/* Visual Media or Bespoke Typographic Header */}
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5F0E1] shrink-0">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.imageAlt ?? item.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <BotanicalPlateGraphic dietary={item.dietary} category={item.category} />
                      )}
                    </div>

                    {/* Card Body */}
                    <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-5">
                      <div>
                        {/* Clean Unboxed Bold Metadata */}
                        <div className="flex items-center gap-2 text-xs font-bold text-[#4B5563] mb-2">
                          <span
                            className={
                              item.dietary === 'Pure Veg' ? 'text-[#15803D]' : 'text-[#B91C1C]'
                            }
                          >
                            {item.dietary}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#92400E]">{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">
                            Min. {item.minQty} {item.unit}s
                          </span>
                        </div>

                        <div className="flex items-start justify-between gap-4">
                          <h3 className="font-display text-xl font-bold text-[#141715] leading-snug">
                            {item.name}
                          </h3>
                          <div className="text-right shrink-0">
                            <div className="text-lg font-bold text-[#15803D] tabular-nums">
                              ₹{item.price.toLocaleString('en-IN')}
                            </div>
                            <div className="text-xs font-bold text-[#575B56]">per {item.unit}</div>
                          </div>
                        </div>

                        <p
                          className={`mt-3 text-base sm:text-[17px] font-bold leading-relaxed ${
                            getCategoryAccent(item.category).text
                          }`}
                        >
                          {item.description}
                        </p>

                        {/* Expandable Courses Breakdown */}
                        {item.courses && item.courses.length > 0 && (
                          <div className="mt-4 pt-3 border-t border-[#E5DEC9]">
                            <button
                              type="button"
                              onClick={() => toggleCourseList(item.id)}
                              aria-expanded={isExpanded}
                              className="w-full flex items-center justify-between text-xs font-bold text-[#B45309] hover:text-[#92400E] py-1 cursor-pointer"
                            >
                              <span>
                                {isExpanded
                                  ? 'Hide included dishes'
                                  : `View ${item.courses.length} included highlights`}
                              </span>
                              {isExpanded ? (
                                <ChevronUp className="w-4 h-4" aria-hidden="true" />
                              ) : (
                                <ChevronDown className="w-4 h-4" aria-hidden="true" />
                              )}
                            </button>

                            <AnimatePresence initial={false}>
                              {isExpanded && (
                                <motion.ul
                                  initial={{ opacity: 0, y: -6 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -6 }}
                                  transition={{ duration: 0.2 }}
                                  className="mt-2 space-y-1.5 text-xs font-semibold text-[#374151]"
                                >
                                  {item.courses.map((course) => (
                                    <li key={course} className="flex items-start gap-2">
                                      <span
                                        className="text-[#15803D] font-bold select-none"
                                        aria-hidden="true"
                                      >
                                        —
                                      </span>
                                      <span>{course}</span>
                                    </li>
                                  ))}
                                </motion.ul>
                              )}
                            </AnimatePresence>
                          </div>
                        )}
                      </div>

                      {/* Footer Vessel Note */}
                      <div className="pt-4 border-t border-[#E5DEC9]">
                        <span className="text-xs font-bold text-[#4B5563] leading-tight block">
                          {item.vesselNote}
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Smooth Next Page Trigger */}
        <div className="mt-12 flex justify-end">
          <button
            type="button"
            onClick={onNextSection}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#B91C1C] bg-[#FFE4E6] hover:bg-[#FECDD3] border border-[#E11D48]/30 rounded-lg transition-colors cursor-pointer"
          >
            <span>Next: Catering Photo Gallery</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
