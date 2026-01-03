# Component API Standards

This document defines the standard prop naming conventions and patterns for all components in the Sticker Snack design system.

## Core Principles

1. **Consistency First** - Similar props should have the same name across all components
2. **React Conventions** - Follow React and HTML standards (e.g., `className`, not `class`)
3. **TypeScript First** - All props should be properly typed
4. **Accessibility** - ARIA props should follow React conventions (`aria-*` as camelCase)
5. **Design Tokens** - Use token-based types (Size, Spacing, etc.) from `types/utils.ts`

## Standard Prop Patterns

### Common Props (All Components)

```typescript
interface BaseComponentProps {
  // Standard HTML attributes
  className?: string;           // Always use className (not class)
  id?: string;                  // Component ID
  'data-testid'?: string;       // Testing identifier
  
  // Accessibility
  'aria-label'?: string;         // Use camelCase for React
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-hidden'?: boolean;
  
  // Children
  children?: React.ReactNode;    // Use ReactNode (not ReactElement)
}
```

### Size Props

**Standard Pattern:** `size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'`

```typescript
// ✅ Good
interface ButtonProps {
  size?: 'sm' | 'md' | 'lg';
}

// ❌ Avoid
interface ButtonProps {
  buttonSize?: 'small' | 'medium' | 'large';
  height?: 'short' | 'tall';
}
```

**Use from:** `types/utils.ts` → `Size` type

### Variant Props

**Standard Pattern:** `variant?: 'default' | 'primary' | 'secondary' | ...`

```typescript
// ✅ Good
interface AlertProps {
  variant?: 'success' | 'error' | 'warning' | 'info';
}

// ❌ Avoid
interface AlertProps {
  type?: 'success' | 'error';
  style?: 'warning' | 'info';
}
```

### Event Handlers

**Standard Pattern:** `on[Event]?: (event: EventType) => void`

```typescript
// ✅ Good
interface ButtonProps {
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  onChange?: (value: string) => void;
  onFocus?: (event: React.FocusEvent<HTMLButtonElement>) => void;
}

// ❌ Avoid
interface ButtonProps {
  handleClick?: () => void;
  clickHandler?: () => void;
  onValueChange?: (value: string) => void; // Use onChange if standard
}
```

### Boolean Props

**Standard Pattern:** Use descriptive boolean names, default to `false`

```typescript
// ✅ Good
interface ModalProps {
  isOpen: boolean;              // Required boolean
  disabled?: boolean;           // Optional boolean
  showBackdrop?: boolean;       // Descriptive name
  closeOnEscape?: boolean;      // Clear intent
}

// ❌ Avoid
interface ModalProps {
  open?: boolean;               // Less clear than isOpen
  backdrop?: boolean;           // Ambiguous
}
```

### Controlled/Uncontrolled Props

**Standard Pattern:** Support both controlled and uncontrolled modes

```typescript
// ✅ Good
interface InputProps {
  value?: string;               // Controlled
  defaultValue?: string;       // Uncontrolled
  onChange: (value: string) => void;
}

// For components with multiple values
interface SelectProps {
  value?: string | string[];    // Controlled
  defaultValue?: string | string[]; // Uncontrolled
  onChange: (value: string | string[]) => void;
}
```

### Styling Props

**Standard Pattern:** Use design tokens, allow className override

```typescript
// ✅ Good
interface CardProps {
  shadow?: 'none' | '1' | '2' | '3' | 'glass';  // Token-based
  padding?: 'none' | 'sm' | 'md' | 'lg';        // Token-based
  className?: string;                            // Override
}

// ❌ Avoid
interface CardProps {
  shadow?: string;              // Too generic
  padding?: number;             // Not token-based
  style?: React.CSSProperties;  // Only if necessary
}
```

### Label/Text Props

**Standard Pattern:** Use descriptive names

```typescript
// ✅ Good
interface FormFieldProps {
  label?: string;
  error?: string;
  helpText?: string;
  placeholder?: string;
}

// ❌ Avoid
interface FormFieldProps {
  title?: string;              // Ambiguous
  message?: string;            // Too generic
  hint?: string;               // Inconsistent
}
```

## Component-Specific Patterns

### Form Components

```typescript
interface FormComponentProps {
  name: string;                // Required for form integration
  value?: ValueType;
  defaultValue?: ValueType;
  onChange: (value: ValueType) => void;
  disabled?: boolean;
  error?: string;
  label?: string;
  helpText?: string;
  required?: boolean;
}
```

### Layout Components

```typescript
interface LayoutComponentProps {
  gap?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  direction?: 'row' | 'column';
  wrap?: boolean;
}
```

### Overlay Components (Modal, Popover, Tooltip)

```typescript
interface OverlayComponentProps {
  isOpen: boolean;            // Required
  onClose: () => void;        // Required
  position?: Position;         // Token-based
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
}
```

## ARIA Props Convention

**React uses camelCase for aria-* attributes:**

```typescript
// ✅ Good
interface ComponentProps {
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-expanded'?: boolean;
  'aria-hidden'?: boolean;
  role?: string;
}

// ❌ Avoid
interface ComponentProps {
  ariaLabel?: string;         // Wrong - React expects aria-label
  ariaLabeledBy?: string;     // Wrong
}
```

## Type Imports

**Use shared types from `types/utils.ts`:**

```typescript
import type { 
  Size, 
  Spacing, 
  BorderRadius, 
  ShadowLevel,
  Orientation,
  ColorVariant 
} from '../../types/utils';
```

## Examples

### ✅ Good Component API

```typescript
import type { Size, ShadowLevel } from '../../types/utils';

export interface ButtonProps {
  children: React.ReactNode;
  size?: Size;
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  'aria-label'?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  size = 'md',
  variant = 'primary',
  disabled = false,
  onClick,
  className = '',
  'aria-label': ariaLabel,
}) => {
  // Implementation
};
```

### ❌ Bad Component API

```typescript
export interface ButtonProps {
  content: React.ReactNode;        // Should be 'children'
  buttonSize?: 'small' | 'large';  // Should use Size type
  type?: 'primary';                // Should be 'variant'
  isDisabled?: boolean;            // Should be 'disabled'
  handleClick?: () => void;        // Should be 'onClick'
  class?: string;                  // Should be 'className'
  ariaLabel?: string;              // Should be 'aria-label'
}
```

## Migration Checklist

When reviewing/updating component APIs:

- [ ] All components use `className` (not `class`)
- [ ] Size props use `Size` type from `types/utils.ts`
- [ ] Variant props are consistent and descriptive
- [ ] Event handlers follow `on[Event]` pattern
- [ ] Boolean props are descriptive (`isOpen`, not `open`)
- [ ] ARIA props use camelCase (`aria-label`, not `ariaLabel`)
- [ ] Form components support controlled/uncontrolled
- [ ] Styling props use design tokens
- [ ] All props have proper TypeScript types
- [ ] JSDoc comments document all props

## References

- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- Design tokens defined in `index.html`
- Shared types in `types/utils.ts`

