# Visual Testing Checklist

This checklist helps ensure all interactive states and visual elements are working correctly.

## Quick Visual Checks

### Interactive States

#### Buttons
- [ ] **Normal state**: Button displays with correct styling
- [ ] **Hover state**: Button lifts slightly, shadow increases, color brightens
- [ ] **Active/Pressed state**: Button scales down slightly, shadow reduces
- [ ] **Focus state**: Button shows focus ring (keyboard navigation)
- [ ] **Disabled state**: Button is grayed out, non-interactive

#### Product Cards
- [ ] **Normal state**: Card displays correctly with all content
- [ ] **Hover state**: Card lifts and rotates slightly
- [ ] **Saved state**: Card background changes to banana yellow
- [ ] **Added to cart state**: Card background changes to cyan, shows quantity badge
- [ ] **Sale state**: Card shows sale badge and strikethrough price
- [ ] **Image click**: Sticker size cycles (S/M/L)
- [ ] **Add button**: Shows particle animation and updates quantity

#### Inputs
- [ ] **Normal state**: Input displays with border
- [ ] **Focus state**: Input shows focus ring, border color changes
- [ ] **Filled state**: Input shows entered text correctly
- [ ] **Error state**: Input shows red border and error message
- [ ] **Disabled state**: Input is grayed out, non-interactive
- [ ] **Placeholder**: Placeholder text displays correctly

#### Dropdowns/Selects
- [ ] **Closed state**: Shows selected value or placeholder
- [ ] **Open state**: Dropdown menu appears with options
- [ ] **Hover on option**: Option highlights on hover
- [ ] **Selected option**: Selected option shows checkmark or highlight
- [ ] **Search**: Search input filters options correctly
- [ ] **Keyboard navigation**: Arrow keys navigate options

#### Checkboxes & Radio Buttons
- [ ] **Unchecked/Unselected**: Shows empty state
- [ ] **Checked/Selected**: Shows filled state with checkmark/dot
- [ ] **Hover state**: Shows hover highlight
- [ ] **Focus state**: Shows focus ring
- [ ] **Disabled state**: Grayed out, non-interactive

#### Navigation
- [ ] **Normal links**: Display correctly
- [ ] **Hover state**: Link color changes or underlines
- [ ] **Active state**: Current page link is highlighted
- [ ] **Focus state**: Shows focus ring for keyboard navigation

### Visual Elements

#### Typography
- [ ] All heading sizes render correctly
- [ ] Body text is readable
- [ ] Text colors match design system
- [ ] Text truncation works (ellipsis)
- [ ] Line heights are consistent

#### Colors
- [ ] Primary colors display correctly
- [ ] Status colors (success, error, warning) are correct
- [ ] Background colors match design
- [ ] Text contrast meets accessibility standards

#### Spacing
- [ ] Consistent spacing between elements
- [ ] Padding and margins are correct
- [ ] Grid gaps are consistent
- [ ] Section spacing follows design system

#### Shadows & Depth
- [ ] Cards have appropriate shadows
- [ ] Hover states increase shadow depth
- [ ] Modal overlays have backdrop blur
- [ ] Z-index layering is correct

#### Animations
- [ ] Hover animations are smooth
- [ ] Click animations provide feedback
- [ ] Loading states animate correctly
- [ ] Transitions are smooth (no jank)
- [ ] Respects `prefers-reduced-motion`

### Responsive Design

#### Mobile (375px)
- [ ] Layout stacks vertically
- [ ] Text is readable
- [ ] Touch targets are at least 44x44px
- [ ] Navigation is accessible
- [ ] Cards display correctly

#### Tablet (768px)
- [ ] Grid layouts adapt correctly
- [ ] Sidebars collapse or adapt
- [ ] Images scale appropriately

#### Desktop (1280px+)
- [ ] Full layout displays correctly
- [ ] Max-width containers work
- [ ] Multi-column layouts work

### Accessibility

#### Keyboard Navigation
- [ ] All interactive elements are focusable
- [ ] Focus indicators are visible
- [ ] Tab order is logical
- [ ] Enter/Space activate buttons
- [ ] Escape closes modals/dropdowns

#### Screen Readers
- [ ] ARIA labels are present
- [ ] Alt text on images
- [ ] Form labels are associated
- [ ] Error messages are announced

#### Color Contrast
- [ ] Text meets WCAG AA standards (4.5:1)
- [ ] Large text meets WCAG AA (3:1)
- [ ] Interactive elements have sufficient contrast

## Automated Testing

Run visual regression tests:

```bash
# Run all visual tests
pnpm test:visual

# Run with UI mode (interactive)
pnpm test:visual:ui

# Update snapshots after intentional changes
pnpm test:visual:update

# View test report
pnpm test:visual:report
```

## Testing Workflow

1. **Before committing**: Run `pnpm test:visual` to catch regressions
2. **After design changes**: Update snapshots with `pnpm test:visual:update`
3. **Before release**: Complete manual checklist for critical paths
4. **After bug fixes**: Verify fix with relevant visual test

## Common Issues to Watch For

- **Z-index conflicts**: Elements appearing above/below incorrectly
- **Overflow issues**: Content clipping unexpectedly
- **Alignment problems**: Elements not aligning correctly
- **Color shifts**: Colors not matching design system
- **Spacing inconsistencies**: Gaps too large/small
- **Animation jank**: Stuttering or laggy animations
- **Focus indicators**: Missing or hard to see
- **Responsive breakpoints**: Layout breaking at specific widths

## Browser Testing

Test in:
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (WebKit)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

## Notes

- Screenshots are stored in `tests/visual/snapshots/`
- Update snapshots when making intentional visual changes
- Review diff images carefully before accepting changes
- Keep snapshots in version control for team collaboration

