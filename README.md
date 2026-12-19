# Snack UI

**Build a sticker storefront with reusable React components.** Snack UI provides a TypeScript and Tailwind component library with a style guide.

[![package](https://img.shields.io/badge/package-2.4.0-1bb39c)](package.json)

## Features

- 🎨 Design system with a style guide
- 🛍️ E-commerce interface with product cards, cart, and orders
- 🎭 Interactive components with blob animations and magnetic effects
- 📱 Responsive design with mobile-first approach
- ♿ Accessibility-focused with keyboard navigation and screen reader support

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling (via CDN)
- **Font Awesome** - Icons

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- pnpm (or npm/yarn)

### Installation

1. Install dependencies:
   ```bash
   pnpm install
   # or
   npm install
   ```

2. Run the development server:
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:3333`

### Build for Production

```bash
pnpm build
# or
npm run build
```

The built files will be in the `dist` directory.

### Checks

```bash
pnpm type-check          # tsc --noEmit
pnpm test:visual         # Playwright visual regression tests
pnpm test:visual:update  # update snapshots
```

### Preview Production Build

```bash
pnpm preview
# or
npm run preview
```

## Project Structure

```
snack-ui/
├── components/         # React components
│   └── ui/             # Shared UI primitives
├── hooks/              # Custom React hooks
├── pages/              # Page components
├── utils/              # Helpers: animations, formatting, validation, keyboard, theme
├── types/, types.ts    # TypeScript type definitions
├── docs/               # Component API, composition and accessibility docs (see docs/README.md)
├── tests/visual/       # Playwright visual regression specs and snapshots
├── App.tsx             # Main application component
└── vite.config.ts      # Vite configuration
```

## Development

The app includes a comprehensive style guide accessible via the navigation. The main application features:

- **Store View**: Browse and filter stickers
- **Deliveries**: Track orders
- **Style Guide**: Explore the design system

## Design Tokens

This project uses CSS custom properties (design tokens) for consistent styling across all components. All tokens are defined in `index.html` and should be used instead of hardcoded values.

### Usage Guidelines

**Always prefer tokens over hardcoded values:**
- ✅ `rounded-[var(--radius-xl)]` instead of `rounded-[2.5rem]`
- ✅ `shadow-[var(--shadow-2)]` instead of `shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)]`
- ✅ `duration-[var(--duration-base)]` instead of `duration-200`
- ✅ `ease-[var(--ease-out)]` instead of `ease-out`

### Available Token Categories

#### Colors
- **Brand**: `--primary` (Punch pink)
- **Accents**: `--cyan`, `--lime`, `--banana`, `--ultra`, `--orange`
- **Status**: `--status-success`, `--status-error`, `--status-warning`, `--status-info`
- **Neutrals**: `--blackberry`, `--surface`, `--canvas`, `--overlay`

#### Border Radius
- `--radius-xs` (8px) - Small elements
- `--radius-sm` (16px) - Buttons, inputs
- `--radius-md` (24px) - Cards
- `--radius-lg` (32px) - Large cards
- `--radius-xl` (40px) - Signature "sticker cut"
- `--radius-2xl` (48px) - Modals, containers
- `--radius-full` - Fully rounded

#### Shadows
- `--shadow-1` - Level 1: Grounded
- `--shadow-2` - Level 2: Interactive
- `--shadow-3` - Level 3: Elevated
- `--shadow-glass` - Floating controls

#### Timing & Easing
- **Durations**: `--duration-fast`, `--duration-base`, `--duration-slow`, `--duration-slower`, `--duration-slowest`
- **Easing**: `--ease-out`, `--ease-spring`, `--ease-bounce`

#### Spacing
- `--space-xs` through `--space-3xl` (4px to 64px)

#### Z-Index
- `--z-base`, `--z-raised`, `--z-dropdown`, `--z-sticky`, `--z-modal`, `--z-toast`, `--z-tooltip`

### Component Usage

#### Using Tokens in Tailwind Classes

```tsx
// Border radius
<div className="rounded-[var(--radius-xl)]">Content</div>

// Shadows
<div className="shadow-[var(--shadow-2)]">Card</div>

// Transitions
<div className="transition-all duration-[var(--duration-base)] ease-[var(--ease-out)]">
  Animated
</div>
```

#### Using Tokens in Inline Styles

```tsx
<div style={{
  borderRadius: 'var(--radius-xl)',
  boxShadow: 'var(--shadow-2)',
  transition: 'all var(--duration-base) var(--ease-out)'
}}>
  Content
</div>
```

### Shared UI Components

The project includes reusable UI components in `components/ui/`:

- **Card** - Base card with tilt effects, textures, and shadows
- **Surface** - Simple surface component for panels and sections
- **Container** - Layout container with max-width and padding
- **Modal** - Modal/dialog component with focus trap
- **Grid** - Flexible grid layout system
- **Stack** - Vertical/horizontal stacking component
- **Tooltip** - Contextual tooltip with positioning
- **Popover** - Interactive popover component
- **Avatar** - User avatar with fallback
- **Divider** - Visual separator
- **ScrollArea** - Custom scrollable area
- **Accordion** - Collapsible sections
- **Breadcrumb** - Navigation hierarchy
- **Pagination** - Page navigation
- **Alert** - Notification alerts
- **LoadingSpinner** - Loading indicator

### Custom Hooks

Reusable hooks in `hooks/`:

- **useTilt** - 3D tilt effect for interactive elements
- **useParticles** - Particle animation system
- **useMagnetic** - Magnetic pull effect
- **useBlobAnimation** - Blob background animation
- **useVerticalMorph** - Form input state management
- **useYumYum** - Cookie eating animation (specialized)
- **useMediaQuery** - Responsive breakpoint detection
- **useClickOutside** - Click outside detection
- **useIntersectionObserver** - Scroll-based visibility
- **useLocalStorage** - Persistent state management

### Utility Functions

Utility functions in `utils/`:

- **animations.ts** - Animation helpers and keyframes
- **formatting.ts** - Currency, date, and number formatting
- **validation.ts** - Input validation functions
- **helpers.ts** - General utility functions (debounce, throttle, etc.)

## License

No license file is included in this repository, so no permission to reuse the code is granted. All rights reserved.
