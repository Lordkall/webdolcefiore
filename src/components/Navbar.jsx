import { useState, useRef, useEffect } from 'react';
import { ShoppingBag, RefreshCw, MessageCircle, Menu, X } from 'lucide-react';
import { BRAND } from '../data/catalog';

const NAV_ITEMS = [
  { id: 'sabores', label: 'Sabores' },
  { id: 'box', label: 'Haz tu pedido' },
  { id: 'donde', label: 'Dónde y cómo pedir' },
  { id: 'historia', label: 'Nuestra historia' },
];

export default function Navbar({
  activeSection,
  hideForBuilder,
  cartCount,
  onOpenCart,
  bcv,
}) {
  const [showBcvMenu, setShowBcvMenu] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [manualInput, setManualInput] = useState(String(bcv.rate.toFixed(2)));
  const popRef = useRef(null);

  useEffect(() => {
    setManualInput(String(Number(bcv.rate).toFixed(2)));
  }, [bcv.rate]);

  useEffect(() => {
    function handleOutside(e) {
      if (popRef.current && !popRef.current.contains(e.target)) {
        setShowBcvMenu(false);
      }
    }
    if (showBcvMenu) {
      document.addEventListener('mousedown', handleOutside);
    }
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [showBcvMenu]);

  const waUrl = `https://api.whatsapp.com/send?phone=${BRAND.whatsappNumber}&text=${encodeURIComponent(
    'Hola Dolce Fiore Repostería! Quisiera hacer una consulta sobre sus cajitas de galletas.'
  )}`;

  const handleSaveRate = (e) => {
    e.preventDefault();
    if (bcv.setManualRate(manualInput)) {
      setShowBcvMenu(false);
    }
  };

  return (
    <header className={`navbar ${hideForBuilder ? 'is-hidden' : ''}`}>
      <a href="#top" className="navbar__brand" aria-label="Dolce Fiore Repostería inicio">
        <img src="./images/logo-dolce-fiore.png" alt="Dolce Fiore Repostería" className="navbar__logo" />
      </a>

      <nav className="navbar__links" aria-label="Navegación principal">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`navbar__link ${activeSection === item.id ? 'is-active' : ''}`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="navbar__actions" ref={popRef}>
        <button
          type="button"
          className="bcv-pill"
          onClick={() => setShowBcvMenu((v) => !v)}
          title="Ver o ajustar la tasa BCV del día"
        >
          <span className="bcv-hide-sm">Tasa BCV:</span>
          <strong>Bs. {Number(bcv.rate).toFixed(2)}</strong>
        </button>

        {showBcvMenu && (
          <div className="bcv-popover" role="dialog" aria-label="Configurar tasa BCV">
            <h4>Tasa BCV del día</h4>
            <p>
              Origen: <strong>{bcv.source}</strong>. Todos los precios se calculan en $ y Bs.
            </p>
            <form onSubmit={handleSaveRate} className="bcv-popover__row">
              <input
                type="number"
                step="0.01"
                min="1"
                className="bcv-popover__input"
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                aria-label="Tasa BCV en bolívares por dólar"
              />
              <button type="submit" className="btn btn--primary" style={{ padding: '8px 14px' }}>
                Aplicar
              </button>
            </form>
            <button
              type="button"
              className="link-btn"
              onClick={() => bcv.fetchLiveRate(true)}
              disabled={bcv.loading}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <RefreshCw size={14} />
              {bcv.loading ? 'Consultando BCV...' : 'Sincronizar tasa BCV en línea'}
            </button>
          </div>
        )}

        <a href={waUrl} target="_blank" rel="noreferrer" className="nav-wa">
          <MessageCircle size={16} color="#25D366" />
          <span>Contáctanos</span>
        </a>

        <button type="button" className="nav-cart" onClick={onOpenCart}>
          <ShoppingBag size={16} />
          <span>Mi pedido</span>
          <span className="nav-cart__badge">{cartCount}</span>
        </button>

        <button
          type="button"
          className="navbar__menu-btn"
          aria-label="Abrir menú"
          onClick={() => setMobileMenuOpen((v) => !v)}
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 10px)',
            left: 0,
            right: 0,
            background: 'var(--paper)',
            border: '2px solid var(--wine-dark)',
            borderRadius: 22,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            boxShadow: 'var(--shadow-warm)',
          }}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`navbar__link ${activeSection === item.id ? 'is-active' : ''}`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
