import React from 'react';
import { SectionTypography } from '../components/styleguide/SectionTypography';
import { SectionColors } from '../components/styleguide/SectionColors';
import { SectionSurface } from '../components/styleguide/SectionSurface';
import { SectionSpacing } from '../components/styleguide/SectionSpacing';
import { SectionDepth } from '../components/styleguide/SectionDepth';
import { SectionBadges } from '../components/styleguide/SectionBadges';
import { SectionInteractive } from '../components/styleguide/SectionInteractive';
import { SectionInputs } from '../components/styleguide/SectionInputs';
import { SectionToggleGroup } from '../components/styleguide/SectionToggleGroup';
import { SectionWidgets } from '../components/styleguide/SectionWidgets';
import { SectionCards } from '../components/styleguide/SectionCards';
import { SectionCollections } from '../components/styleguide/SectionCollections';
import { SectionBundles } from '../components/styleguide/SectionBundles';
import { SectionBentoGrid } from '../components/styleguide/SectionBentoGrid';
import { SectionCardStates } from '../components/styleguide/SectionCardStates';
import { SectionBranding } from '../components/styleguide/SectionBranding';
import { SectionLoading } from '../components/styleguide/SectionLoading';
import { SectionNavigation } from '../components/styleguide/SectionNavigation';
import { SectionData } from '../components/styleguide/SectionData';
import { SectionToasts } from '../components/styleguide/SectionToasts';
import { SectionMedia } from '../components/styleguide/SectionMedia';
import { SectionLayout } from '../components/styleguide/SectionLayout';
import { SectionDashboard } from '../components/styleguide/SectionDashboard';
import { SectionModals } from '../components/styleguide/SectionModals';
import { StyleGuideNav } from '../components/styleguide/StyleGuideNav';

export const StyleGuidePage: React.FC = () => {
  return (
    <div className="w-full pb-20 animate-fadeInUp flex gap-8 xl:gap-16">
      {/* Fixed Navigation Sidebar */}
      <StyleGuideNav />

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 max-w-7xl">
        <header className="mb-16 border-b border-gray-200 pb-8 pt-2">
          <div className="inline-block px-3 py-1 rounded-full bg-pink-50 text-[var(--primary)] text-[10px] font-black uppercase tracking-widest mb-4 border border-pink-100">
             V2.4.0
          </div>
          <h1 className="text-5xl font-black text-gray-900 mb-4 tracking-tight">Design System</h1>
          <p className="text-gray-500 font-medium text-lg max-w-2xl leading-relaxed">
             The official component library and visual language for Sticker Snack. Built on React and Tailwind, designed for delight.
          </p>
        </header>

        <div className="space-y-32">
          {/* DESIGN LANGUAGE */}
          <div id="section-01" className="scroll-mt-24"><SectionTypography /></div>
          <div id="section-02" className="scroll-mt-24"><SectionColors /></div>
          <div id="section-03" className="scroll-mt-24"><SectionBranding /></div>
          <div id="section-04" className="scroll-mt-24"><SectionSurface /></div>
          <div id="section-05" className="scroll-mt-24"><SectionSpacing /></div>
          <div id="section-06" className="scroll-mt-24"><SectionBentoGrid /></div>
          <div id="section-07" className="scroll-mt-24"><SectionDepth /></div>
          <div id="section-08" className="scroll-mt-24"><SectionBadges /></div>
          <div id="section-09" className="scroll-mt-24"><SectionInteractive /></div>
          <div id="section-10" className="scroll-mt-24"><SectionInputs /></div>

          {/* VISUAL BREAK */}
          <div className="relative py-12 flex items-center justify-center">
             <div className="absolute w-full h-px bg-gray-100"></div>
             <span className="relative z-10 bg-gray-50 px-4 text-gray-300 font-mono text-[10px] uppercase tracking-widest">Component System</span>
          </div>

          {/* COMPONENT SYSTEM */}
          <div id="section-11" className="scroll-mt-24"><SectionToggleGroup /></div>
          <div id="section-12" className="scroll-mt-24"><SectionWidgets /></div>
          <div id="section-13" className="scroll-mt-24"><SectionCards /></div>
          <div id="section-14" className="scroll-mt-24"><SectionCollections /></div>
          <div id="section-15" className="scroll-mt-24"><SectionBundles /></div>
          <div id="section-16" className="scroll-mt-24"><SectionCardStates /></div>
          <div id="section-17" className="scroll-mt-24"><SectionModals /></div>
          <div id="section-18" className="scroll-mt-24"><SectionLoading /></div>
          <div id="section-19" className="scroll-mt-24"><SectionNavigation /></div>
          <div id="section-20" className="scroll-mt-24"><SectionData /></div>
          <div id="section-21" className="scroll-mt-24"><SectionToasts /></div>
          <div id="section-22" className="scroll-mt-24"><SectionMedia /></div>
          <div id="section-23" className="scroll-mt-24"><SectionLayout /></div>
          <div id="section-24" className="scroll-mt-24"><SectionDashboard /></div>
        </div>
      </div>
    </div>
  );
};