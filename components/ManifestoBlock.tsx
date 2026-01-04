
import React from 'react';
import { Block } from './Block';
import { HeadingL, Body, Label } from './ui/Typography';
import { Icon } from './ui/Icon';

interface ManifestoBlockProps {
    className?: string;
}

export const ManifestoBlock: React.FC<ManifestoBlockProps> = ({ className = '' }) => {
  return (
    <div className={`w-full animate-fadeInUp ${className}`}>
        <Block padding="p-8 md:p-12" className="relative overflow-hidden h-full justify-between">
            <div>
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center text-[var(--primary)] text-sm shadow-sm">
                        <Icon name="fa-heart" size="sm" aria-hidden="true" />
                    </div>
                    <Label className="text-gray-400 tracking-widest text-[10px]">Our Philosophy</Label>
                </div>

                <HeadingL className="mb-6 tracking-tight text-3xl md:text-5xl">The Sticker Manifesto</HeadingL>

                <div className="space-y-8 max-w-3xl">
                    <Body className="text-lg md:text-xl text-gray-600 leading-relaxed">
                        Stickers are not just adhesive paper. They are <span className="font-bold text-[var(--primary)] border-b-2 border-pink-200">personal expression</span> made tangible. We believe in:
                    </Body>

                    <ul className="space-y-4">
                        <li className="flex gap-4 items-start">
                            <span className="font-black text-gray-300 text-xl leading-none mt-1">•</span>
                            <Body className="text-base">
                                <strong className="text-gray-900 font-bold block mb-1">Quality over quantity</strong>
                                One perfect sticker beats a sheet of mediocrity.
                            </Body>
                        </li>
                        <li className="flex gap-4 items-start">
                            <span className="font-black text-gray-300 text-xl leading-none mt-1">•</span>
                            <Body className="text-base">
                                <strong className="text-gray-900 font-bold block mb-1">Tactile delight</strong>
                                The peel feel matters as much as the look.
                            </Body>
                        </li>
                        <li className="flex gap-4 items-start">
                            <span className="font-black text-gray-300 text-xl leading-none mt-1">•</span>
                            <Body className="text-base">
                                <strong className="text-gray-900 font-bold block mb-1">Vibrant color</strong>
                                We print in high-gamut CMYK+.
                            </Body>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="mt-12 relative pl-6 py-2">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-[var(--primary)] rounded-full"></div>
                <div className="absolute inset-0 bg-pink-50 opacity-50 rounded-r-xl -z-10"></div>
                <p className="font-serif italic text-lg md:text-xl text-gray-800 leading-relaxed">
                    "A sticker without a good peel is just a frustrated piece of paper."
                </p>
            </div>
        </Block>
    </div>
  );
};
