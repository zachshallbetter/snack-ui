import React from 'react';
import { RippleButton } from './RippleButton';
import { Label } from './Typography';

export interface PaymentMethod {
  id: string;
  label: string;
  icon: string; // font awesome class or similar
  color?: string; // bg color class for active state override
}

interface PaymentSelectorProps {
  methods: PaymentMethod[];
  selectedId: string;
  onChange: (id: string) => void;
  label?: string;
  className?: string;
}

export const PaymentSelector: React.FC<PaymentSelectorProps> = ({
  methods,
  selectedId,
  onChange,
  label,
  className = ''
}) => {
  return (
    <div data-component="payment-selector" className={`space-y-2 ${className}`}>
      {label && (
        <Label className="block pl-4 mb-2">
            {label}
        </Label>
      )}
      
      <div className="flex gap-2">
        {methods.map((method) => {
            const isSelected = selectedId === method.id;
            
            // Custom brand styles for known types
            let activeClass = 'bg-gray-900 text-white shadow-md transform scale-[1.02]';
            if (isSelected) {
                if (method.id === 'paypal') activeClass = 'bg-[#0070BA] text-white shadow-md';
                if (method.id === 'apple') activeClass = 'bg-black text-white shadow-md';
                if (method.id === 'google') activeClass = 'bg-white text-gray-900 shadow-md ring-1 ring-black/5';
            }

            return (
                <RippleButton 
                    key={method.id}
                    onClick={() => onChange(method.id)}
                    className={`flex-1 py-3 rounded-xl flex flex-col items-center justify-center gap-1 transition-all duration-300
                        ${isSelected 
                            ? activeClass 
                            : 'bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-gray-600 hover:translate-y-[-1px]'
                        }
                    `}
                >
                    <i className={`${method.icon} ${method.id === 'google' && isSelected ? 'text-blue-500' : ''}`}></i>
                    <span className="text-[9px] font-bold uppercase tracking-wide scale-90">{method.label}</span>
                </RippleButton>
            );
        })}
      </div>
    </div>
  );
};