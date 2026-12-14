import { useState, useEffect } from 'react';
import { FLAVORS } from './data/catalog';
import { useBcvRate } from './hooks/useBcvRate';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import FlavorsShowcase from './components/FlavorsShowcase';
import BoxBuilder from './components/BoxBuilder';
import HowToOrder from './components/HowToOrder';
import OurStory from './components/OurStory';
import Reviews from './components/Reviews';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

export default function App() {
  const bcv = useBcvRate();

  const [activeSection, setActiveSection] = useState('sabores');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderSentNotice, setOrderSentNotice] = useState(false);

  useEffect(() => {
    const sections = ['sabores', 'box', 'donde', 'historia'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleIncrement = (flavorId) => {
    const flavor = FLAVORS.find((f) => f.id === flavorId);
    if (!flavor?.available) return;
    setCart((prev) => {
      const existing = prev.find((item) => item.flavorId === flavorId);
      if (existing) {
        return prev.map((item) =>
          item.flavorId === flavorId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { flavorId, quantity: 1 }];
    });
  };

  const handleDecrement = (flavorId) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.flavorId === flavorId);
      if (!existing) return prev;
      if (existing.quantity <= 1) {
        return prev.filter((item) => item.flavorId !== flavorId);
      }
      return prev.map((item) =>
        item.flavorId === flavorId ? { ...item, quantity: item.quantity - 1 } : item
      );
    });
  };

  const handleUpdateQty = (flavorId, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.flavorId !== flavorId));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.flavorId === flavorId ? { ...item, quantity: qty } : item))
    );
  };

  const handleRemoveItem = (flavorId) => {
    setCart((prev) => prev.filter((item) => item.flavorId !== flavorId));
  };

  const handleOrderSent = () => {
    setCart([]);
    setCartOpen(false);
    setOrderSentNotice(true);
    setTimeout(() => setOrderSentNotice(false), 4500);
  };

  const quantitiesMap = cart.reduce((acc, item) => {
    acc[item.flavorId] = item.quantity;
    return acc;
  }, {});

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Navbar
        activeSection={activeSection}
        hideForBuilder={false}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        bcv={bcv}
      />

      <main>
        <Hero bcvRate={bcv.rate} />
        <Marquee />
        <FlavorsShowcase bcvRate={bcv.rate} onQuickAddFlavor={handleIncrement} />
        <BoxBuilder
          quantities={quantitiesMap}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onOpenCart={() => setCartOpen(true)}
          onClearDraft={() => setCart([])}
          bcvRate={bcv.rate}
        />
        <HowToOrder bcvRate={bcv.rate} />
        <OurStory />
        <Reviews />
      </main>

      <Footer bcvRate={bcv.rate} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onOrderSent={handleOrderSent}
        bcvRate={bcv.rate}
      />

      {orderSentNotice && (
        <div className="toast-sent" role="status" aria-live="polite">
          Pedido enviado a WhatsApp. ¡Gracias por elegir Dolce Fiore!
        </div>
      )}
    </>
  );
}
