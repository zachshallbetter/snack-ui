# UI Primitives API Documentation

Complete API reference for all UI primitives in `components/ui/`.

## Table of Contents

- [Button](#button)
- [Badge](#badge)
- [Icon](#icon)
- [Toggle](#toggle)
- [Input](#input)
- [Checkbox](#checkbox)
- [Radio](#radio)
- [Typography](#typography)
- [Shared Types](#shared-types)

---

## Button

Unified button component supporting text-only, icon-only, and icon+text modes.

### Import

```tsx
import { Button } from './ui/Button';
import { Button, type ButtonProps } from './ui';
```

### Props

```tsx
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PrimitiveVariant;      // 'default' | 'primary' | 'success' | 'info' | 'warning' | 'error' | 'ghost' | 'neutral' | 'brand'
  size?: PrimitiveSize;            // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  icon?: string;                   // FontAwesome icon name (e.g., 'fa-heart')
  iconPosition?: 'left' | 'right'; // Icon position relative to text
  fullWidth?: boolean;             // Make button full width
  loading?: boolean;                // Show loading state
  loadingText?: string;             // Text to show while loading
  children?: React.ReactNode;       // Button content
}
```

### Variants

- `default` - White background with gray border
- `primary` - Primary brand color background
- `success` - Dark gray background (used for success states)
- `info` - Blue background
- `warning` - Orange background
- `error` - Red background
- `ghost` - Transparent background
- `neutral` - Gray background
- `brand` - Alias for primary

### Sizes

- `xs` - Extra small (px-2 py-1 text-[8px])
- `sm` - Small (px-3 py-1.5 text-[9px])
- `md` - Medium (px-4 py-2 text-[10px] or w-10 h-10 for icon-only)
- `lg` - Large (px-6 py-3 text-xs or w-12 h-12 for icon-only)
- `xl` - Extra large (px-8 py-4 text-sm or w-16 h-16 for icon-only)

### Examples

```tsx
// Text button
<Button variant="primary" size="md">Click Me</Button>

// Icon-only button
<Button icon="fa-heart" aria-label="Like" />

// Icon + text button
<Button icon="fa-save" iconPosition="left">Save</Button>
<Button icon="fa-arrow-right" iconPosition="right">Next</Button>

// Loading state
<Button loading loadingText="Saving...">Save</Button>

// Full width
<Button variant="primary" fullWidth>Submit</Button>

// Disabled
<Button variant="primary" disabled>Disabled</Button>
```

---

## Badge

Unified badge component for displaying small, informative labels. Replaces both `Badge` and `LabelBadge`.

### Import

```tsx
import { Badge } from './ui/Badge';
import { Badge, type BadgeProps, type BadgeVariant } from './ui';
```

### Props

```tsx
interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: PrimitiveSize | 'dot';
  shape?: ShapeVariant;            // 'rounded' | 'pill' | 'square'
  icon?: string;                   // FontAwesome icon name
  iconPosition?: 'left' | 'right';
  onClick?: React.MouseEventHandler<HTMLElement>;
  className?: string;
  'aria-label'?: string;
}
```

### Variants

- `primary` - Primary brand color
- `success` - Emerald green
- `info` - Blue
- `warning` - Orange
- `error` - Red
- `neutral` - Gray
- `brand` - Brand color (alias for primary)
- `accent-violet` - Violet accent
- `accent-yellow` - Yellow accent
- `notification` - Notification style
- `glass-orange` - Glass morphism orange
- `glass-violet` - Glass morphism violet
- `danger` - Alias for error

### Sizes

- `sm` - Small (text-[9px] px-2 py-0.5)
- `md` - Medium (text-[10px] px-2.5 py-1)
- `lg` - Large (text-xs px-3 py-1.5)
- `xl` - Extra large (text-sm px-4 py-2)
- `dot` - Dot indicator (min-w-[20px] h-5)

### Shapes

- `rounded` - Rounded corners (default)
- `pill` - Fully rounded (pill shape)
- `square` - No rounding

### Examples

```tsx
// Basic badge
<Badge variant="brand">New</Badge>

// Badge with icon
<Badge variant="success" icon="fa-check">Active</Badge>

// Pill badge (replaces LabelBadge)
<Badge variant="success" shape="pill">Featured</Badge>

// Clickable badge
<Badge variant="info" onClick={() => alert('Clicked!')}>Click me</Badge>

// Dot indicator
<Badge variant="notification" size="dot" />

// Large badge with right icon
<Badge variant="brand" size="lg" icon="fa-star" iconPosition="right">
  Featured
</Badge>
```

---

## Icon

Consistent wrapper for FontAwesome icons with standardized sizing.

### Import

```tsx
import { Icon } from './ui/Icon';
import { Icon, type IconProps } from './ui';
```

### Props

```tsx
interface IconProps {
  name: string;                    // FontAwesome icon name (e.g., 'fa-heart')
  size?: PrimitiveSize;           // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  className?: string;
  'aria-label'?: string;
  'aria-hidden'?: boolean;
}
```

### Sizes

- `xs` - text-[8px]
- `sm` - text-[10px]
- `md` - text-sm (default)
- `lg` - text-base
- `xl` - text-lg

### Examples

```tsx
// Basic icon
<Icon name="fa-heart" />

// Icon with size
<Icon name="fa-check" size="lg" />

// Icon with accessibility
<Icon name="fa-user" aria-label="User profile" />

// Icon with custom styling
<Icon name="fa-star" className="text-yellow-500" />
```

---

## Toggle

Base toggle button component for active/inactive states.

### Import

```tsx
import { Toggle } from './ui/Toggle';
import { Toggle, type ToggleProps, type ToggleVariant } from './ui';
```

### Props

```tsx
interface ToggleProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isActive?: boolean;
  activeVariant?: ToggleVariant;   // 'primary' | 'success' | 'info' | 'warning' | 'error'
  size?: PrimitiveSize;            // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  children: React.ReactNode;
}
```

### Variants

- `primary` - Primary brand color
- `success` - Emerald green
- `info` - Blue
- `warning` - Orange
- `error` - Red

### Sizes

- `xs` - px-2 py-1 text-[8px]
- `sm` - px-3 py-1.5 text-[9px]
- `md` - px-4 py-2 text-[10px] (default)
- `lg` - px-6 py-3 text-xs
- `xl` - px-8 py-4 text-sm

### Examples

```tsx
// Basic toggle
<Toggle isActive={isOn} onClick={() => setIsOn(!isOn)}>
  {isOn ? 'On' : 'Off'}
</Toggle>

// Toggle with variant
<Toggle isActive={isActive} activeVariant="primary" onClick={handleToggle}>
  Option 1
</Toggle>

// Large toggle
<Toggle isActive={selected} activeVariant="success" size="lg" onClick={handleSelect}>
  Select
</Toggle>
```

---

## Input

Base input component for text, email, password, number, etc.

### Import

```tsx
import { Input } from './ui/Input';
import { Input, type InputProps } from './ui';
```

### Props

```tsx
interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: PrimitiveSize;            // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  variant?: ValidationState | 'default' | 'success' | 'error';
  icon?: string;                   // Left icon (FontAwesome name)
  rightIcon?: string;              // Right icon (FontAwesome name)
  onRightIconClick?: () => void;   // Click handler for right icon
  label?: string;                  // Input label
  error?: string;                  // Error message
  helpText?: string;               // Help text
  containerClassName?: string;     // Class for container wrapper
}
```

### Variants

- `default` - Default state
- `success` - Success state (green border)
- `error` - Error state (red border)
- `idle` - Idle state
- `validating` - Validating state (blue border)

### Sizes

- `xs` - px-2 py-1 text-xs
- `sm` - px-3 py-1.5 text-sm
- `md` - px-4 py-2 text-base (default)
- `lg` - px-5 py-2.5 text-lg
- `xl` - px-6 py-3 text-xl

### Examples

```tsx
// Basic input
<Input value={value} onChange={(e) => setValue(e.target.value)} />

// Input with label
<Input label="Email" type="email" placeholder="Enter your email" />

// Input with icon
<Input icon="fa-user" placeholder="Username" />

// Input with validation
<Input 
  label="Email"
  variant="error"
  error="Invalid email address"
  type="email"
/>

// Input with right icon (e.g., password toggle)
<Input 
  type="password"
  rightIcon={showPassword ? "fa-eye" : "fa-eye-slash"}
  onRightIconClick={() => setShowPassword(!showPassword)}
/>

// Input with help text
<Input 
  label="Password"
  type="password"
  helpText="Must be at least 8 characters"
/>
```

---

## Checkbox

Base checkbox component with consistent styling and accessibility.

### Import

```tsx
import { Checkbox } from './ui/Checkbox';
import { Checkbox, type CheckboxProps } from './ui';
```

### Props

```tsx
interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  checked?: boolean;
  size?: PrimitiveSize;            // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  variant?: 'default' | 'primary';
  label?: React.ReactNode;
  description?: React.ReactNode;
  error?: string;
  className?: string;
  inputClassName?: string;
  boxClassName?: string;
  labelClassName?: string;
  descriptionClassName?: string;
}
```

### Sizes

- `xs` - w-4 h-4 text-xs
- `sm` - w-4 h-4 text-xs
- `md` - w-5 h-5 text-sm (default)
- `lg` - w-6 h-6 text-base
- `xl` - w-7 h-7 text-lg

### Variants

- `default` - Default styling
- `primary` - Primary brand color when checked

### Examples

```tsx
// Basic checkbox
<Checkbox checked={checked} onChange={(e) => setChecked(e.target.checked)} />

// Checkbox with label
<Checkbox 
  label="Accept terms and conditions"
  checked={accepted}
  onChange={(e) => setAccepted(e.target.checked)}
/>

// Checkbox with description
<Checkbox 
  label="Subscribe to newsletter"
  description="Receive weekly updates about new features"
  checked={subscribed}
  onChange={(e) => setSubscribed(e.target.checked)}
/>

// Checkbox with error
<Checkbox 
  label="Required field"
  checked={checked}
  error="This field is required"
/>

// Large checkbox
<Checkbox 
  label="Enable notifications"
  size="lg"
  variant="primary"
  checked={enabled}
/>
```

---

## Radio

Base radio button component for single selection.

### Import

```tsx
import { Radio } from './ui/Radio';
import { Radio, type RadioProps } from './ui';
```

### Props

```tsx
interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  checked?: boolean;
  size?: PrimitiveSize;            // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  label?: React.ReactNode;
  description?: React.ReactNode;
  error?: string;
  className?: string;
  inputClassName?: string;
  boxClassName?: string;
  labelClassName?: string;
  descriptionClassName?: string;
}
```

### Sizes

- `xs` - w-4 h-4 text-xs
- `sm` - w-4 h-4 text-xs
- `md` - w-5 h-5 text-sm (default)
- `lg` - w-6 h-6 text-base
- `xl` - w-7 h-7 text-lg

### Examples

```tsx
// Basic radio button
<Radio 
  name="size"
  value="small"
  checked={selected === 'small'}
  onChange={() => setSelected('small')}
/>

// Radio with label
<Radio 
  name="size"
  value="medium"
  label="Medium"
  checked={selected === 'medium'}
  onChange={() => setSelected('medium')}
/>

// Radio with description
<Radio 
  name="plan"
  value="pro"
  label="Pro Plan"
  description="Advanced features for professionals"
  checked={plan === 'pro'}
  onChange={() => setPlan('pro')}
/>

// Large radio
<Radio 
  name="option"
  value="a"
  label="Option A"
  size="lg"
  checked={option === 'a'}
/>
```

---

## Typography

Typography components moved to `components/ui/Typography.tsx`.

### Import

```tsx
import { Display, HeadingL, Body, Label, Caption } from './ui/Typography';
// Or
import { Display, HeadingL, Body } from './ui';
```

### Available Components

- `Display` - Largest heading (h1)
- `HeadingL` - Large heading (h2)
- `HeadingM` - Medium heading (h3)
- `HeadingS` - Small heading (h4)
- `HeadingXS` - Extra small heading (h5)
- `Lead` - Lead paragraph
- `Body` - Body text
- `BodyStrong` - Bold body text
- `Small` - Small text
- `Caption` - Caption text
- `Label` - Form label
- `Mono` - Monospace code text
- `Link` - Link text
- `Blockquote` - Blockquote
- `List` - List (ul/ol)

### Props

All typography components accept:

```tsx
interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;  // Override default HTML element
  htmlFor?: string;        // For label elements
}
```

### Examples

```tsx
// Headings
<Display>Main Title</Display>
<HeadingL>Section Title</HeadingL>
<HeadingM>Subsection</HeadingM>

// Body text
<Body>Regular paragraph text</Body>
<BodyStrong>Bold paragraph text</BodyStrong>
<Small>Small text</Small>

// Form elements
<Label htmlFor="email">Email</Label>
<Caption>Helper text</Caption>

// Special
<Mono>const code = true;</Mono>
<Link href="/about">Learn more</Link>
<Blockquote>Quote text</Blockquote>
```

---

## Shared Types

Common types used across primitives.

### Import

```tsx
import { 
  type PrimitiveSize, 
  type PrimitiveVariant,
  type ValidationState,
  type ShapeVariant,
  type IconPosition
} from './ui/types';
// Or
import { type PrimitiveSize } from './ui';
```

### Types

#### PrimitiveSize

```tsx
type PrimitiveSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
```

#### PrimitiveVariant

```tsx
type PrimitiveVariant = 
  | 'default' 
  | 'primary' 
  | 'success' 
  | 'info' 
  | 'warning' 
  | 'error' 
  | 'ghost' 
  | 'neutral' 
  | 'brand';
```

#### ValidationState

```tsx
type ValidationState = 'idle' | 'validating' | 'success' | 'error';
```

#### ShapeVariant

```tsx
type ShapeVariant = 'rounded' | 'pill' | 'square';
```

#### IconPosition

```tsx
type IconPosition = 'left' | 'right';
```

---

## Utility Functions

Shared utility functions in `components/ui/utils.ts`.

### Import

```tsx
import { cn, variantMap, sizeMap } from './ui/utils';
```

### Functions

#### cn

Combines class names, filtering out falsy values.

```tsx
cn('base-class', condition && 'conditional-class', className)
```

#### variantMap

Creates a variant class map helper.

```tsx
const variantClasses = variantMap({
  default: 'bg-white',
  primary: 'bg-blue-500',
});

variantClasses('primary') // 'bg-blue-500'
```

#### sizeMap

Creates a size class map helper.

```tsx
const sizeClasses = sizeMap({
  sm: 'text-sm',
  md: 'text-md',
});

sizeClasses('sm') // 'text-sm'
```

---

## Best Practices

### 1. Use Primitives Directly

Prefer using primitives directly over wrapper components when possible:

```tsx
// ✅ Good
import { Button } from './ui/Button';
<Button variant="primary">Click</Button>

// ⚠️ Acceptable (if wrapper adds value)
import { IconButton } from './IconButton';
<IconButton icon="fa-heart" />
```

### 2. Compose with Primitives

Build new components using primitives:

```tsx
import { Button, Icon, Badge } from './ui';

export const MyComponent = () => (
  <div>
    <Button icon="fa-plus">Add</Button>
    <Badge variant="success">Active</Badge>
  </div>
);
```

### 3. Type Safety

Always use TypeScript types for props:

```tsx
import { Button, type ButtonProps } from './ui/Button';

const MyButton: React.FC<ButtonProps> = (props) => {
  return <Button {...props} />;
};
```

### 4. Accessibility

Always provide proper ARIA attributes:

```tsx
// Icon-only buttons need aria-label
<Button icon="fa-heart" aria-label="Like" />

// Form inputs need labels
<Input label="Email" type="email" />

// Checkboxes/Radios need labels
<Checkbox label="Accept terms" />
```

### 5. Consistent Sizing

Use consistent size values across components:

```tsx
// ✅ Good - Consistent sizing
<Button size="md">Click</Button>
<Badge size="md">New</Badge>
<Icon size="md" name="fa-check" />

// ⚠️ Avoid - Inconsistent sizing
<Button size="md">Click</Button>
<Badge size="lg">New</Badge> // Different size
```

---

## Migration from Old Components

See [Migration Guide](./ui-primitives-migration.md) for detailed migration instructions.

### Quick Reference

| Old Component  | New Primitive                   | Notes                          |
| -------------- | ------------------------------- | ------------------------------ |
| `IconButton`   | `Button` with `icon` prop       | Use `aria-label` for icon-only |
| `ToggleButton` | `Toggle`                        | Same API                       |
| `ResetButton`  | `Button` with `variant="ghost"` | Add custom styling             |
| `Badge`        | `Badge`                         | Import from `./ui/Badge`       |
| `LabelBadge`   | `Badge` with `shape="pill"`     | Same variants work             |

---

## Support

For questions or issues:

1. Check this API documentation
2. Review component source code in `components/ui/`
3. See [Migration Guide](./ui-primitives-migration.md)
4. Check deprecation warnings in browser console (development mode)

