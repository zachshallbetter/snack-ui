import React, { useEffect, useState } from 'react';
import { Icon } from '../../components/ui/Icon';
import { Button } from '../../components/ui/Button';


const DESIGN_SYSTEM = [
  { id: 'section-01', label: 'Typography', number: '01' },
  { id: 'section-02', label: 'Color Palette', number: '02' },
  { id: 'section-03', label: 'Logo & Branding', number: '03' },
  { id: 'section-04', label: 'Surface', number: '04' },
  { id: 'section-05', label: 'Spacing', number: '05' },
  { id: 'section-06', label: 'Bento Grid', number: '06' },
  { id: 'section-07', label: 'Depth System', number: '07' },
  { id: 'section-08', label: 'Badges', number: '08' },
  { id: 'section-09', label: 'Interactive', number: '09' },
  { id: 'section-10', label: 'Input Ecology', number: '10' },
];

const COMPONENT_SYSTEM = [
  { id: 'section-11', label: 'Toggle Groups', number: '11' },
  { id: 'section-12', label: 'Rich Widgets', number: '12' },
  { id: 'section-13', label: 'Cards', number: '13' },
  { id: 'section-14', label: 'Collections', number: '14' },
  { id: 'section-15', label: 'Bundles', number: '15' },
  { id: 'section-16', label: 'Card States', number: '16' },
  { id: 'section-17', label: 'Modals', number: '17' },
  { id: 'section-18', label: 'Loading', number: '18' },
  { id: 'section-19', label: 'Navigation', number: '19' },
  { id: 'section-20', label: 'Data Display', number: '20' },
  { id: 'section-21', label: 'Notifications', number: '21' },
  { id: 'section-22', label: 'Media', number: '22' },
  { id: 'section-23', label: 'Layout & Headers', number: '23' },
  { id: 'section-24', label: 'Dashboard', number: '24' },
];

const ALL_SECTIONS = [...DESIGN_SYSTEM, ...COMPONENT_SYSTEM];

// Extracted NavItem to fix prop typing issues with 'key' and performance
interface NavItemProps {
    section: { id: string; label: string; number: string; };
    activeSection: string;
    onScroll: (id: string) => void;
}

const NavItem: React.FC<NavItemProps> = ({ section, activeSection, onScroll }) => (
    <li>
        <button 
            onClick={() => onScroll(section.id)}
            className={`group flex items-center w-full text-left py-2 px-3 rounded-lg transition-all duration-300 border border-transparent
                ${activeSection === section.id 
                    ? 'bg-white shadow-sm border-gray-100 translate-x-1' 
                    : 'hover:bg-white/60 hover:translate-x-1'}`
            }
        >
            <span className={`text-[9px] font-mono mr-3 transition-colors duration-300 w-6 text-right ${activeSection === section.id ? 'text-[var(--primary)] font-bold scale-110' : 'text-gray-300 group-hover:text-gray-400'}`}>
                {section.number}
            </span>
            <span className={`text-xs font-bold transition-colors duration-300 ${activeSection === section.id ? 'text-gray-900' : 'text-gray-500 group-hover:text-gray-700'}`}>
                {section.label}
            </span>
            {activeSection === section.id && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[var(--primary)] animate-pulse"></div>
            )}
        </button>
    </li>
);

export const StyleGuideNav: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('section-01');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-10% 0px -70% 0px' } 
    );

    ALL_SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <nav data-component="styleguide-nav" className="sticky top-8 w-64 pr-4 max-h-[calc(100vh-6rem)] overflow-y-auto no-scrollbar hidden lg:block shrink-0">
          
          {/* DESIGN LANGUAGE GROUP */}
          <div className="mb-6 pl-3">
              <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                  <Icon name="fa-layer-group" size="xs" className="text-[var(--primary)]" aria-hidden="true" /> Design Language
              </h2>
              <div className="h-0.5 w-8 bg-[var(--primary)] rounded-full opacity-50 mb-4"></div>
              <ul className="space-y-1 relative">
                  {/* Connecting Line */}
                  <div className="absolute left-[1.65rem] top-2 bottom-2 w-px bg-gray-200 -z-10 opacity-50"></div>
                  {DESIGN_SYSTEM.map((section) => (
                      <NavItem 
                        key={section.id} 
                        section={section} 
                        activeSection={activeSection} 
                        onScroll={scrollTo} 
                      />
                  ))}
              </ul>
          </div>

          {/* COMPONENT SYSTEM GROUP */}
          <div className="mb-6 pl-3 mt-12">
              <h2 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 flex items-center gap-2">
                  <Icon name="fa-cubes" size="xs" className="text-blue-400" aria-hidden="true" /> Component System
              </h2>
              <div className="h-0.5 w-8 bg-blue-400 rounded-full opacity-50 mb-4"></div>
              <ul className="space-y-1 relative">
                  {/* Connecting Line */}
                  <div className="absolute left-[1.65rem] top-2 bottom-2 w-px bg-gray-200 -z-10 opacity-50"></div>
                  {COMPONENT_SYSTEM.map((section) => (
                      <NavItem 
                        key={section.id} 
                        section={section} 
                        activeSection={activeSection} 
                        onScroll={scrollTo} 
                      />
                  ))}
              </ul>
          </div>
      </nav>

      {/* MOBILE FLOATING ACTION BUTTON & MENU */}
      <div className="lg:hidden pointer-events-none fixed inset-0 z-50 overflow-hidden">
          
          {/* FAB - Clickable area */}
          <div className="absolute bottom-6 right-6 pointer-events-auto">
             <Button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                icon={mobileMenuOpen ? 'fa-times' : 'fa-bars'}
                size="lg"
                variant="default"
                className={`w-14 h-14 rounded-[var(--radius-md)] bg-gray-900 text-white shadow-2xl border border-white/20 transition-all duration-300 ${mobileMenuOpen ? 'rotate-90 bg-[var(--primary)] shadow-pink-500/30' : ''}`}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
             />
          </div>

          {/* DRAWER CONTENT */}
          <div 
            className={`
                absolute bottom-24 right-6 w-64 bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] 
                border border-white/50 p-6 max-h-[60vh] overflow-y-auto pointer-events-auto
                transition-all duration-400 cubic-bezier(0.16, 1, 0.3, 1) origin-bottom-right
                ${mobileMenuOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-75 opacity-0 translate-y-10 pointer-events-none'}
            `}
          >
              <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4 border-b border-gray-100 pb-2">Jump to Section</h3>
              <ul className="space-y-1">
                 {ALL_SECTIONS.map(s => (
                     <li key={s.id}>
                         <button 
                            onClick={() => scrollTo(s.id)} 
                            className={`w-full text-left py-2 px-3 rounded-lg flex items-center gap-3 transition-colors ${activeSection === s.id ? 'bg-gray-100 text-gray-900' : 'text-gray-500 active:bg-gray-50'}`}
                         >
                            <span className="text-[9px] font-mono text-gray-400 bg-gray-50 px-1.5 rounded">{s.number}</span>
                            <span className={`text-xs font-bold ${activeSection === s.id ? 'text-[var(--primary)]' : ''}`}>{s.label}</span>
                         </button>
                     </li>
                 ))}
             </ul>
          </div>
          
          {/* Backdrop */}
          <div 
            onClick={() => setMobileMenuOpen(false)}
            className={`absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-300 -z-10 pointer-events-auto ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          />
      </div>
    </>
  );
};