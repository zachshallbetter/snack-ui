
import React, { useState, useMemo, Suspense, useCallback, useEffect } from 'react';
import { ProductCard, CardAspectRatio } from './components/ProductCard';
import { OrderCard } from './components/OrderCard';
import { FloatingControls } from './components/FloatingControls';
import { CartDrawer } from './components/CartDrawer';
import { Toast } from './components/Toast';
import { PageHeader } from './components/PageHeader';
import { EmptyState } from './components/EmptyState';
import { InteractiveBackground } from './components/InteractiveBackground';
import { ProductCardSkeleton } from './components/ProductCardSkeleton';
import { OrderCardSkeleton } from './components/OrderCardSkeleton';
import { ScrollToTop } from './components/ScrollToTop';
import { KeyboardShortcuts } from './components/KeyboardShortcuts';
import { Confetti } from './components/Confetti';
import { FilterMode, ViewMode, Product, Order, CartItem } from './types';

// Lazy Load the StyleGuide to reduce initial bundle size
const StyleGuidePage = React.lazy(() => import('./pages/styleguide').then(module => ({ default: module.StyleGuidePage })));

// Mock Data - Reset to Neutral Base to allow State Colors (Yellow/Cyan) to pop
const INITIAL_PRODUCTS: Product[] = [
  { 
      id: '1', 
      name: 'Pizza Slice', 
      type: 'Toy • Kiss-Cut', 
      price: 12.99, 
      image: '🍕', 
      isSaved: false, 
      color: 'bg-white', 
      texture: 'glossy',
      description: 'A cheesy delight straight from the oven. This kiss-cut sticker features high-gloss lamination and extra pepperoni for that authentic greasy look without the mess.',
      materials: ['Glossy Vinyl', 'Waterproof', 'UV Resistant'],
      dimensions: '3.2" x 3.0"'
  }, 
  { 
      id: '2', 
      name: 'Peanut Brittle', 
      type: 'Flat • Kiss-Cut', 
      price: 8.99, 
      image: '🥜', 
      isSaved: true, 
      color: 'bg-white', 
      texture: 'grain',
      description: 'Crunchy, sweet, and sticky. Our peanut brittle sticker uses a textured grain finish to simulate the rough surface of the real snack.',
      materials: ['Matte Paper', 'Textured', 'Eco-Friendly'],
      dimensions: '2.5" x 3.5"'
  }, 
  { 
      id: '3', 
      name: 'Cosmic Donut', 
      type: 'Holographic', 
      price: 14.50, 
      image: '🍩', 
      isSaved: true, 
      color: 'bg-white', 
      texture: 'holographic',
      description: 'Intergalactic sprinkles on a void-glazed donut. The holographic finish reflects a full spectrum of colors when hit by light.',
      materials: ['Holographic Vinyl', 'Prismatic', 'Durable'],
      dimensions: '3.0" x 3.0"'
  },
  { 
      id: '4', 
      name: 'Cool Cookie', 
      type: 'Holographic', 
      price: 5.99, 
      image: '🍪', 
      isSaved: false, 
      color: 'bg-white', 
      texture: 'holographic',
      description: 'One cool cookie. A classic chocolate chip design enhanced with subtle holographic flakes in the chocolate chunks.',
      materials: ['Holographic', 'Die-Cut'],
      dimensions: '2.8" x 2.8"'
  }, 
  { 
      id: '5', 
      name: 'Avocado', 
      type: 'Vinyl • Die-Cut', 
      price: 7.99, 
      image: '🥑', 
      isSaved: false, 
      color: 'bg-white', 
      texture: 'glossy',
      description: 'Fresh from the grove. Perfect green gradients and a smooth glossy finish make this avocado pop on any laptop.',
      materials: ['Glossy Vinyl', 'Weatherproof'],
      dimensions: '2.5" x 3.2"'
  }, 
  { 
      id: '6', 
      name: 'Rainbow', 
      type: 'Glitter • Sheet', 
      price: 18.00, 
      image: '🌈', 
      isSaved: true, 
      color: 'bg-white', 
      texture: 'glitter',
      description: 'Full spectrum happiness. This sticker uses a heavy glitter overlay that sparkles intensely under direct light.',
      materials: ['Glitter Vinyl', 'Heavy Duty'],
      dimensions: '4.0" x 2.5"'
  }, 
  { 
      id: '7', 
      name: 'Hot Dog', 
      type: 'Puffy • Sticker', 
      price: 6.50, 
      image: '🌭', 
      isSaved: false, 
      color: 'bg-white', 
      texture: 'glossy',
      description: 'A stadium classic. Thick die-cut vinyl with a high-gloss coat.',
      materials: ['Glossy Vinyl'],
      dimensions: '3.5" x 1.5"'
  },
  { 
      id: '8', 
      name: 'Boba Tea', 
      type: 'Clear • Vinyl', 
      price: 9.99, 
      image: '🧋', 
      isSaved: false, 
      color: 'bg-white', 
      texture: 'glossy',
      description: 'Tapioca pearls visible through a clear vinyl backing. Perfect for glass water bottles.',
      materials: ['Clear Vinyl', 'Transparent'],
      dimensions: '2.0" x 3.8"'
  }, 
];

const MOCK_ORDERS: Order[] = [
  { id: 'ORD-001', status: 'shipped', date: '2024-01-15', tracking: '1Z999AA10123456784', address: '123 Main Street, New York, NY 10001', items: 3, total: 24.99 },
  { id: 'ORD-002', status: 'delivered', date: '2024-01-10', tracking: '1Z999AA10123456785', address: '123 Main Street, New York, NY 10001', items: 5, total: 39.99 },
  { id: 'ORD-003', status: 'processing', date: '2024-01-05', address: '456 Oak Avenue, Los Angeles, CA 90001', items: 2, total: 19.99 },
];

const App: React.FC = () => {
  // App State
  const [viewMode, setViewMode] = useState<ViewMode>('styleguide');
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [cartOpen, setCartOpen] = useState(false);
  const [cardShape, setCardShape] = useState<CardAspectRatio>('portrait');
  
  // Store Features State
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Toast State
  const [activeToast, setActiveToast] = useState<{ title: string; message: string; type: 'success' | 'info' } | null>(null);

  // Helper to get quantity in cart (aggregates all sizes for a product)
  const getProductQuantity = useCallback((productId: string) => {
      return cart.filter(item => item.id.split('-')[0] === productId).reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  // Filter Logic
  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      // 1. Search Filter
      if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      
      // 2. Mode Filter
      if (filterMode === 'saved') return p.isSaved;
      if (filterMode === 'history') return false; // Mock empty history for now
      
      return true;
    });
  }, [searchQuery, filterMode, products]);

  const showToast = useCallback((title: string, message: string, type: 'success' | 'info' = 'success') => {
      setActiveToast({ title, message, type });
      setTimeout(() => setActiveToast(null), 3000);
  }, []);

  const [showConfetti, setShowConfetti] = useState(false);

  const handleAddToCart = useCallback((product: Product, size: string = 'Medium') => {
    const cartItemId = `${product.id}-${size}`; 

    setCart(prev => {
      const existing = prev.find(item => item.id === cartItemId);
      if (existing) {
        return prev.map(item => item.id === cartItemId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { 
          ...product, 
          id: cartItemId, 
          selectedSize: size,
          quantity: 1,
      }];
    });
    
    // Trigger confetti for first add
    if (!cart.find(item => item.id.split('-')[0] === product.id)) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
    
    showToast('Added to Stash', `${product.name} (${size}) added.`);
  }, [showToast, cart]);

  const handleToggleSave = useCallback((product: Product) => {
      setProducts(prev => prev.map(p => 
          p.id === product.id ? { ...p, isSaved: !p.isSaved } : p
      ));
      
      if (!product.isSaved) {
          showToast('Saved to Collection', `${product.name} is now in your favorites.`);
      }
  }, [showToast]);

  const handleUpdateQuantity = (id: string, delta: number) => {
      setCart(prev => prev.map(item => {
          if (item.id === id) {
              const newQty = Math.max(1, item.quantity + delta);
              return { ...item, quantity: newQty };
          }
          return item;
      }));
  };

  const handleRemoveFromCart = (id: string) => {
      setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleClearCart = () => {
      setCart([]);
      showToast('Cart Cleared', 'Your stash has been emptied.', 'info');
  };

  // Keyboard shortcuts for better accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      // Cmd/Ctrl + B: Open cart
      if ((e.metaKey || e.ctrlKey) && e.key === 'b') {
        e.preventDefault();
        if (!cartOpen) {
          setCartOpen(true);
        }
        return;
      }

      // Escape: Close cart if open
      if (e.key === 'Escape' && cartOpen) {
        setCartOpen(false);
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [cartOpen]);

  // HEADER LOGIC
  const renderHeader = () => {
      if (viewMode === 'styleguide') return null;

      if (viewMode === 'deliveries') {
          return (
              <PageHeader 
                  section="Personal Workspace" 
                  title="Deliveries" 
                  count={MOCK_ORDERS.length} 
                  countLabel="Orders" 
                  colorTheme="blue"
              />
          );
      }
      
      if (filterMode === 'saved') {
          return (
              <PageHeader 
                  section="Personal Workspace" 
                  title="Saved Collection" 
                  count={filteredProducts.length} 
                  countLabel="Saved Stickers" 
                  colorTheme="orange"
              />
          );
      }

      if (filterMode === 'history') {
           return (
              <PageHeader 
                  section="Personal Workspace" 
                  title="Order History" 
                  count={0} 
                  countLabel="Past Items" 
                  colorTheme="purple"
              />
          );
      }

      return (
          <PageHeader 
              section="Personal Workspace" 
              title="My Pantry" 
              count={filteredProducts.length} 
              countLabel="Fresh Stickers" 
              colorTheme="pink"
          />
      );
  };

  return (
    <div 
      data-component="app" 
      className="min-h-screen text-gray-800 font-sans selection:bg-pink-100 flex overflow-hidden"
      style={{
        // Enable smooth scrolling for better UX
        scrollBehavior: 'smooth',
      } as React.CSSProperties}
    >
      
      {/* 
        GLOBAL STYLESHEET
      */}
      <style>{`
        :root {
            /* Input Ecology Tokens (Rail colors - component specific) */
            --rail-idle: #cbd5e1;   /* slate-300 */
            --rail-hover: #94a3b8;  /* slate-400 */
            --rail-focus: var(--primary);
            --rail-active: var(--primary);
            /* Note: Status colors (--status-error, --status-success, --status-loading) are now defined globally in index.html */
        }

        /* 1. PHYSICS & INTERACTION */
        /* Updated: Removed bouncy bezier and large scaling */
        .blob-btn {
          transition: all 0.2s ease-out;
          transform-origin: center;
          cursor: pointer;
          user-select: none;
          -webkit-font-smoothing: antialiased;
          backface-visibility: hidden;
        }
        .blob-btn:hover {
          /* transform: translateY(-2px); Disabled global hover transform */
          filter: brightness(1.02);
        }
        .blob-btn:active {
          transform: translateY(0) scale(0.98); /* Minimal squash */
          filter: brightness(0.95);
          transition-duration: 0.1s;
        }

        /* 2. REACTIONARY BORDERS -> REPLACED WITH LIFT & SHADOW */
        /* Standard transition for interactive elements */
        .border-reaction {
            transition: all 0.2s ease-out;
        }
        .border-reaction:hover, .border-reaction:focus-within {
            /* transform: translateY(-2px); Disabled global hover transform */
            box-shadow: 0 10px 30px -10px rgba(0,0,0,0.1);
        }
        
        /* Legacy alias */
        .border-subtle {
             box-shadow: 0 0 0 0 transparent;
             border-width: 0px;
             border-style: none;
             transition: all 0.2s ease-out;
        }
        .border-subtle:hover {
             /* transform: translateY(-1px); Disabled global hover transform */
             box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        
        /* Glass Edge - High opacity white for frosted glass borders on dark/colored bgs */
        .border-glass {
            box-shadow: inset 0 0 0 1px rgba(255,255,255,0.4);
            border-width: 0px;
            border-style: none;
        }

        .blob-panel {
          background-color: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          box-shadow: inset 0 0 0 1px rgba(0,0,0,0.04), 0 10px 40px -10px rgba(0, 0, 0, 0.05);
        }
        
        /* 3. UTILITY ANIMATIONS */
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.4s ease-out forwards;
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scaleIn {
          animation: scaleIn 0.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        
        @keyframes texture-slide {
          0% { background-position: 0 0; }
          100% { background-position: 60px 60px; }
        }
        .animate-texture-slide {
          animation: texture-slide 90s linear infinite;
        }
        
        @keyframes ripple {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 0.3; }
          100% { transform: translate(-50%, -50%) scale(15); opacity: 0; }
        }
        .animate-ripple {
          animation: ripple 0.6s ease-out forwards;
        }

        /* Shake Animation for Rejection/Error (Visceral "No") */
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20% { transform: translateX(-6px) rotate(-2deg); }
            40% { transform: translateX(6px) rotate(2deg); }
            60% { transform: translateX(-3px); }
            80% { transform: translateX(3px); }
        }
        .animate-shake {
            animation: shake 0.4s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
        }
        
        /* 3D Helpers */
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .shadow-depth { box-shadow: 0 10px 40px -10px rgba(0,0,0,0.05), 0 25px 50px -12px rgba(0,0,0,0.1); }
        
        /* ============================================
           DEPTH SYSTEM - Shadow Classes
           ============================================ */
        /* L0 Flat: No shadow */
        .shadow-l0 {
          box-shadow: none;
        }
        
        /* L1 Grounded: Cards, Panels, Inputs */
        .shadow-l1 {
          box-shadow: var(--shadow-1);
        }
        
        /* L2 Raised: Hover States, Active Elements */
        .shadow-l2 {
          box-shadow: var(--shadow-2);
        }
        
        /* L3 Floating: Modals, Toasts, Sticky Nav */
        .shadow-l3 {
          box-shadow: var(--shadow-3);
        }
        
        /* Glass/Floating: Special case for floating controls */
        .shadow-glass {
          box-shadow: var(--shadow-glass);
        }
        
        /* Inset Shadows: Pressed/Depressed States */
        .shadow-inset-1 {
          box-shadow: var(--shadow-inset-1);
        }
        
        .shadow-inset-2 {
          box-shadow: var(--shadow-inset-2);
        }
        
        .shadow-inset-3 {
          box-shadow: var(--shadow-inset-3);
        }
        
        /* Interactive shadow transitions */
        .shadow-interactive {
          transition: box-shadow var(--duration-base) var(--ease-out), transform var(--duration-base) var(--ease-out);
        }
        
        .shadow-interactive:hover {
          /* transform: translateY(-2px); Disabled global hover transform */
        }
        
        /* Prevent hover transforms on cards without shadow-interactive class */
        [data-component="card"]:not(.shadow-interactive):hover {
          transform: none !important;
        }
        
        /* Disable hover transforms on containers and non-interactive elements */
        div.group:hover:not(.shadow-interactive):not(button):not([role="button"]):not(a),
        div.group:hover:not(.shadow-interactive):not(button):not([role="button"]):not(a) > div,
        div.shadow-l1:hover:not(.shadow-interactive),
        div.shadow-l2:hover:not(.shadow-interactive),
        div.shadow-l3:hover:not(.shadow-interactive),
        section:hover:not(.shadow-interactive),
        main:hover:not(.shadow-interactive) {
          transform: none !important;
        }
        /* Re-enable transforms only for explicitly interactive elements and active states */
        .shadow-interactive:hover,
        .blob-btn:active,
        button:active,
        [role="button"]:active,
        a:active {
          transform: initial !important;
        }
        
        .shadow-interactive-l1:hover {
          box-shadow: var(--shadow-2);
        }
        
        .shadow-interactive-l2:hover {
          box-shadow: var(--shadow-3);
        }
        
        .shadow-interactive-l3:hover {
          box-shadow: var(--shadow-3);
        }
        
        /* Active state - return to ground */
        .shadow-interactive:active {
          transform: translateY(0);
        }
        
        /* Inset interactive states - pressed appearance */
        .shadow-inset-interactive {
          transition: box-shadow var(--duration-base) var(--ease-out), transform var(--duration-base) var(--ease-out);
        }
        
        .shadow-inset-interactive:active {
          transform: translateY(1px);
        }
        
        .shadow-inset-interactive-1:active {
          box-shadow: var(--shadow-inset-1);
        }
        
        .shadow-inset-interactive-2:active {
          box-shadow: var(--shadow-inset-2);
        }
        
        .shadow-inset-interactive-3:active {
          box-shadow: var(--shadow-inset-3);
        }
        
        /* Utilities */
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }

        /* 4. ACCESSIBILITY & FOCUS */
        *:focus-visible {
            outline: none;
            /* Enhanced focus ring with better visibility */
            box-shadow: 0 0 0 3px rgba(255, 71, 133, 0.25), 0 0 0 1px rgba(255, 71, 133, 0.5);
            border-radius: 4px; /* Fallback */
            transition: box-shadow 0.15s ease-out;
        }
        button:focus-visible, input:focus-visible, a:focus-visible, [role="button"]:focus-visible {
            border-radius: inherit;
        }
        /* Remove focus ring for mouse users, keep for keyboard */
        *:focus:not(:focus-visible) {
            outline: none;
            box-shadow: none;
        }

        /* Smooth scroll behavior */
        html {
            scroll-behavior: smooth;
        }

        /* Better selection colors */
        ::selection {
            background-color: rgba(255, 71, 133, 0.2);
            color: inherit;
        }
        ::-moz-selection {
            background-color: rgba(255, 71, 133, 0.2);
            color: inherit;
        }
        
        /* Enhanced focus states */
        *:focus-visible {
            outline: none;
            box-shadow: 0 0 0 3px rgba(255, 71, 133, 0.25), 0 0 0 1px rgba(255, 71, 133, 0.5);
            border-radius: 4px;
            transition: box-shadow 0.15s ease-out;
        }
        button:focus-visible, input:focus-visible, a:focus-visible, [role="button"]:focus-visible {
            border-radius: inherit;
        }
        /* Remove focus ring for mouse users, keep for keyboard */
        *:focus:not(:focus-visible) {
            outline: none;
            box-shadow: none;
        }

        /* 5. REDUCED MOTION */
        @media (prefers-reduced-motion: reduce) {
            *, ::before, ::after {
                animation-duration: 0.01ms !important;
                animation-iteration-count: 1 !important;
                transition-duration: 0.01ms !important;
                scroll-behavior: auto !important;
            }
            /* Disable parallax and complex animations */
            [data-component="interactive-background"] * {
                animation: none !important;
                transition: none !important;
            }
        }
      `}</style>

      {/* --- BACKGROUND LAYER --- */}
      <InteractiveBackground />

      {/* --- SKIP LINK (A11Y) --- */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-white focus:text-[var(--primary)] focus:rounded-xl focus:shadow-2xl focus:font-bold focus:outline-none focus:ring-4 focus:ring-pink-200"
      >
        Skip to main content
      </a>

      {/* 
        GLOBAL COMPONENTS: Dock & Cart
        Only show Dock if not in StyleGuide mode to avoid double nav 
      */}
      {viewMode !== 'styleguide' && (
          <FloatingControls
            onResetKey={() => {}}
            onClearPantry={handleClearCart}
            onDeliveries={() => setViewMode('deliveries')}
            onStyleGuide={() => setViewMode('styleguide')}
            videoEnabled={false}
            onToggleVideo={() => {}}
            filterMode={filterMode}
            onSetFilter={(mode) => {
                // If we are in 'deliveries', switch back to store when filtering
                if (viewMode === 'deliveries') setViewMode('store');
                setFilterMode(mode);
            }}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
            onOpenCart={() => setCartOpen(true)}
            cardShape={cardShape}
            onSetCardShape={setCardShape}
          />
      )}

      {/* Only render CartDrawer when not in StyleGuide mode */}
      {viewMode !== 'styleguide' && (
        <CartDrawer 
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          items={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemove={handleRemoveFromCart}
          onCheckout={() => showToast('Checkout Initiated', 'This feature is coming soon!', 'info')}
        />
      )}

      {/* Scroll to Top Button - Only show when not in StyleGuide mode */}
      {viewMode !== 'styleguide' && <ScrollToTop />}

      {/* Keyboard Shortcuts Help */}
      {viewMode !== 'styleguide' && <KeyboardShortcuts />}

      {/* Confetti Celebration */}
      {viewMode !== 'styleguide' && <Confetti trigger={showConfetti} />}

      {/* Global Toast - Only show when not in StyleGuide mode */}
      {viewMode !== 'styleguide' && activeToast && (
          <div 
            className="fixed bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 z-[110] px-4 w-full max-w-sm md:max-w-md"
            role="region"
            aria-label="Notifications"
          >
              <Toast 
                title={activeToast.title} 
                message={activeToast.message} 
                type={activeToast.type}
                onClose={() => setActiveToast(null)}
              />
          </div>
      )}

      {/* 
        MAIN CONTENT AREA 
      */}
      <main 
        id="main-content" 
        data-component="main-content" 
        className="flex-1 p-4 sm:p-6 md:p-12 lg:p-16 min-h-screen relative overflow-y-auto no-scrollbar w-full"
        style={{
          viewTransitionName: 'main-content',
        }}
      >
        
        {/* Dynamic Header */}
        <div className="max-w-7xl mx-auto">
            {renderHeader()}
        </div>

        {/* CONTENT SWITCHER */}
        <Suspense fallback={
            <div className="flex flex-col items-center justify-center min-h-[50vh]" role="status" aria-live="polite" aria-label="Loading">
                <div className="w-12 h-12 border-4 border-[var(--primary)] border-t-transparent rounded-full animate-spin mb-4" aria-hidden="true"></div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Loading Module...</span>
            </div>
        }>
            {viewMode === 'styleguide' && <StyleGuidePage />}
        </Suspense>

        <div className="max-w-7xl mx-auto">
          {viewMode === 'store' && (
            <>
              <div key={`${filterMode}-${cardShape}`} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6 md:gap-8 pb-20">
                {isLoading ? (
                  // Loading skeleton states
                  Array.from({ length: 8 }).map((_, index) => (
                    <ProductCardSkeleton 
                      key={`skeleton-${index}`}
                      aspectRatio={cardShape}
                    />
                  ))
                ) : filteredProducts.length > 0 ? (
                    filteredProducts.map((product, index) => (
                      <ProductCard 
                        key={product.id}
                        product={product}
                        index={index}
                        onAddToCart={handleAddToCart}
                        onToggleSave={handleToggleSave}
                        aspectRatio={cardShape}
                        // Pass total quantity for this product (aggregated across sizes) for the badge
                        cartQuantity={getProductQuantity(product.id)}
                      />
                    ))
                ) : (
                    <div className="col-span-full">
                        {filterMode === 'saved' ? (
                            <EmptyState 
                              icon="fa-star"
                              title="Your Collection is Empty"
                              description="Save your favorite stickers from the pantry to see them here."
                              colorTheme="orange"
                            />
                        ) : filterMode === 'history' ? (
                            <EmptyState 
                               icon="fa-history"
                               title="No History Yet"
                               description="Purchase some sticky goodness to start your collection."
                               colorTheme="purple"
                            />
                        ) : (
                            <EmptyState 
                               icon="fa-search"
                               title="No stickers found"
                               description="Try adjusting your search filters."
                               colorTheme="pink"
                            />
                        )}
                    </div>
                )}
              </div>
            </>
          )}
          
          {viewMode === 'deliveries' && (
            <div className="animate-fadeInUp max-w-4xl pb-20">
              {isLoading ? (
                <div className="space-y-6">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <OrderCardSkeleton key={`order-skeleton-${index}`} />
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {MOCK_ORDERS.map((order, index) => (
                    <OrderCard 
                      key={order.id} 
                      order={order}
                      style={{
                        animation: `fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards`,
                        animationDelay: `${index * 100}ms`,
                        opacity: 0
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
export default App;
