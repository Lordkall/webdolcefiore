import { useState } from 'react';
import { ShoppingCart, MessageCircle, Menu, X } from 'lucide-react';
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const waUrl = `https://api.whatsapp.com/send?phone=${BRAND.whatsappNumber}&text=${encodeURIComponent(
    'Hola Dolce Fiore Repostería! Quisiera hacer una consulta sobre sus galletas.'
  )}`;

  return (
    <header className={`navbar ${hideForBuilder ? 'is-hidden' : ''}`}>
      <a href="#top" className="navbar__brand" aria-label="Dolce Fiore Repostería inicio">
        <img
          src="./images/logo-dolce-fiore.png"
          alt="Dolce Fiore Repostería"
          className="navbar__logo"
        />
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

      <div className="navbar__actions">
        <span className="bcv-pill" style={{ cursor: 'default' }} title="Tasa oficial BCV del día">
          <span className="bcv-hide-sm">Tasa BCV:</span>
          <strong>Bs. {Number(bcv.rate).toFixed(2)}</strong>
        </span>

        <a href={waUrl} target="_blank" rel="noreferrer" className="nav-wa">
          <MessageCircle size={16} color="#25D366" />
          <span>Contáctanos</span>
        </a>

        <button type="button" className="nav-cart" onClick={onOpenCart} aria-label="Ver carrito de pedido">
          <ShoppingCart size={18} />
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
