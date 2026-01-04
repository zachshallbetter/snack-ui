import React from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { SubsectionHeader, UsageRule } from './StyleGuideUtils';
import { BarChart } from '../../components/BarChart';
import { ProgressBar } from '../../components/ProgressBar';
import { CtaBlock } from '../../components/CtaBlock';
import { SettingsPanel } from '../../components/SettingsPanel';

export const SectionDashboard: React.FC = () => {
  const chartData = [40, 25, 55, 30, 85, 20, 15, 12, 18];
  const chartLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
  
  return (
    <section>
        <StyleGuideHeader number="21" title="Information & Structure" />

        <div className="grid grid-cols-1 gap-16">
            
            {/* ROW 1: METRICS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div>
                    <SubsectionHeader title="Data Visualization" icon="fa-chart-bar" />
                    
                    <div className="bg-gray-50 rounded-[var(--radius-xl)] p-8 border border-gray-100 shadow-sm mb-8">
                        <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
                            <BarChart 
                                data={chartData} 
                                labels={chartLabels}
                                className="mb-2"
                            />
                        </div>
                    </div>
                    
                    <UsageRule 
                        title="Organic Bars" 
                        rule="Bars use rounded caps and spring-based heights. Active items are highlighted with color or dots to guide focus."
                    />
                </div>

                <div>
                    <SubsectionHeader title="Progress Indicators" icon="fa-spinner" />
                    
                    <div className="space-y-6 mb-8">
                        <ProgressBar 
                            label="Print Quota" 
                            badge="PRO" 
                            value={8450} 
                            max={10000} 
                            units="pts"
                            description={<><span className="text-gray-900 font-bold">1,550 pts</span> remaining this month</>}
                        />
                    </div>

                    <UsageRule 
                        title="Contextual Labels" 
                        rule="Progress bars include clear labels for limits and remaining values. Use badges for account status context."
                        variant="blue"
                    />
                </div>
            </div>

            {/* ROW 2: COMPLEX FORMS */}
            <div>
                <SubsectionHeader title="Complex Configuration" icon="fa-cogs" />
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-start">
                    <div className="bg-gray-50 rounded-[var(--radius-2xl)] p-4 md:p-8 border border-gray-100">
                        <SettingsPanel />
                    </div>
                    
                    <div className="space-y-6">
                        <UsageRule 
                            title="Row Ecology" 
                            rule="Settings forms are built with consistent rows: [Icon + Label] on the left, [Control] on the right. This scan pattern reduces cognitive load."
                        />
                        <UsageRule 
                            title="Inline Inputs" 
                            rule="Inputs within settings panels remove their borders and blend into the row to reduce visual noise."
                            variant="pink"
                        />
                    </div>
                </div>
            </div>

            {/* ROW 3: MARKETING */}
            <div>
                <SubsectionHeader title="Hero & CTA" icon="fa-bullhorn" />
                <div className="bg-white rounded-[var(--radius-2xl)] border border-gray-100 overflow-hidden shadow-lg mb-8">
                    <CtaBlock />
                </div>
            </div>

        </div>
    </section>
  );
};