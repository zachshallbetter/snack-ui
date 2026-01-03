# Component Composition Patterns

This document describes the component composition patterns used in the Sticker Snack design system and when to use each pattern.

## Overview

Component composition is the practice of building complex UIs from smaller, reusable components. The design system supports several composition patterns to maximize flexibility and reusability.

## Composition Patterns

### 1. Simple Composition

**Pattern:** Components accept `children` and compose naturally.

**When to use:** Most common pattern. Use when components are simple containers or wrappers.

**Example:**
```tsx
<Container>
  <Card>
    <HeadingS>Title</HeadingS>
    <Body>Content</Body>
  </Card>
</Container>
```

**Components using this pattern:**
- `Container` - Layout wrapper
- `Card` - Content container
- `Surface` - Visual surface
- `Stack` - Flex container
- `Grid` - Grid layout

### 2. Compound Components

**Pattern:** Multiple related components work together, sharing implicit state.

**When to use:** When components are tightly coupled and share state/logic.

**Example:**
```tsx
<Dropdown>
  <Dropdown.Trigger>
    <button>Open Menu</button>
  </Dropdown.Trigger>
  <Dropdown.Menu>
    <DropdownItem>Option 1</DropdownItem>
    <DropdownItem>Option 2</DropdownItem>
  </Dropdown.Menu>
</Dropdown>
```

**Current implementation:**
```tsx
// Dropdown uses separate components that work together
<Dropdown trigger={<button>Open</button>}>
  <DropdownItem>Option 1</DropdownItem>
  <DropdownItem>Option 2</DropdownItem>
</Dropdown>
```

**Components using this pattern:**
- `Dropdown` + `DropdownItem`
- `Accordion` (items work together)
- `Breadcrumb` (items form a trail)
- `Pagination` (pages work together)

### 3. Render Props Pattern

**Pattern:** Component accepts a function as children or a prop that receives state/data.

**When to use:** When you need to expose internal state or provide flexible rendering.

**Example:**
```tsx
<DataFetcher>
  {({ data, loading, error }) => (
    loading ? <LoadingSpinner /> :
    error ? <Alert variant="error">{error}</Alert> :
    <DataDisplay data={data} />
  )}
</DataFetcher>
```

**Current usage:** Not extensively used, but can be added for flexible components.

### 4. Controlled/Uncontrolled Pattern

**Pattern:** Components support both controlled (value prop) and uncontrolled (defaultValue) modes.

**When to use:** Form inputs and interactive components that manage state.

**Example:**
```tsx
// Controlled
<Select
  value={selectedValue}
  onChange={setSelectedValue}
  options={options}
/>

// Uncontrolled
<Select
  defaultValue="option1"
  onChange={handleChange}
  options={options}
/>
```

**Components using this pattern:**
- `Select`
- `RadioGroup`
- `CheckboxGroup`
- `BlobInput`
- `BlobNumber`

### 5. Composition with Slots

**Pattern:** Components accept specific props for different content areas.

**When to use:** When components have distinct sections (header, body, footer).

**Example:**
```tsx
<Card
  header={<CardHeader>Title</CardHeader>}
  body={<CardBody>Content</CardBody>}
  footer={<CardFooter>Actions</CardFooter>}
/>
```

**Current implementation:**
```tsx
// Most components use children, but some accept specific props
<Alert
  title="Error"
  message="Something went wrong"
  action={<Button>Retry</Button>}
/>
```

**Components using this pattern:**
- `Alert` (title, message, action)
- `Modal` (title, children)
- `FormField` (label, error, helpText, children)

### 6. Higher-Order Components (HOCs)

**Pattern:** Function that takes a component and returns an enhanced component.

**When to use:** When you need to add cross-cutting concerns (e.g., error boundaries, loading states).

**Example:**
```tsx
const EnhancedComponent = withErrorBoundary(MyComponent);
```

**Current usage:** `ErrorBoundary` wraps components.

### 7. Hook-Based Composition

**Pattern:** Share logic through custom hooks, components use hooks independently.

**When to use:** When logic needs to be shared but components should remain independent.

**Example:**
```tsx
function MyComponent() {
  const { isOpen, toggle } = useDisclosure();
  const { value, onChange } = useLocalStorage('key', 'default');
  
  return <div>...</div>;
}
```

**Hooks available:**
- `useTilt` - 3D tilt effects
- `useParticles` - Particle animations
- `useMagnetic` - Magnetic pull effects
- `useMediaQuery` - Responsive breakpoints
- `useClickOutside` - Click outside detection
- `useLocalStorage` - Persistent state
- `useIntersectionObserver` - Scroll visibility

## Best Practices

### 1. Prefer Composition Over Configuration

```tsx
// ✅ Good - Composable
<Stack gap="md" direction="column">
  <Card>Item 1</Card>
  <Card>Item 2</Card>
</Stack>

// ❌ Avoid - Over-configured
<CardList items={items} gap="md" direction="column" />
```

### 2. Keep Components Focused

```tsx
// ✅ Good - Single responsibility
<FormField label="Email" error={error}>
  <BlobInput type="email" />
</FormField>

// ❌ Avoid - Too many responsibilities
<FormInputWithLabelAndError type="email" label="Email" error={error} />
```

### 3. Use Children for Flexibility

```tsx
// ✅ Good - Flexible
<Surface>
  {customContent}
</Surface>

// ❌ Avoid - Rigid
<Surface content={customContent} />
```

### 4. Expose State When Needed

```tsx
// ✅ Good - Exposes state for composition
<Accordion
  items={items}
  onItemToggle={(id, isOpen) => {
    // Can react to state changes
  }}
/>

// ❌ Avoid - Hidden state
<Accordion items={items} /> // No way to know state
```

### 5. Support Both Controlled and Uncontrolled

```tsx
// ✅ Good - Flexible
<Select
  value={controlled ? value : undefined}
  defaultValue={controlled ? undefined : 'default'}
  onChange={onChange}
/>

// ❌ Avoid - Only controlled
<Select value={value} onChange={onChange} /> // Must manage state
```

## Common Composition Examples

### Form Composition

```tsx
<FormField
  label="Email Address"
  error={errors.email}
  helpText="We'll never share your email"
>
  <BlobInput
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
</FormField>
```

### Layout Composition

```tsx
<Container maxWidth="xl" padding="lg">
  <Stack gap="lg" direction="column">
    <Card>
      <HeadingM>Section 1</HeadingM>
      <Body>Content</Body>
    </Card>
    <Card>
      <HeadingM>Section 2</HeadingM>
      <Body>Content</Body>
    </Card>
  </Stack>
</Container>
```

### Modal Composition

```tsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Confirm Action"
>
  <Stack gap="md">
    <Body>Are you sure you want to proceed?</Body>
    <Stack gap="sm" direction="row" justify="end">
      <RippleButton onClick={() => setIsOpen(false)}>Cancel</RippleButton>
      <RippleButton onClick={handleConfirm}>Confirm</RippleButton>
    </Stack>
  </Stack>
</Modal>
```

### Card Composition

```tsx
<Card
  variant="interactive"
  texture="grain"
  shadow="2"
  onClick={handleClick}
>
  <Stack gap="md">
    <Avatar name="John Doe" size="lg" />
    <HeadingS>John Doe</HeadingS>
    <Body>Software Engineer</Body>
    <Divider />
    <RippleButton>Contact</RippleButton>
  </Stack>
</Card>
```

### Navigation Composition

```tsx
<Stack gap="md" direction="row" align="center">
  <Breadcrumb items={breadcrumbItems} />
  <Divider orientation="vertical" />
  <Pagination
    currentPage={page}
    totalPages={totalPages}
    onPageChange={setPage}
  />
</Stack>
```

## Anti-Patterns to Avoid

### 1. Prop Drilling

```tsx
// ❌ Bad - Props passed through many layers
<Parent theme={theme}>
  <Child theme={theme}>
    <Grandchild theme={theme} />
  </Child>
</Parent>

// ✅ Good - Use context or composition
<ThemeProvider theme={theme}>
  <Parent>
    <Child>
      <Grandchild />
    </Child>
  </Parent>
</ThemeProvider>
```

### 2. Over-Abstracted Components

```tsx
// ❌ Bad - Too abstract, loses flexibility
<GenericComponent
  type="card"
  variant="interactive"
  content={content}
  actions={actions}
/>

// ✅ Good - Compose from primitives
<Card variant="interactive">
  {content}
  <Stack direction="row" gap="sm">
    {actions}
  </Stack>
</Card>
```

### 3. Tight Coupling

```tsx
// ❌ Bad - Components tightly coupled
<CardWithButton onClick={handleClick} />

// ✅ Good - Composed independently
<Card>
  <RippleButton onClick={handleClick}>Action</RippleButton>
</Card>
```

## Migration Guide

When refactoring components to use composition:

1. **Identify responsibilities** - What does the component do?
2. **Extract primitives** - Can parts be separate components?
3. **Use children** - Replace config props with children
4. **Support composition** - Allow components to be nested
5. **Maintain API** - Keep backward compatibility during migration

## References

- React Composition Patterns: https://react.dev/learn/passing-data-deeply-with-context
- Component Design Patterns: https://kentcdodds.com/blog/compound-components-with-react-hooks
- Design System Best Practices: https://www.designsystems.com/

