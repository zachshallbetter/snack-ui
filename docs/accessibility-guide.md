# Accessibility Guide

This document outlines accessibility standards and practices for the Sticker Snack design system.

## Overview

Accessibility (a11y) ensures that all users, including those with disabilities, can use the application. The design system follows WCAG 2.1 Level AA standards.

## Core Principles

1. **Perceivable** - Information must be presentable to users in ways they can perceive
2. **Operable** - Interface components must be operable
3. **Understandable** - Information and UI operation must be understandable
4. **Robust** - Content must be robust enough for assistive technologies

## Implementation Checklist

### ARIA Attributes

#### ✅ Required ARIA

- **Labels:** `aria-label` for icon-only buttons and interactive elements
- **Roles:** `role` for custom components (dialog, menu, tablist, etc.)
- **States:** `aria-expanded`, `aria-selected`, `aria-checked`, `aria-disabled`
- **Relationships:** `aria-labelledby`, `aria-describedby`, `aria-controls`

#### Examples

```tsx
// Button with icon only
<button aria-label="Close dialog">
  <i className="fas fa-times"></i>
</button>

// Toggle button
<button 
  aria-expanded={isOpen}
  aria-controls="menu-id"
>
  Menu
</button>

// Radio group
<div role="radiogroup" aria-labelledby="group-label">
  <input type="radio" aria-checked={isSelected} />
</div>
```

### Keyboard Navigation

#### ✅ Required Keyboard Support

- **Tab** - Navigate between interactive elements
- **Enter/Space** - Activate buttons and controls
- **Arrow Keys** - Navigate within groups (tabs, menus, etc.)
- **Escape** - Close modals, dropdowns, popovers
- **Home/End** - Navigate to first/last item in lists

#### Implementation

```tsx
// Keyboard handler example
const handleKeyDown = (e: React.KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    handleClick();
  } else if (e.key === 'Escape') {
    handleClose();
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    focusNext();
  }
};
```

### Focus Management

#### ✅ Focus Requirements

- **Visible Focus** - All interactive elements must have visible focus indicators
- **Focus Trap** - Modals and dialogs trap focus
- **Focus Return** - Focus returns to trigger when modal closes
- **Skip Links** - Skip to main content links for keyboard users

#### Implementation

```tsx
// Focus trap in modal
useEffect(() => {
  if (isOpen) {
    // Trap focus
    const handleTab = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        // Cycle through focusable elements
      }
    };
    document.addEventListener('keydown', handleTab);
  }
}, [isOpen]);

// Focus return
useEffect(() => {
  if (!isOpen && previousFocusRef.current) {
    previousFocusRef.current.focus();
  }
}, [isOpen]);
```

### Color Contrast

#### ✅ WCAG AA Requirements

- **Normal Text:** 4.5:1 contrast ratio
- **Large Text:** 3:1 contrast ratio (18pt+ or 14pt+ bold)
- **UI Components:** 3:1 contrast ratio (buttons, form controls)

#### Testing

Use tools like:
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- Browser DevTools accessibility panel
- [axe DevTools](https://www.deque.com/axe/devtools/)

### Screen Reader Support

#### ✅ Screen Reader Best Practices

- **Semantic HTML** - Use proper HTML elements (`<button>`, `<nav>`, `<main>`)
- **Live Regions** - Use `aria-live` for dynamic content updates
- **Descriptive Text** - Provide context for screen reader users
- **Hidden Text** - Use `sr-only` class for visually hidden but accessible text

#### Implementation

```tsx
// Screen reader only text
<span className="sr-only">Loading, please wait</span>

// Live region for updates
<div aria-live="polite" aria-atomic="true">
  {toastMessage}
</div>

// Descriptive labels
<button aria-label={`Add ${productName} to cart`}>
  <i className="fas fa-plus"></i>
</button>
```

## Component-Specific Guidelines

### Buttons

```tsx
// ✅ Good
<button
  onClick={handleClick}
  aria-label="Add to cart"
  className="focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
>
  <i className="fas fa-plus"></i>
</button>

// ❌ Bad
<div onClick={handleClick}>Add</div> // Not keyboard accessible
```

### Forms

```tsx
// ✅ Good
<FormField
  label="Email"
  error={errors.email}
  helpText="We'll never share your email"
>
  <BlobInput
    type="email"
    aria-required="true"
    aria-invalid={!!errors.email}
    aria-describedby={errors.email ? 'email-error' : 'email-help'}
  />
</FormField>

// ❌ Bad
<input type="email" /> // No label, no error handling
```

### Modals

```tsx
// ✅ Good
<Modal
  isOpen={isOpen}
  onClose={handleClose}
  aria-label="Confirm action"
>
  <h2 id="modal-title">Are you sure?</h2>
  <p id="modal-description">This action cannot be undone.</p>
</Modal>

// Requirements:
// - Focus trap
// - Escape key closes
// - Focus returns to trigger
// - ARIA attributes (role="dialog", aria-modal="true")
```

### Navigation

```tsx
// ✅ Good
<nav aria-label="Main navigation">
  <ul role="menubar">
    <li role="none">
      <a role="menuitem" href="/">Home</a>
    </li>
  </ul>
</nav>

// Tabs
<div role="tablist" aria-label="Product filters">
  <button role="tab" aria-selected={isSelected}>All</button>
</div>
```

### Dropdowns/Menus

```tsx
// ✅ Good
<Dropdown
  trigger={<button aria-haspopup="true" aria-expanded={isOpen}>Menu</button>}
>
  <div role="menu">
    <DropdownItem role="menuitem">Option 1</DropdownItem>
  </div>
</Dropdown>

// Requirements:
// - Keyboard navigation (Arrow keys)
// - Escape closes
// - Click outside closes
// - Focus management
```

## Current Implementation Status

### ✅ Well Implemented

- **Modal** - Focus trap, escape key, ARIA attributes
- **Dropdown** - Keyboard navigation, ARIA attributes
- **BlobTabs** - Arrow key navigation, ARIA attributes
- **Accordion** - Keyboard support, ARIA attributes
- **Pagination** - Keyboard navigation
- **Form Components** - Labels, error handling, ARIA attributes

### ⚠️ Needs Improvement

- **Focus Visible Styles** - Ensure all interactive elements have visible focus
- **Skip Links** - Add skip to main content links
- **Live Regions** - Add for dynamic content updates
- **Color Contrast** - Audit all color combinations
- **Touch Targets** - Ensure minimum 44x44px for mobile

## Testing Checklist

### Manual Testing

- [ ] Navigate entire app using only keyboard (Tab, Enter, Arrow keys)
- [ ] Test with screen reader (VoiceOver, NVDA, JAWS)
- [ ] Verify focus indicators are visible
- [ ] Test color contrast ratios
- [ ] Verify all images have alt text
- [ ] Test form validation and error messages
- [ ] Verify modals trap focus and return focus

### Automated Testing

- [ ] Run axe DevTools scan
- [ ] Use Lighthouse accessibility audit
- [ ] Test with keyboard navigation
- [ ] Verify ARIA attributes are correct

## Tools & Resources

### Testing Tools

- [axe DevTools](https://www.deque.com/axe/devtools/) - Browser extension
- [WAVE](https://wave.webaim.org/) - Web accessibility evaluation
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Chrome DevTools
- [Color Contrast Analyzer](https://www.tpgi.com/color-contrast-checker/)

### Documentation

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM](https://webaim.org/) - Web accessibility resources
- [A11y Project](https://www.a11yproject.com/) - Community-driven resources

## Common Issues & Fixes

### Issue: Missing ARIA Labels

```tsx
// ❌ Bad
<button><i className="fas fa-times"></i></button>

// ✅ Good
<button aria-label="Close"><i className="fas fa-times"></i></button>
```

### Issue: Keyboard Not Working

```tsx
// ❌ Bad
<div onClick={handleClick}>Click me</div>

// ✅ Good
<button onClick={handleClick}>Click me</button>
// or
<div 
  role="button"
  tabIndex={0}
  onClick={handleClick}
  onKeyDown={(e) => e.key === 'Enter' && handleClick()}
>
  Click me
</div>
```

### Issue: No Focus Indicator

```tsx
// ❌ Bad
<button className="outline-none">Button</button>

// ✅ Good
<button className="focus-visible:ring-2 focus-visible:ring-[var(--primary)]">
  Button
</button>
```

### Issue: Poor Color Contrast

```tsx
// ❌ Bad
<div className="text-gray-400 bg-gray-300">Low contrast</div>

// ✅ Good
<div className="text-gray-900 bg-white">High contrast</div>
```

## Future Improvements

1. **Skip Links** - Add skip to main content
2. **Focus Management** - Enhance focus trap utilities
3. **Live Regions** - Add for toast notifications and dynamic updates
4. **High Contrast Mode** - Support for Windows high contrast mode
5. **Reduced Motion** - Respect `prefers-reduced-motion`
6. **Screen Reader Testing** - Regular testing with actual screen readers

## References

- Design system components: `components/ui/`
- ARIA patterns: `docs/component-api-standards.md`
- WCAG Guidelines: https://www.w3.org/WAI/WCAG21/quickref/

