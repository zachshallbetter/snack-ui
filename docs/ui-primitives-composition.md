# UI Primitives Composition Guide

This guide demonstrates how to compose UI primitives to build more complex components and patterns.

## Table of Contents

- [Composition Principles](#composition-principles)
- [Common Patterns](#common-patterns)
- [Form Patterns](#form-patterns)
- [Layout Patterns](#layout-patterns)
- [Interactive Patterns](#interactive-patterns)
- [Real-World Examples](#real-world-examples)

---

## Composition Principles

### 1. Start with Primitives

Always start with primitives when building new components:

```tsx
// ✅ Good - Uses primitives
import { Button, Icon, Badge } from './ui';

export const MyComponent = () => (
  <div>
    <Button icon="fa-plus">Add</Button>
    <Badge variant="success">Active</Badge>
  </div>
);
```

### 2. Preserve Specialized Behavior

For components with unique animations or behavior, use primitives for base functionality but preserve specialized parts:

```tsx
// BlobCheckbox uses Checkbox primitive but adds blob animations
import { Checkbox } from './ui/Checkbox';
import { useVerticalMorph } from '../hooks/useVerticalMorph';
import { InputSideBar } from './InputSideBar';

export const BlobCheckbox = ({ checked, onChange, label }) => {
  const { isHovered, bind } = useVerticalMorph();
  
  return (
    <label {...bind}>
      <Checkbox checked={checked} onChange={onChange} label={label} />
      <InputSideBar state={isHovered ? 'hover' : 'idle'} />
    </label>
  );
};
```

### 3. Compose, Don't Duplicate

Don't recreate primitive functionality - compose existing primitives:

```tsx
// ✅ Good - Composes Button
import { Button } from './ui/Button';

export const IconButton = ({ icon, ...props }) => (
  <Button icon={icon} {...props} />
);

// ❌ Bad - Duplicates Button logic
export const IconButton = ({ icon, ...props }) => (
  <button className="..."> {/* Duplicated styling */}
    <i className={`fas ${icon}`} />
  </button>
);
```

---

## Common Patterns

### Button with Badge

```tsx
import { Button, Badge } from './ui';
import { Stack } from './ui/Stack';

export const ButtonWithBadge = () => (
  <Stack direction="row" gap="sm" align="center">
    <Button variant="primary">Notifications</Button>
    <Badge variant="notification" size="dot">5</Badge>
  </Stack>
);
```

### Icon with Label

```tsx
import { Icon, Label } from './ui';
import { Stack } from './ui/Stack';

export const IconLabel = ({ icon, text }) => (
  <Stack direction="row" gap="xs" align="center">
    <Icon name={icon} size="sm" />
    <Label>{text}</Label>
  </Stack>
);
```

### Badge with Icon

```tsx
import { Badge } from './ui';

export const StatusBadge = ({ status, icon }) => (
  <Badge variant={status} icon={icon} iconPosition="left">
    {status}
  </Badge>
);
```

---

## Form Patterns

### Input with Label and Error

```tsx
import { Input, Label, Caption } from './ui';
import { Stack } from './ui/Stack';

export const FormInput = ({ label, error, helpText, ...inputProps }) => (
  <Stack direction="column" gap="xs">
    {label && <Label>{label}</Label>}
    <Input {...inputProps} variant={error ? 'error' : 'default'} />
    {error && <Caption className="text-red-500">{error}</Caption>}
    {helpText && !error && <Caption>{helpText}</Caption>}
  </Stack>
);
```

### Checkbox Group Pattern

```tsx
import { Checkbox, Stack } from './ui';

export const CheckboxGroup = ({ options, value, onChange }) => (
  <Stack direction="column" gap="md">
    {options.map((option) => (
      <Checkbox
        key={option.value}
        checked={value.includes(option.value)}
        onChange={(e) => {
          if (e.target.checked) {
            onChange([...value, option.value]);
          } else {
            onChange(value.filter(v => v !== option.value));
          }
        }}
        label={option.label}
        description={option.description}
      />
    ))}
  </Stack>
);
```

### Radio Group Pattern

```tsx
import { Radio, Stack } from './ui';

export const RadioGroup = ({ options, value, onChange, name }) => (
  <Stack direction="column" gap="md">
    {options.map((option) => (
      <Radio
        key={option.value}
        name={name}
        value={option.value}
        checked={value === option.value}
        onChange={() => onChange(option.value)}
        label={option.label}
        description={option.description}
      />
    ))}
  </Stack>
);
```

### Form with Validation

```tsx
import { Input, Button, Stack, Label, Caption } from './ui';
import { useState } from 'react';

export const ValidatedForm = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const validate = () => {
    if (!email.includes('@')) {
      setError('Invalid email address');
      return false;
    }
    setError('');
    return true;
  };

  return (
    <Stack direction="column" gap="md">
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError('');
          }}
          variant={error ? 'error' : 'default'}
          error={error}
        />
      </div>
      <Button onClick={validate}>Submit</Button>
    </Stack>
  );
};
```

---

## Layout Patterns

### Card with Header and Actions

```tsx
import { Card, Button, Stack, HeadingM, Body } from './ui';

export const CardWithActions = ({ title, content, onAction }) => (
  <Card>
    <Stack direction="column" gap="md">
      <Stack direction="row" justify="space-between" align="center">
        <HeadingM>{title}</HeadingM>
        <Button variant="ghost" icon="fa-ellipsis" aria-label="More options" />
      </Stack>
      <Body>{content}</Body>
      <Stack direction="row" gap="sm" justify="flex-end">
        <Button variant="ghost">Cancel</Button>
        <Button variant="primary" onClick={onAction}>Save</Button>
      </Stack>
    </Stack>
  </Card>
);
```

### List with Icons and Badges

```tsx
import { Stack, Icon, Body, Badge } from './ui';

export const ListItem = ({ icon, text, badge, onClick }) => (
  <Stack 
    direction="row" 
    gap="md" 
    align="center"
    className="p-4 hover:bg-gray-50 cursor-pointer"
    onClick={onClick}
  >
    <Icon name={icon} size="md" />
    <Body className="flex-1">{text}</Body>
    {badge && <Badge variant={badge.variant}>{badge.text}</Badge>}
  </Stack>
);
```

### Toolbar Pattern

```tsx
import { Button, Stack, Badge } from './ui';

export const Toolbar = ({ items, activeItem }) => (
  <Stack direction="row" gap="sm" align="center">
    {items.map((item) => (
      <Button
        key={item.id}
        variant={activeItem === item.id ? 'primary' : 'ghost'}
        icon={item.icon}
        onClick={item.onClick}
      >
        {item.label}
        {item.badge && (
          <Badge variant="notification" size="dot" className="ml-2">
            {item.badge}
          </Badge>
        )}
      </Button>
    ))}
  </Stack>
);
```

---

## Interactive Patterns

### Toggle Group with Custom Styling

```tsx
import { Toggle, Stack } from './ui';

export const CustomToggleGroup = ({ options, value, onChange }) => (
  <Stack direction="row" gap="xs">
    {options.map((option) => (
      <Toggle
        key={option.value}
        isActive={value === option.value}
        activeVariant="primary"
        onClick={() => onChange(option.value)}
        className="flex-1"
      >
        {option.label}
      </Toggle>
    ))}
  </Stack>
);
```

### Button Group

```tsx
import { Button, Stack } from './ui';

export const ButtonGroup = ({ buttons, selected, onSelect }) => (
  <Stack direction="row" gap="xs">
    {buttons.map((button) => (
      <Button
        key={button.id}
        variant={selected === button.id ? 'primary' : 'default'}
        onClick={() => onSelect(button.id)}
      >
        {button.label}
      </Button>
    ))}
  </Stack>
);
```

### Search Input with Actions

```tsx
import { Input, Button, Stack } from './ui';

export const SearchInput = ({ value, onChange, onSearch, onClear }) => (
  <Stack direction="row" gap="sm" align="stretch">
    <Input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      icon="fa-search"
      placeholder="Search..."
      className="flex-1"
    />
    {value && (
      <Button
        variant="ghost"
        icon="fa-times"
        onClick={onClear}
        aria-label="Clear search"
      />
    )}
    <Button variant="primary" onClick={onSearch}>
      Search
    </Button>
  </Stack>
);
```

---

## Real-World Examples

### Notification Card

```tsx
import { Card, Stack, Icon, Badge, Body, Button } from './ui';
import { HeadingS, Caption } from './ui/Typography';

export const NotificationCard = ({ notification, onDismiss, onAction }) => (
  <Card className="p-4">
    <Stack direction="row" gap="md" align="start">
      <Icon 
        name={notification.icon} 
        size="lg" 
        className={`text-${notification.variant}-500`}
      />
      <Stack direction="column" gap="xs" className="flex-1">
        <Stack direction="row" gap="sm" align="center">
          <HeadingS>{notification.title}</HeadingS>
          {notification.badge && (
            <Badge variant={notification.badge.variant} size="sm">
              {notification.badge.text}
            </Badge>
          )}
        </Stack>
        <Body>{notification.message}</Body>
        <Caption>{notification.time}</Caption>
        {notification.action && (
          <Stack direction="row" gap="sm">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={onAction}
            >
              {notification.action.label}
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={onDismiss}
            >
              Dismiss
            </Button>
          </Stack>
        )}
      </Stack>
    </Stack>
  </Card>
);
```

### Form Field with Validation

```tsx
import { Input, Label, Caption, Icon, Stack } from './ui';

export const ValidatedField = ({ 
  label, 
  value, 
  onChange, 
  error, 
  helpText,
  icon,
  ...props 
}) => {
  const hasError = !!error;
  const isValid = !error && value && value.length > 0;

  return (
    <Stack direction="column" gap="xs">
      {label && (
        <Label htmlFor={props.id} className="flex items-center gap-2">
          {icon && <Icon name={icon} size="sm" />}
          {label}
        </Label>
      )}
      <Input
        {...props}
        value={value}
        onChange={onChange}
        variant={hasError ? 'error' : isValid ? 'success' : 'default'}
        error={error}
        helpText={helpText}
        icon={icon}
      />
      {hasError && (
        <Stack direction="row" gap="xs" align="center">
          <Icon name="fa-exclamation-circle" size="xs" className="text-red-500" />
          <Caption className="text-red-500">{error}</Caption>
        </Stack>
      )}
    </Stack>
  );
};
```

### Status Indicator

```tsx
import { Badge, Icon, Stack, Body } from './ui';

export const StatusIndicator = ({ status, label }) => {
  const statusConfig = {
    active: { variant: 'success', icon: 'fa-check-circle' },
    pending: { variant: 'warning', icon: 'fa-clock' },
    error: { variant: 'error', icon: 'fa-exclamation-circle' },
    inactive: { variant: 'neutral', icon: 'fa-circle' },
  };

  const config = statusConfig[status] || statusConfig.inactive;

  return (
    <Stack direction="row" gap="sm" align="center">
      <Badge variant={config.variant} icon={config.icon} size="sm" />
      <Body>{label}</Body>
    </Stack>
  );
};
```

### Action Menu Item

```tsx
import { Button, Icon, Badge, Stack } from './ui';

export const ActionMenuItem = ({ 
  icon, 
  label, 
  badge, 
  onClick, 
  isActive,
  shortcut 
}) => (
  <Button
    variant={isActive ? 'primary' : 'ghost'}
    icon={icon}
    iconPosition="left"
    onClick={onClick}
    className="w-full justify-start"
  >
    <Stack direction="row" justify="space-between" align="center" className="flex-1">
      <span>{label}</span>
      <Stack direction="row" gap="sm" align="center">
        {badge && (
          <Badge variant={badge.variant} size="sm">
            {badge.text}
          </Badge>
        )}
        {shortcut && (
          <Caption className="text-gray-400">{shortcut}</Caption>
        )}
      </Stack>
    </Stack>
  </Button>
);
```

---

## Best Practices

### 1. Use Stack for Layout

Always use `Stack` for consistent spacing:

```tsx
// ✅ Good
<Stack direction="row" gap="md" align="center">
  <Icon name="fa-user" />
  <Body>User Name</Body>
</Stack>

// ⚠️ Avoid
<div className="flex items-center gap-4">
  <Icon name="fa-user" />
  <Body>User Name</Body>
</div>
```

### 2. Compose, Don't Extend

Build new components by composing primitives:

```tsx
// ✅ Good - Composes primitives
export const MyButton = (props) => (
  <Button variant="primary" {...props} />
);

// ❌ Avoid - Extends with complex logic
export const MyButton = (props) => {
  // Don't duplicate Button logic
  return <button className="...">...</button>;
};
```

### 3. Preserve Accessibility

Always maintain accessibility when composing:

```tsx
// ✅ Good - Proper ARIA
<Button icon="fa-heart" aria-label="Like post">
  Like
</Button>

// ❌ Bad - Missing accessibility
<Button icon="fa-heart">
  {/* No accessible label */}
</Button>
```

### 4. Use Consistent Sizing

Maintain consistent sizing across composed components:

```tsx
// ✅ Good - Consistent sizes
<Stack direction="row" gap="md">
  <Button size="md">Action</Button>
  <Badge size="md">Status</Badge>
  <Icon size="md" name="fa-check" />
</Stack>

// ⚠️ Avoid - Inconsistent sizes
<Stack direction="row" gap="md">
  <Button size="lg">Action</Button>
  <Badge size="sm">Status</Badge>
  <Icon size="md" name="fa-check" />
</Stack>
```

---

## Advanced Patterns

### Conditional Rendering

```tsx
import { Button, Badge, Stack } from './ui';

export const ConditionalButton = ({ hasUpdates, onClick }) => (
  <Button onClick={onClick}>
    <Stack direction="row" gap="sm" align="center">
      <span>Notifications</span>
      {hasUpdates && (
        <Badge variant="notification" size="dot">
          {hasUpdates}
        </Badge>
      )}
    </Stack>
  </Button>
);
```

### Dynamic Variants

```tsx
import { Badge } from './ui';

export const StatusBadge = ({ status }) => {
  const variantMap = {
    success: 'success',
    error: 'error',
    warning: 'warning',
    info: 'info',
  };

  return (
    <Badge variant={variantMap[status] || 'neutral'}>
      {status}
    </Badge>
  );
};
```

### Compound Components

```tsx
import { Stack, Input, Button, Label } from './ui';

export const SearchBar = ({ children, ...props }) => {
  return (
    <Stack direction="column" gap="sm">
      {children}
    </Stack>
  );
};

SearchBar.Label = Label;
SearchBar.Input = Input;
SearchBar.Button = Button;

// Usage
<SearchBar>
  <SearchBar.Label>Search</SearchBar.Label>
  <SearchBar.Input placeholder="Enter search..." />
  <SearchBar.Button>Search</SearchBar.Button>
</SearchBar>
```

---

## Summary

- **Start with primitives** - Build on the foundation
- **Compose, don't duplicate** - Reuse existing functionality
- **Preserve specialized behavior** - Keep unique animations/logic
- **Maintain accessibility** - Always include proper ARIA
- **Use consistent sizing** - Keep visual harmony
- **Leverage Stack** - For consistent spacing

For more examples, see the component source code in `components/ui/` and existing refactored components.

