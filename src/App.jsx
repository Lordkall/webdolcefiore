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
  const [hideNavForBuilder, setHideNavForBuilder] = useState(false);

  const [draftQuantities, setDraftQuantities] = useState({});
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderSentNotice, setOrderSentNotice] = useState(false);

  useEffect(() => {
    const sections = ['sabores', 'box', 'donde', 'historia'];
    const handleScroll = () => {
      const boxEl = document.getElementById('box');
      if (boxEl) {
        const rect = boxEl.getBoundingClientRect();
        setHideNavForBuilder(rect.top < 80 && rect.bottom > 220);
      }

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
    setDraftQuantities((prev) => ({
      ...prev,
      [flavorId]: (prev[flavorId] || 0) + 1,
    }));
  };

  const handleDecrement = (flavorId) => {
    setDraftQuantities((prev) => {
      const current = prev[flavorId] || 0;
      if (current <= 0) return prev;
      return { ...prev, [flavorId]: current - 1 };
    });
  };

  const handleAddToCart = () => {
    setCart((prev) => {
      const next = [...prev];
      Object.entries(draftQuantities).forEach(([flavorId, qty]) => {
        if (!qty) return;
        const existing = next.find((item) => item.flavorId === flavorId);
        if (existing) {
          existing.quantity += qty;
        } else {
          next.push({ flavorId, quantity: qty });
        }
      });
      return next;
    });
    setDraftQuantities({});
    setCartOpen(true);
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

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Navbar
        activeSection={activeSection}
        hideForBuilder={hideNavForBuilder}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        bcv={bcv}
      />

      <main>
        <Hero bcvRate={bcv.rate} />
        <Marquee />
        <FlavorsShowcase bcvRate={bcv.rate} onQuickAddFlavor={handleIncrement} />
        <BoxBuilder
          quantities={draftQuantities}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onAddToCart={handleAddToCart}
          onClearDraft={() => setDraftQuantities({})}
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
