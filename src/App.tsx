/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { useState } from 'react';
import GallerySection from './components/GallerySection';
import Header from './components/Header';
import Hero from './components/Hero';
import LocationFooter from './components/LocationFooter';
import MenuSection from './components/MenuSection';
import WhatsAppEnquirySection from './components/WhatsAppEnquirySection';
import { MenuCategory } from './data/cateringData';

export type SectionId = 'top' | 'menu' | 'gallery' | 'whatsapp-enquiry' | 'location';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'All'>('All');
  const [sectionVisitCounts, setSectionVisitCounts] = useState<Record<SectionId, number>>({
    top: 0,
    menu: 0,
    gallery: 0,
    'whatsapp-enquiry': 0,
    location: 0,
  });

  const navigateToSection = (id: SectionId) => {
    setSectionVisitCounts((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 0) + 1,
    }));

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategoryFromGallery = (category: MenuCategory) => {
    setActiveCategory(category);
    navigateToSection('menu');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FFFDF5] text-[#141715]">
        <Header onNavigateSection={navigateToSection} />

        <main className="flex-1 overflow-x-clip">
          <Hero
            visitKey={sectionVisitCounts.top}
            onExploreMenu={() => navigateToSection('menu')}
            onJumpToEnquiry={() => navigateToSection('whatsapp-enquiry')}
          />

          <MenuSection
            visitKey={sectionVisitCounts.menu}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onNextSection={() => navigateToSection('gallery')}
          />

          <GallerySection
            visitKey={sectionVisitCounts.gallery}
            onSelectCategoryForMenu={handleSelectCategoryFromGallery}
            onNextSection={() => navigateToSection('whatsapp-enquiry')}
          />

          <WhatsAppEnquirySection
            visitKey={sectionVisitCounts['whatsapp-enquiry']}
            onNextSection={() => navigateToSection('location')}
          />
        </main>

        <LocationFooter
          visitKey={sectionVisitCounts.location}
          onBackToTop={() => navigateToSection('top')}
        />
      </div>
    </MotionConfig>
  );
}
