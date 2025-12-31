import React from 'react';
import { Block } from './Block';
import { RippleButton } from './RippleButton';
import { HeadingXS, Label } from './Typography';

interface AccountCardProps {
  name: string;
  badge?: string;
  initials: string;
  avatarColor?: string;
  status?: 'online' | 'offline' | 'busy';
  onSettings?: () => void;
  className?: string;
}

export const AccountCard: React.FC<AccountCardProps> = ({ 
  name, 
  badge = 'Member', 
  initials, 
  avatarColor = 'bg-gray-900', 
  status = 'online',
  onSettings,
  className = ''
}) => {
  const statusColors = {
    online: 'bg-green-400',
    offline: 'bg-gray-300',
    busy: 'bg-red-400'
  };

  return (
    <Block padding="p-4" className={`flex items-center gap-4 !shadow-none ${className}`} data-component="account-card">
        <div className={`w-12 h-12 rounded-full ${avatarColor} text-white flex items-center justify-center text-lg font-bold shadow-lg relative shrink-0`}>
            <span>{initials}</span>
            <div className={`absolute bottom-0 right-0 w-3.5 h-3.5 ${statusColors[status]} border-2 border-white rounded-full`}></div>
        </div>
        <div className="flex-1 min-w-0">
            <HeadingXS className="truncate mb-0.5">{name}</HeadingXS>
            <Label>{badge}</Label>
        </div>
        {onSettings && (
            <RippleButton 
                onClick={onSettings}
                className="w-8 h-8 rounded-full bg-gray-50 text-gray-400 hover:text-gray-900 hover:bg-gray-100 flex items-center justify-center transition-colors"
            >
                <i className="fas fa-cog text-xs"></i>
            </RippleButton>
        )}
    </Block>
  );
};