# Sticker Snack

A delightful design system and component library for sticker e-commerce, built with React, TypeScript, and Tailwind CSS.

## Features

- 🎨 Comprehensive design system with style guide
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

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
pnpm build
# or
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
pnpm preview
# or
npm run preview
```

## Project Structure

```
sticker-snack/
├── components/          # React components
│   └── styleguide/     # Style guide sections
├── hooks/              # Custom React hooks
├── pages/              # Page components
├── App.tsx             # Main application component
├── types.ts            # TypeScript type definitions
└── vite.config.ts      # Vite configuration
```

## Development

The app includes a comprehensive style guide accessible via the navigation. The main application features:

- **Store View**: Browse and filter stickers
- **Deliveries**: Track orders
- **Style Guide**: Explore the design system

## License

Private project
