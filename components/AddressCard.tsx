import React from 'react';
import { Block } from './Block';

import { HeadingXS, Caption } from './ui/Typography';
import { Icon } from './ui/Icon';

interface AddressCardProps {
  type: 'home' | 'work' | 'other';
  label?: string;
  address: string;
  isDefault?: boolean;
  onEdit?: () => void;
  className?: string;
}

export const AddressCard: React.FC<AddressCardProps> = ({
  type,
  label,
  address,
  isDefault = false,
  onEdit,
  className = ''
}) => {
  const icons = {
    home: 'fa-home',
    work: 'fa-briefcase',
    other: 'fa-map-marker-alt'
  };

  return (
    <Block padding="p-0" className={`group ${className}`} data-component="address-card">
        <div className="flex items-start gap-4 p-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm shadow-sm shrink-0 transition-colors ${isDefault ? 'bg-blue-50 text-blue-500' : 'bg-gray-50 text-gray-400'}`}>
                <Icon name={icons[type]} size="sm" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0 pt-0.5">
                <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                        <HeadingXS className="uppercase tracking-wide text-xs">{label || type}</HeadingXS>
                        {isDefault && <span className="text-[8px] font-bold bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded uppercase tracking-wider">Default</span>}
                    </div>
                    {onEdit && (
                        <button onClick={onEdit} className="w-6 h-6 rounded-full bg-white hover:bg-gray-50 text-gray-300 hover:text-gray-900 border border-gray-100 flex items-center justify-center">
                            <Icon name="fa-pencil-alt" size="xs" aria-hidden="true" />
                        </button>
                    )}
                </div>
                <Caption className="pr-4">{address}</Caption>
            </div>
        </div>
    </Block>
  );
};