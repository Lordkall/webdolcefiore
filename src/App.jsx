import { useState, useEffect } from 'react';
import { BOX_SIZES, FLAVORS } from './data/catalog';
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

  const [boxSizeId, setBoxSizeId] = useState('dolce');
  const [slots, setSlots] = useState([]);
  const [editingBoxId, setEditingBoxId] = useState(null);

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

  const currentBoxMeta = BOX_SIZES.find((b) => b.id === boxSizeId) || BOX_SIZES[1];

  const handleSelectBoxSize = (nextSizeId) => {
    const nextMeta = BOX_SIZES.find((b) => b.id === nextSizeId) || BOX_SIZES[1];
    setBoxSizeId(nextSizeId);
    setSlots((prev) => prev.slice(0, nextMeta.portions));
  };

  const handleAddFlavor = (flavorId) => {
    setSlots((prev) => {
      if (prev.length >= currentBoxMeta.portions) return prev;
      return [...prev, flavorId];
    });
  };

  const handleRemoveFlavorAt = (index) => {
    setSlots((prev) => prev.filter((_, i) => i !== index));
  };

  const handleRemoveOneByFlavor = (flavorId) => {
    setSlots((prev) => {
      const idx = prev.lastIndexOf(flavorId);
      if (idx === -1) return prev;
      return prev.filter((_, i) => i !== idx);
    });
  };

  const handleSurpriseMe = () => {
    const remaining = currentBoxMeta.portions - slots.length;
    const baseSlots = remaining > 0 ? [...slots] : [];
    const needed = currentBoxMeta.portions - baseSlots.length;
    const flavorIds = FLAVORS.map((f) => f.id);

    for (let i = 0; i < needed; i++) {
      const pick =
        i < flavorIds.length && !baseSlots.includes(flavorIds[i])
          ? flavorIds[i]
          : flavorIds[Math.floor(Math.random() * flavorIds.length)];
      baseSlots.push(pick);
    }
    setSlots(baseSlots);
  };

  const handleClearBox = () => {
    setSlots([]);
  };

  const handleSubmitBox = () => {
    if (slots.length < currentBoxMeta.portions) return;
    if (editingBoxId) {
      setCart((prev) =>
        prev.map((item) =>
          item.id === editingBoxId ? { ...item, boxSizeId, slots: [...slots] } : item
        )
      );
      setEditingBoxId(null);
    } else {
      setCart((prev) => [
        ...prev,
        {
          id: `box-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          boxSizeId,
          slots: [...slots],
          quantity: 1,
        },
      ]);
    }
    setSlots([]);
    setCartOpen(true);
  };

  const handleEditCartItem = (item) => {
    setEditingBoxId(item.id);
    setBoxSizeId(item.boxSizeId);
    setSlots([...item.slots]);
    const el = document.getElementById('box');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleUpdateQty = (id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCart((prev) => prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item)));
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    if (editingBoxId === id) {
      setEditingBoxId(null);
      setSlots([]);
    }
  };

  const handleOrderSent = () => {
    setCart([]);
    setEditingBoxId(null);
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
        <FlavorsShowcase bcvRate={bcv.rate} onQuickAddFlavor={handleAddFlavor} />
        <BoxBuilder
          boxSizeId={boxSizeId}
          onSelectBoxSize={handleSelectBoxSize}
          slots={slots}
          onAddFlavor={handleAddFlavor}
          onRemoveFlavorAt={handleRemoveFlavorAt}
          onRemoveOneByFlavor={handleRemoveOneByFlavor}
          onSurpriseMe={handleSurpriseMe}
          onClearBox={handleClearBox}
          onSubmitBox={handleSubmitBox}
          bcvRate={bcv.rate}
          editingBoxId={editingBoxId}
          onCancelEdit={() => {
            setEditingBoxId(null);
            setSlots([]);
          }}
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
        onEditItem={handleEditCartItem}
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
