import React from 'react';
import { SectionTypography } from './SectionTypography';
import { SectionColors } from './SectionColors';
import { SectionSurface } from './SectionSurface';
import { SectionSpacing } from './SectionSpacing';
import { SectionDepth } from './SectionDepth';
import { SectionBadges } from './SectionBadges';
import { SectionInteractive } from './SectionInteractive';
import { SectionInputs } from './SectionInputs';
import { SectionToggleGroup } from './SectionToggleGroup';
import { SectionWidgets } from './SectionWidgets';
import { SectionCards } from './SectionCards';
import { SectionCollections } from './SectionCollections';
import { SectionBundles } from './SectionBundles';
import { SectionBentoGrid } from './SectionBentoGrid';
import { SectionCardStates } from './SectionCardStates';
import { SectionBranding } from './SectionBranding';
import { SectionLoading } from './SectionLoading';
import { SectionNavigation } from './SectionNavigation';
import { SectionData } from './SectionData';
import { SectionToasts } from './SectionToasts';
import { SectionMedia } from './SectionMedia';
import { SectionLayout } from './SectionLayout';
import { SectionDashboard } from './SectionDashboard';
import { SectionModals } from './SectionModals';
import { StyleGuideNav } from './StyleGuideNav';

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

        <div>
          {/* DESIGN LANGUAGE */}
          <div id="section-01" className="scroll-mt-24 relative mb-32 block"><SectionTypography /></div>
          <div id="section-02" className="scroll-mt-24 relative mb-32 block"><SectionColors /></div>
          <div className="h-32" aria-hidden="true"></div>
          <div id="section-03" className="scroll-mt-24 relative mb-32 block"><SectionBranding /></div>
          <div id="section-04" className="scroll-mt-24 relative isolate mb-32"><SectionSurface /></div>
          <div id="section-05" className="scroll-mt-24 relative isolate mb-32"><SectionSpacing /></div>
          <div id="section-06" className="scroll-mt-24 relative isolate mb-32"><SectionBentoGrid /></div>
          <div id="section-07" className="scroll-mt-24 relative isolate mb-32"><SectionDepth /></div>
          <div id="section-08" className="scroll-mt-24 relative isolate mb-32"><SectionBadges /></div>
          <div id="section-09" className="scroll-mt-24 relative isolate mb-32"><SectionInteractive /></div>
          <div id="section-10" className="scroll-mt-24 relative isolate mb-32"><SectionInputs /></div>

          {/* VISUAL BREAK */}
          <div className="relative py-12 flex items-center justify-center isolate mb-32">
             <div className="absolute w-full h-px bg-gray-100"></div>
             <span className="relative z-10 bg-gray-50 px-4 text-gray-300 font-mono text-[10px] uppercase tracking-widest">Component System</span>
          </div>

          {/* COMPONENT SYSTEM */}
          <div id="section-11" className="scroll-mt-24 relative isolate mb-32"><SectionToggleGroup /></div>
          <div id="section-12" className="scroll-mt-24 relative isolate mb-32"><SectionWidgets /></div>
          <div id="section-13" className="scroll-mt-24 relative isolate mb-32"><SectionCards /></div>
          <div id="section-14" className="scroll-mt-24 relative isolate mb-32"><SectionCollections /></div>
          <div id="section-15" className="scroll-mt-24 relative isolate mb-32"><SectionBundles /></div>
          <div id="section-16" className="scroll-mt-24 relative isolate mb-32"><SectionCardStates /></div>
          <div id="section-17" className="scroll-mt-24 relative isolate mb-32"><SectionModals /></div>
          <div id="section-18" className="scroll-mt-24 relative isolate mb-32"><SectionLoading /></div>
          <div id="section-19" className="scroll-mt-24 relative isolate mb-32"><SectionNavigation /></div>
          <div id="section-20" className="scroll-mt-24 relative isolate mb-32"><SectionData /></div>
          <div id="section-21" className="scroll-mt-24 relative isolate mb-32"><SectionToasts /></div>
          <div id="section-22" className="scroll-mt-24 relative isolate mb-32"><SectionMedia /></div>
          <div id="section-23" className="scroll-mt-24 relative isolate mb-32"><SectionLayout /></div>
          <div id="section-24" className="scroll-mt-24 relative isolate"><SectionDashboard /></div>
        </div>
      </div>
    </div>
  );
};