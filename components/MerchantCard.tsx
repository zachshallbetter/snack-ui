import React from 'react';
import { Surface } from './ui/Surface';
import { IconButton } from './IconButton';
import { Icon } from './ui/Icon';
import { HeadingXS } from './ui/Typography';

interface MerchantCardProps {
  name: string;
  category: string;
  rating: number;
  isOpen?: boolean;
  image?: string; // Emoji or URL
  onVisit?: () => void;
  className?: string;
}

export const MerchantCard: React.FC<MerchantCardProps> = ({
  name,
  category,
  rating,
  isOpen = true,
  image = '🏪',
  onVisit,
  className = ''
}) => {
  return (
    <Surface
      variant="default"
      shadow="1"
      padding="p-0"
      className={`group ${className}`}
    >
        <div className="flex items-center gap-4 p-4">
            <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center text-2xl shadow-sm shrink-0 group-hover:scale-105 transition-transform">
                {image}
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                    <HeadingXS className="truncate text-sm">{name}</HeadingXS>
                    {onVisit && (
                        <IconButton
                            icon="fa-arrow-right"
                            size="sm"
                            variant="ghost"
                            onClick={onVisit}
                            className="w-6 h-6 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-[var(--primary)]"
                            ariaLabel="Visit merchant"
                        />
                    )}
                </div>
                <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-wide text-gray-400">
                    <span className={isOpen ? 'text-emerald-500' : 'text-red-400'}>
                        <Icon name="fa-clock" size="xs" className="mr-1" aria-hidden="true" />
                        {isOpen ? 'Open Now' : 'Closed'}
                    </span>
                    <span className="w-px h-2 bg-gray-200"></span>
                    <span className="flex items-center text-amber-500">
                        <Icon name="fa-star" size="xs" className="mr-1" aria-hidden="true" />
                        {rating}
                    </span>
                    <span className="w-px h-2 bg-gray-200"></span>
                    <span>{category}</span>
                </div>
            </div>
        </div>
    </Surface>
  );
};