import { useState } from 'react';
import { MouseFinishId, PadOptionId } from './utils/powerLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SmartBypassSection } from './components/SmartBypassSection';
import { DualPadSection } from './components/DualPadSection';
import { EngineeringExplodedSection } from './components/EngineeringExplodedSection';
import { TestLabSection } from './components/TestLabSection';
import { PricingAndPreorderSection } from './components/PricingAndPreorderSection';
import { CartDrawer, CartItem } from './components/CartDrawer';

export default function App() {
  const [selectedFinish, setSelectedFinish] = useState<MouseFinishId>('karbon-siyah');
  const [selectedPad, setSelectedPad] = useState<PadOptionId>('flex-pad');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleAddToCart = (finish: MouseFinishId, pad: PadOptionId) => {
    const id = `${finish}:${pad}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...prev, { id, finish, pad, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSelectPadAndScroll = (pad: 'flex-pad' | 'base-platform') => {
    setSelectedPad(pad);
    const heroEl = document.getElementById('tasarim');
    heroEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleApplyRecommendedSetup = () => {
    setSelectedFinish('karbon-siyah');
    setSelectedPad('flex-pad');
    const heroEl = document.getElementById('tasarim');
    heroEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#07080B] text-zinc-100">
      <Navbar cartCount={totalCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        <HeroSection
          selectedFinish={selectedFinish}
          onSelectFinish={setSelectedFinish}
          selectedPad={selectedPad}
          onSelectPad={setSelectedPad}
          onAddToCart={handleAddToCart}
        />

        <SmartBypassSection />

        <DualPadSection
          selectedPad={selectedPad}
          onSelectPadAndScroll={handleSelectPadAndScroll}
        />

        <EngineeringExplodedSection />

        <TestLabSection onApplyRecommendedSetup={handleApplyRecommendedSetup} />

        <PricingAndPreorderSection
          selectedFinish={selectedFinish}
          onAddToCart={handleAddToCart}
        />
      </main>

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
