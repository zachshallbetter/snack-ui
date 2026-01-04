import React, { useState } from 'react';
import { Block } from './Block';
import { HeadingL, Lead, Label } from './ui/Typography';
import { Icon } from './ui/Icon';
import { BlobInput } from './BlobInput';


interface CtaBlockProps {
  badge?: string;
  title?: string;
  description?: string;
  placeholder?: string;
  buttonText?: string;
  avatarImage?: string;
  className?: string;
}

export const CtaBlock: React.FC<CtaBlockProps> = ({
  badge = "New Collection Dropping Soon",
  title = "Stick with the best.",
  description = "Get exclusive, high-quality vinyl stickers delivered to your door. Waterproof, scratch-resistant, and 100% gooey.",
  placeholder = "creator@studio.com",
  buttonText = "Join the Club",
  avatarImage,
  className = ""
}) => {
  const [email, setEmail] = useState('');

  return (
    <Block padding="p-12" className={`text-center items-center !shadow-none ${className}`}>
        <div className="flex items-center justify-center gap-2 mb-6 animate-fadeInUp">
            <div className="w-2 h-2 rounded-full bg-orange-300"></div>
            <Label className="text-gray-900 normal-case tracking-normal font-bold text-xs">{badge}</Label>
        </div>

        <HeadingL className="mb-6 max-w-2xl mx-auto leading-tight md:text-5xl">{title}</HeadingL>
        
        <Lead className="max-w-2xl mx-auto mb-10 text-gray-500 md:text-lg">{description}</Lead>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-lg mx-auto mb-8">
            <div className="w-full sm:flex-1">
                <BlobInput 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                    placeholder={placeholder}
                    className="bg-gray-100 border-none pl-6"
                    containerClassName="shadow-none"
                />
            </div>
            <button className="w-full sm:w-auto px-8 py-4 bg-black text-white rounded-[1.2rem] font-bold text-sm shadow-xl hover:scale-105 active:scale-95 transition-all">
                {buttonText}
            </button>
        </div>

        <div className="flex items-center justify-center gap-3 bg-gray-100/50 p-2 pr-6 rounded-full border border-gray-100">
            {avatarImage ? (
                <img src={avatarImage} alt="Avatar" className="w-8 h-8 rounded-full bg-gray-300 grayscale" />
            ) : (
                <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-500 text-xs">
                    <Icon name="fa-user" size="xs" aria-hidden="true" />
                </div>
            )}
            <span className="text-xs text-gray-400 font-medium">No spam. Unsubscribe whenever.</span>
        </div>
    </Block>
  );
};