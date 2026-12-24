import { Plus, Minus, ShoppingBag, Clock } from 'lucide-react';
import { FLAVORS, formatUsd, formatBs } from '../data/catalog';

export default function BoxBuilder({
  quantities,
  onIncrement,
  onDecrement,
  onOpenCart,
  onClearDraft,
  bcvRate,
}) {
  const availableFlavors = FLAVORS.filter((f) => f.available);
  const comingSoonFlavors = FLAVORS.filter((f) => !f.available);

  const totalBags = availableFlavors.reduce((sum, fl) => sum + (quantities[fl.id] || 0), 0);
  const totalCookies = availableFlavors.reduce(
    (sum, fl) => sum + (quantities[fl.id] || 0) * fl.piecesPerPortion,
    0
  );
  const totalUsd = availableFlavors.reduce(
    (sum, fl) => sum + (quantities[fl.id] || 0) * fl.priceUsd,
    0
  );

  return (
    <section id="box" className="builder">
      <div className="container">
        <div className="builder__header">
          <span className="eyebrow">Venta por bolsita individual</span>
          <h2 className="section-title">
            Arma tu <span className="italic-serif">pedido.</span>
          </h2>
          <p className="builder__sub">
            Actualmente despachamos en <strong>bolsitas individuales selladas con cinta</strong> de
            Mantequilla, Duraznitos y Naranjitas. Elige cuántas bolsitas deseas y arma tu pedido.
          </p>
        </div>

        {/* Available individual bags */}
        <div className="bags-grid">
          {availableFlavors.map((flavor) => {
            const qty = quantities[flavor.id] || 0;
            return (
              <div
                key={flavor.id}
                className="bag-card"
                style={{ backgroundColor: flavor.cardColor }}
              >
                {qty > 0 && <span className="picker-card__qty-badge">{qty}</span>}

                <div className="bag-card__media">
                  <img src={flavor.bagImage} alt={`Bolsita de ${flavor.name}`} />
                </div>

                <div className="bag-card__body">
                  <span className="bag-card__tag">Disponible hoy</span>
                  <h3 className="picker-card__title">{flavor.name}</h3>
                  <p className="bag-card__desc">{flavor.tagline}</p>

                  <div className="bag-card__meta">
                    <div>
                      <strong>{flavor.portionLabel}</strong>
                      <span>
                        {formatUsd(flavor.priceUsd)} c/u · {formatBs(flavor.priceUsd, bcvRate)}
                      </span>
                    </div>
                  </div>

                  <div className="stepper">
                    <button
                      type="button"
                      aria-label={`Quitar bolsita de ${flavor.name}`}
                      disabled={qty === 0}
                      onClick={() => onDecrement(flavor.id)}
                    >
                      <Minus size={16} />
                    </button>
                    <span>{qty > 0 ? `${qty} (${qty * flavor.piecesPerPortion} u.)` : '0 bolsitas'}</span>
                    <button
                      type="button"
                      aria-label={`Agregar bolsita de ${flavor.name}`}
                      onClick={() => onIncrement(flavor.id)}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Coming Soon flavors */}
        <div className="coming-soon-section">
          <div className="picker-head" style={{ marginTop: 28 }}>
            <h3>Otros sabores · Próximamente</h3>
          </div>

          <div className="coming-soon-grid">
            {comingSoonFlavors.map((flavor) => (
              <div
                key={flavor.id}
                className="picker-card is-coming-soon-card"
                style={{ backgroundColor: flavor.cardColor }}
              >
                <span className="coming-soon-badge">
                  <Clock size={12} /> Próximamente
                </span>

                <div className="picker-card__top">
                  <img
                    src={flavor.cutoutImage}
                    alt={flavor.name}
                    style={{ objectFit: 'contain', background: '#ffffff', padding: 6 }}
                  />
                  <div>
                    <h4 className="picker-card__title">{flavor.name}</h4>
                    <span className="picker-card__portion">{flavor.tagline}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Coming Soon Custom Boxes */}
        <div className="real-box-card is-coming-soon-boxes">
          <div className="real-box-card__photos">
            <img src="./images/caja-dolce.jpg?v=original" alt="Caja panorámica Dolce Fiore" />
            <img src="./images/caja-bolsa.jpg?v=original" alt="Cajita con asa Dolce Fiore" />
          </div>
          <div>
            <span className="coming-soon-pill" style={{ marginBottom: 8 }}>
              <Clock size={14} /> Próximamente
            </span>
            <h4>Cajas personalizadas Dolce Fiore</h4>
            <p>
              Muy pronto habilitaremos nuestras cajas impresas con visor transparente para armar
              combinaciones surtidas de regalo. Por ahora puedes pedir todas las bolsitas
              individuales que desees.
            </p>
          </div>
        </div>

        {/* Summary Action Bar */}
        <div className="builder-bar">
          <div className="builder-bar__totals">
            <small>
              {totalBags > 0
                ? `${totalBags} ${totalBags === 1 ? 'bolsita seleccionada' : 'bolsitas seleccionadas'} · ${totalCookies} galletas`
                : 'Selecciona al menos 1 bolsita para continuar'}
            </small>
            <div className="builder-bar__price">
              <strong>{formatUsd(totalUsd)}</strong>
              <span>{formatBs(totalUsd, bcvRate)}</span>
            </div>
            {totalBags > 0 && (
              <button type="button" className="link-btn" onClick={onClearDraft}>
                Limpiar selección
              </button>
            )}
          </div>

          <button
            type="button"
            className="btn btn--primary"
            disabled={totalBags === 0}
            onClick={onOpenCart}
            style={{ minWidth: 230 }}
          >
            <ShoppingBag size={18} />
            {totalBags === 0 ? 'Elige tus bolsitas' : 'Ver pedido y enviar por WhatsApp'}
          </button>
        </div>
      </div>
    </section>
  );
}
