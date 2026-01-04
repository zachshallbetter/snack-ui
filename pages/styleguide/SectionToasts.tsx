import React, { useState } from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { Toast, ToastType } from '../../components/Toast';
import { TextureOverlay } from '../../components/TextureOverlay';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { IconButton } from '../../components/IconButton';

export const SectionToasts: React.FC = () => {
  const [toasts, setToasts] = useState<Array<{id: number, type: ToastType, title: string, message: string}>>([
      { id: 1, type: 'success', title: 'Welcome', message: 'System initialized.' }
  ]);

  const addToast = (type: ToastType) => {
      const id = Date.now();
      const newToast = {
          id,
          type,
          title: type === 'success' ? 'Action Complete' : type === 'error' ? 'System Error' : 'Did you know?',
          message: type === 'success' ? 'Your changes have been saved.' : type === 'error' ? 'Connection to server failed.' : 'Here is some useful information.'
      };
      setToasts(prev => [newToast, ...prev].slice(0, 3)); // Keep max 3
  };

  return (
  <section>
    <StyleGuideHeader number="18" title="Notification System" />
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
            <SubsectionHeader title="Toast Playground" icon="fa-bell" />
            
            <div className="bg-gray-100 rounded-[var(--radius-2xl)] p-8 border border-gray-200 relative overflow-hidden h-[400px] flex flex-col mb-6">
                <div className="absolute inset-0 opacity-10 pointer-events-none"><TextureOverlay type="grid" /></div>
                
                {/* Simulated Screen Area */}
                <div className="flex-1 relative">
                    <div className="absolute bottom-0 right-0 flex flex-col gap-4 w-full max-w-sm items-end pointer-events-none">
                        {toasts.map((t, i) => (
                            <div key={t.id} className="animate-fadeInUp" style={{ animationDelay: `${i * 100}ms` }}>
                                <Toast type={t.type} title={t.title} message={t.message} className="shadow-2xl" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Triggers */}
                <div className="mt-8 flex gap-3 justify-center relative z-10 bg-white/50 backdrop-blur p-2 rounded-2xl border border-white/50 w-fit mx-auto">
                    <IconButton icon="fa-check" variant="success" onClick={() => addToast('success')} ariaLabel="Add success toast" />
                    <IconButton icon="fa-info" variant="info" onClick={() => addToast('info')} ariaLabel="Add info toast" />
                    <IconButton icon="fa-exclamation" variant="error" onClick={() => addToast('error')} ariaLabel="Add error toast" />
                </div>
            </div>
        </div>

        <div>
            <SubsectionHeader title="Behavior & Placement" />
            <div className="space-y-6">
                <UsageRule 
                    title="Stacking Context" 
                    rule="Toasts appear from the bottom-right corner. Newest notifications push older ones up. We cap visibility at 3 items to prevent visual flooding."
                />
                <UsageRule 
                    title="Timing" 
                    rule="Auto-dismiss after 4000ms. If the user hovers, the timer pauses. Errors require manual dismissal in critical flows."
                />
                <UsageRule 
                    title="Visual Language" 
                    rule="Toasts use a heavy shadow (Level 3 Depth) to float above all other content. Success toasts use the Dark theme for high contrast against the typically light UI."
                    variant="pink"
                />
            </div>
        </div>
    </div>
  </section>
  );
};