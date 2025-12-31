import React from 'react';
import { StyleGuideHeader } from './StyleGuideHeader';
import { ShapeLogic } from './ShapeLogic';
import { TextureOverview, TextureDeepDive } from './TextureLogic';

export const SectionSurface: React.FC = () => (
  <section>
      <StyleGuideHeader number="04" title="Foundation: Surface" />
      
      {/* Top Row: Definition */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <ShapeLogic />
            <TextureOverview />
      </div>

      {/* Bottom Row: Advanced */}
      <TextureDeepDive />
  </section>
);