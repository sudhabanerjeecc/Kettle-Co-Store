import { useState, useEffect } from 'react';
import { StateDashboard, type PDPState } from './components/StateDashboard';
import { ImageGallery, type ProductImage } from './components/ImageGallery';
import { ProductInfo, type ProductVariant } from './components/ProductInfo';
import { SpecsAndBadges } from './components/SpecsAndBadges';
import { Toast } from './components/Toast';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { ShoppingBag, RefreshCw, ChevronRight } from 'lucide-react';

const VARIANTS: ProductVariant[] = [
  { id: 'copper', name: 'Copper', colorCode: '#c2703d', inStock: true },
  { id: 'black', name: 'Matte Black', colorCode: '#1a1a1a', inStock: true },
  { id: 'cream', name: 'Cream', colorCode: '#fcf8f2', inStock: false }, // Out of stock variant
];

// Helper to get image array based on active variant
const getImagesForVariant = (variantId: string): ProductImage[] => {
  const imagesMap: Record<string, ProductImage[]> = {
    copper: [
      { id: 'c1', url: '/images/kettle_copper_hero.png', alt: 'Aurora Pour-Over Kettle in warm polished copper finish' },
      { id: 'c2', url: '/images/kettle_copper_detail.png', alt: 'Close-up of the Aurora Kettle hand-carved solid oak wood handle' },
      { id: 'c3', url: '/images/kettle_matte_black.png', alt: 'Aurora Pour-Over Kettle in Matte Black finish side view' },
      { id: 'c4', url: '/images/kettle_cream.png', alt: 'Aurora Pour-Over Kettle in Cream finish' },
    ],
    black: [
      { id: 'b1', url: '/images/kettle_matte_black.png', alt: 'Aurora Pour-Over Kettle in Matte Black finish' },
      { id: 'b2', url: '/images/kettle_copper_detail.png', alt: 'Close-up of the Aurora Kettle hand-carved solid oak wood handle' },
      { id: 'b3', url: '/images/kettle_copper_hero.png', alt: 'Aurora Pour-Over Kettle in warm polished copper finish' },
      { id: 'b4', url: '/images/kettle_cream.png', alt: 'Aurora Pour-Over Kettle in Cream finish' },
    ],
    cream: [
      { id: 'cr1', url: '/images/kettle_cream.png', alt: 'Aurora Pour-Over Kettle in Cream finish' },
      { id: 'cr2', url: '/images/kettle_copper_detail.png', alt: 'Close-up of the Aurora Kettle hand-carved solid oak wood handle' },
      { id: 'cr3', url: '/images/kettle_copper_hero.png', alt: 'Aurora Pour-Over Kettle in warm polished copper finish' },
      { id: 'cr4', url: '/images/kettle_matte_black.png', alt: 'Aurora Pour-Over Kettle in Matte Black finish' },
    ],
  };

  return imagesMap[variantId] || imagesMap.copper;
};

function App() {
  const [currentState, setCurrentState] = useState<PDPState>('normal');
  const [activeVariantId, setActiveVariantId] = useState<string>('copper');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  
  // Toast State
  const [isToastVisible, setIsToastVisible] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [toastSubmessage, setToastSubmessage] = useState<string>('');

  // Sync index to 0 when variant changes
  useEffect(() => {
    setActiveIndex(0);
  }, [activeVariantId]);

  const activeImages = getImagesForVariant(activeVariantId);
  const activeVariant = VARIANTS.find((v) => v.id === activeVariantId) || VARIANTS[0];

  const handleAddToCart = () => {
    if (!activeVariant.inStock) return;
    
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex((item) => item.id === activeVariant.id);
      if (existingItemIndex > -1) {
        const newItems = [...prevItems];
        newItems[existingItemIndex].quantity += quantity;
        return newItems;
      } else {
        return [
          ...prevItems,
          {
            id: activeVariant.id,
            name: 'Aurora Pour-Over Kettle',
            variantName: activeVariant.name,
            price: 95,
            quantity: quantity,
            imageUrl: activeImages[0].url,
          },
        ];
      }
    });

    setToastMessage('Item Added to Cart');
    setToastSubmessage(`${quantity} × Aurora Pour-Over Kettle (${activeVariant.name}) - £${95 * quantity}`);
    setIsToastVisible(true);
    setIsCartOpen(true);
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearAll = () => {
    setCartItems([]);
  };

  const handleTriggerToastManually = () => {
    setToastMessage('Demo Notification');
    setToastSubmessage(`Successfully completed a mock validation action.`);
    setIsToastVisible(true);
  };

  // Keyboard navigation for variants
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (currentState !== 'normal') return;
    
    if (e.key === 'c' || e.key === 'C') {
      setActiveVariantId('copper');
    } else if (e.key === 'b' || e.key === 'B') {
      setActiveVariantId('black');
    } else if (e.key === 'r' || e.key === 'R') {
      setActiveVariantId('cream');
    }
  };

  return (
    <div 
      className="min-h-screen bg-cream flex flex-col font-sans relative"
      onKeyDown={handleKeyDown}
    >
      {/* State controls bar for evaluators */}
      <StateDashboard
        currentState={currentState}
        onChangeState={setCurrentState}
        onTriggerToast={handleTriggerToastManually}
      />

      {/* Main header block */}
      <header className="border-b border-espresso/10 bg-cream-light/85 backdrop-blur-md sticky top-0 z-30 py-4 px-6 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-1.5 cursor-pointer">
            <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-espresso">
              Kettle & Co.
            </span>
          </div>

          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-8">
            <a href="#" className="text-xs font-semibold uppercase tracking-wider text-espresso/70 hover:text-espresso transition-colors">Shop</a>
            <a href="#" className="text-xs font-semibold uppercase tracking-wider text-espresso/70 hover:text-espresso transition-colors">Our Story</a>
            <a href="#" className="text-xs font-semibold uppercase tracking-wider text-espresso/70 hover:text-espresso transition-colors">Journal</a>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-espresso hover:text-copper transition-colors cursor-pointer"
              aria-label="View Shopping Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-copper text-[8px] font-bold text-cream">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 md:py-12 md:px-8">
        {/* Breadcrumb - Hidden in Loading, Empty, or Error states */}
        {currentState === 'normal' && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-espresso/60 mb-8">
            <a href="#" className="hover:text-espresso">Home</a>
            <ChevronRight className="h-3.5 w-3.5" />
            <a href="#" className="hover:text-espresso">Kettles</a>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-espresso font-medium" aria-current="page">Aurora Pour-Over Kettle</span>
          </nav>
        )}

        {/* --- ERROR STATE --- */}
        {currentState === 'error' && (
          <div className="flex flex-col items-center justify-center py-20 text-center max-w-md mx-auto">
            <div className="h-14 w-14 rounded-full bg-copper/10 text-copper flex items-center justify-center mb-6">
              <RefreshCw className="h-7 w-7 animate-pulse" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-espresso mb-3">Unable to Load Product</h2>
            <p className="text-sm text-espresso/70 leading-relaxed mb-8">
              A connection timeout occurred while retrieving the product specification details from the Kettle & Co. servers.
            </p>
            <button
              onClick={() => setCurrentState('normal')}
              className="px-6 py-3 rounded-md bg-espresso hover:bg-espresso-light text-cream text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
            >
              Retry Connection
            </button>
          </div>
        )}

        {/* --- EMPTY STATE --- */}
        {currentState === 'empty' && (
          <div className="flex flex-col items-center justify-center py-20 text-center max-w-md mx-auto">
            <div className="h-14 w-14 rounded-full bg-cream-dark/50 text-espresso/40 flex items-center justify-center mb-6">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-espresso mb-3">Collection Archived</h2>
            <p className="text-sm text-espresso/70 leading-relaxed mb-8">
              The requested "Aurora" collection has been archived and is no longer active in our inventory.
            </p>
            <button
              onClick={() => setCurrentState('normal')}
              className="px-6 py-3 rounded-md bg-espresso hover:bg-espresso-light text-cream text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
            >
              Reset Page
            </button>
          </div>
        )}

        {/* --- NORMAL OR LOADING STATES --- */}
        {(currentState === 'normal' || currentState === 'loading') && (
          <div className="flex flex-col gap-12 md:gap-16">
            {/* Top Section: Gallery + Product Info */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16 items-start">
              {/* Left Column: Image Gallery */}
              <div className="md:col-span-6 lg:col-span-7">
                <ImageGallery
                  images={activeImages}
                  activeIndex={activeIndex}
                  onSelectImage={setActiveIndex}
                  isLoading={currentState === 'loading'}
                />
              </div>

              {/* Right Column: Info Details */}
              <div className="md:col-span-6 lg:col-span-5">
                <ProductInfo
                  title="Aurora Pour-Over Kettle"
                  price="£95"
                  rating={4.8}
                  reviewCount={142}
                  description="A work of pure sensory craft. The Aurora blends precision pour-control with tactile organic materials. Featuring an ultra-precise counterbalanced gooseneck spout and a carved solid oak handle for an effortless morning ritual."
                  variants={VARIANTS}
                  activeVariantId={activeVariantId}
                  onSelectVariant={setActiveVariantId}
                  quantity={quantity}
                  onSetQuantity={setQuantity}
                  onAddToCart={handleAddToCart}
                  isLoading={currentState === 'loading'}
                />
              </div>
            </div>

            <hr className="border-espresso/10" />

            {/* Bottom Section: Specifications and Badges */}
            <SpecsAndBadges isLoading={currentState === 'loading'} />
          </div>
        )}
      </main>

      {/* Brand Footer */}
      <footer className="border-t border-espresso/10 bg-cream-light py-8 px-6 mt-16 text-center text-xs text-espresso/50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Kettle & Co. Crafting calm mornings.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Accessibility Statement</a>
          </div>
        </div>
      </footer>

      {/* Success Notification Toast */}
      <Toast
        message={toastMessage}
        submessage={toastSubmessage}
        isVisible={isToastVisible}
        onClose={() => setIsToastVisible(false)}
      />

      {/* Cart Drawer Panel */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveItem}
        onClearAll={handleClearAll}
      />
    </div>
  );
}

export default App;
