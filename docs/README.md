# Documentation Index

This directory contains documentation for the UI Primitives architecture and related systems.

## UI Primitives Documentation

### Getting Started

- **[Migration Guide](./ui-primitives-migration.md)** - Step-by-step guide for migrating to UI Primitives
- **[API Documentation](./ui-primitives-api.md)** - Complete API reference for all primitives
- **[Composition Guide](./ui-primitives-composition.md)** - How to compose primitives into complex components
- **[Breaking Changes](./ui-primitives-breaking-changes.md)** - List of breaking changes and migration paths

### Quick Links

- **Primitives Location:** `components/ui/`
- **Central Export:** `components/ui/index.ts`
- **Shared Types:** `components/ui/types.ts`
- **Utilities:** `components/ui/utils.ts`

## Other Documentation

- **[Accessibility Guide](./accessibility-guide.md)** - Accessibility standards and practices
- **[Component API Standards](./component-api-standards.md)** - API design guidelines
- **[Component Composition](./component-composition.md)** - General composition patterns
- **[Responsive Design](./responsive-design.md)** - Responsive design principles
- **[Theme System](./theme-system.md)** - Design tokens and theming
- **[Visual Testing Checklist](./visual-testing-checklist.md)** - Visual regression testing guide

## Architecture Overview

```
Design Language (Tokens)
    ↓
UI Primitives (components/ui/)
    ↓
Component System (components/)
    ↓
Blocks & Pages
```

## Key Concepts

### Primitives

Atomic, reusable building blocks that provide:
- Consistent styling
- Shared design tokens
- Type safety
- Accessibility

### Composition

Build complex components by composing primitives:
- Start with primitives
- Preserve specialized behavior
- Compose, don't duplicate

### Backwards Compatibility

- Deprecated components re-export with warnings
- Gradual migration path
- No breaking changes (yet)

## Need Help?

1. Check the [Migration Guide](./ui-primitives-migration.md) for step-by-step instructions
2. Review [API Documentation](./ui-primitives-api.md) for component details
3. See [Composition Guide](./ui-primitives-composition.md) for examples
4. Check [Breaking Changes](./ui-primitives-breaking-changes.md) for migration issues

