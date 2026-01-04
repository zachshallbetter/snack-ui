import React, { useMemo } from 'react';
import { Label } from './ui/Typography';
import { ToggleGroup } from './ToggleGroup';
import { Icon } from './ui/Icon';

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
  // Determine blob color based on selected method
  const blobColor = useMemo(() => {
    const selected = methods.find(m => m.id === selectedId);
    if (!selected) return undefined;
    
    // Brand-specific colors
    if (selected.id === 'paypal') return 'bg-[#0070BA]';
    if (selected.id === 'apple') return 'bg-black';
    if (selected.id === 'google') return 'bg-white';
    if (selected.color) return selected.color;
    
    return 'bg-gray-900'; // Default
  }, [selectedId, methods]);

  // Convert methods to ToggleGroup options
  const options = useMemo(() => {
    return methods.map(method => ({
      value: method.id,
      label: (
        <div className="flex flex-col items-center justify-center gap-1">
          <Icon name={method.icon} size="md" className={method.id === 'google' && selectedId === method.id ? 'text-blue-500' : ''} aria-hidden="true" />
          <span className="text-[9px] font-bold uppercase tracking-wide scale-90">{method.label}</span>
        </div>
      )
    }));
  }, [methods, selectedId]);

  return (
    <div data-component="payment-selector" className={`space-y-2 ${className}`}>
      <ToggleGroup
        label={label}
        options={options}
        value={selectedId}
        onChange={onChange}
        variant="light"
        blobColor={blobColor}
        size="md"
      />
    </div>
  );
};