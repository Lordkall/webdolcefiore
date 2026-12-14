import { useState, useEffect } from 'react';
import { Sparkles, Trash2, Plus, Minus, PackageCheck } from 'lucide-react';
import { BOX_SIZES, FLAVORS, formatUsd, formatBs } from '../data/catalog';

export default function BoxBuilder({
  boxSizeId,
  onSelectBoxSize,
  slots,
  onAddFlavor,
  onRemoveFlavorAt,
  onRemoveOneByFlavor,
  onSurpriseMe,
  onClearBox,
  onSubmitBox,
  bcvRate,
  editingBoxId,
  onCancelEdit,
}) {
  const [lidOpen, setLidOpen] = useState(true);

  const selectedBox = BOX_SIZES.find((b) => b.id === boxSizeId) || BOX_SIZES[1];
  const capacity = selectedBox.portions;
  const filledCount = slots.length;
  const isFull = filledCount >= capacity;
  const remaining = Math.max(0, capacity - filledCount);

  useEffect(() => {
    if (isFull && filledCount > 0) {
      const timer = setTimeout(() => setLidOpen(false), 380);
      return () => clearTimeout(timer);
    }
    setLidOpen(true);
  }, [isFull, filledCount]);

  // Count portions & cookies per flavor
  const countsByFlavor = FLAVORS.reduce((acc, fl) => {
    acc[fl.id] = slots.filter((id) => id === fl.id).length;
    return acc;
  }, {});

  const cookiesSubtotalUsd = slots.reduce((sum, flavorId) => {
    const fl = FLAVORS.find((f) => f.id === flavorId);
    return sum + (fl ? fl.priceUsd : 0);
  }, 0);

  const totalCookiesCount = slots.reduce((sum, flavorId) => {
    const fl = FLAVORS.find((f) => f.id === flavorId);
    return sum + (fl ? fl.piecesPerPortion : 0);
  }, 0);

  const totalBoxUsd = cookiesSubtotalUsd + selectedBox.packagingUsd;
  const progressPct = Math.min(100, (filledCount / capacity) * 100);

  return (
    <section id="box" className="builder">
      <div className="container">
        <div className="builder__header">
          <span className="eyebrow">Arma tu propia caja</span>
          <h2 className="section-title">
            Arma tu <span className="italic-serif">cajita.</span>
          </h2>
          <p className="builder__sub">
            Elige porción por porción. Adaptamos nuestras cajas para que lleves{' '}
            <strong>más cantidad de galletas</strong> con el empaque ideal incluido.
          </p>
        </div>

        {/* Size selector */}
        <div className="size-pills" role="radiogroup" aria-label="Tamaño de caja">
          {BOX_SIZES.map((box) => {
            const active = box.id === selectedBox.id;
            return (
              <button
                key={box.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={`size-pill ${active ? 'is-active' : ''}`}
                onClick={() => onSelectBoxSize(box.id)}
              >
                {box.badge && <span className="size-pill__badge">{box.badge}</span>}
                <div className="size-pill__title">
                  <span>{box.name}</span>
                  <span>{box.portions} porciones</span>
                </div>
                <span className="size-pill__meta">{box.cookieRange}</span>
                <span className="size-pill__pack">
                  Empaque: +{formatUsd(box.packagingUsd)} ({formatBs(box.packagingUsd, bcvRate)})
                </span>
              </button>
            );
          })}
        </div>

        <div className="builder__grid">
          {/* Sticky Box Tray */}
          <div className="tray-panel">
            <div className="tray-box">
              <div className={`box-lid ${lidOpen ? 'is-open' : ''}`} onClick={() => setLidOpen(true)}>
                <div className="box-lid__ribbon" />
                <img src="./images/logo-dolce-fiore.png" alt="Dolce Fiore Repostería" />
                <span className="box-lid__title">Un bocado artesanal de Dolce Fiore</span>
                <span className="box-lid__hint">Toca la tapa para ver tus galletas</span>
              </div>

              <div className={`tray-slots tray-slots--${capacity}`}>
                {Array.from({ length: capacity }).map((_, idx) => {
                  const flavorId = slots[idx];
                  const flavor = FLAVORS.find((f) => f.id === flavorId);
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`tray-slot ${flavor ? 'is-filled' : ''}`}
                      onClick={() => flavor && onRemoveFlavorAt(idx)}
                      title={flavor ? `Quitar ${flavor.shortName}` : `Espacio ${idx + 1}`}
                      disabled={!flavor}
                      style={{ cursor: flavor ? 'pointer' : 'default', padding: 0 }}
                    >
                      {flavor ? (
                        <>
                          <img
                            src={flavor.cutoutImage}
                            alt={flavor.shortName}
                            style={{ objectFit: 'contain', padding: 6 }}
                          />
                          <span className="tray-slot__label">
                            {flavor.piecesPerPortion} {flavor.shortName.slice(0, 5)}.
                          </span>
                        </>
                      ) : (
                        <span className="tray-slot__num">{idx + 1}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="tray-status">
              <div className="tray-status__top">
                <span className="tray-status__count">
                  {filledCount} / {capacity} porciones
                </span>
                <span className="tray-status__cookies">
                  {totalCookiesCount} galletas en tu caja
                </span>
              </div>

              <div className="tray-progress">
                <div className="tray-progress__fill" style={{ width: `${progressPct}%` }} />
              </div>

              <div className="tray-chips">
                {FLAVORS.map((fl) => {
                  const count = countsByFlavor[fl.id];
                  if (!count) return null;
                  return (
                    <button
                      key={fl.id}
                      type="button"
                      className="tray-chip"
                      onClick={() => onRemoveOneByFlavor(fl.id)}
                      title="Quitar 1 porción"
                    >
                      {count} × {fl.shortName} ({count * fl.piecesPerPortion} u.) ×
                    </button>
                  );
                })}
                {filledCount === 0 && (
                  <span style={{ fontSize: '0.82rem', opacity: 0.7 }}>
                    Toca tus sabores favoritos para llenar tu cajita.
                  </span>
                )}
              </div>

              <div className="tray-actions">
                <button
                  type="button"
                  className="link-btn"
                  onClick={onSurpriseMe}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                >
                  <Sparkles size={15} /> Sorpréndeme
                </button>
                {!lidOpen && (
                  <button type="button" className="link-btn" onClick={() => setLidOpen(true)}>
                    Abrir tapa
                  </button>
                )}
                {filledCount > 0 && (
                  <button
                    type="button"
                    className="link-btn"
                    onClick={onClearBox}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                  >
                    <Trash2 size={14} /> Vaciar caja
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Flavor Picker */}
          <div>
            <div className="picker-head">
              <h3>Elige porción por porción</h3>
              {editingBoxId && (
                <button type="button" className="btn btn--cream" onClick={onCancelEdit} style={{ padding: '6px 14px', fontSize: '0.8rem' }}>
                  Cancelar edición
                </button>
              )}
            </div>

            <div className="picker-grid">
              {FLAVORS.map((flavor) => {
                const qty = countsByFlavor[flavor.id] || 0;
                return (
                  <div
                    key={flavor.id}
                    className="picker-card"
                    style={{ backgroundColor: flavor.cardColor }}
                    onClick={() => !isFull && onAddFlavor(flavor.id)}
                  >
                    {qty > 0 && <span className="picker-card__qty-badge">{qty}</span>}

                    <div className="picker-card__top">
                      <img
                        src={flavor.cutoutImage}
                        alt={flavor.name}
                        style={{ objectFit: 'contain', background: '#ffffff', padding: 6 }}
                      />
                      <div>
                        <h4 className="picker-card__title">{flavor.name}</h4>
                        <span className="picker-card__portion">
                          1 porción = {flavor.portionLabel}
                        </span>
                        <div className="picker-card__price">
                          {formatUsd(flavor.priceUsd)} / porción
                          <small>{formatBs(flavor.priceUsd, bcvRate)}</small>
                        </div>
                      </div>
                    </div>

                    <div className="stepper" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        aria-label={`Quitar una porción de ${flavor.name}`}
                        disabled={qty === 0}
                        onClick={() => onRemoveOneByFlavor(flavor.id)}
                      >
                        <Minus size={16} />
                      </button>
                      <span>{qty > 0 ? `${qty} (${qty * flavor.piecesPerPortion} u.)` : '0'}</span>
                      <button
                        type="button"
                        aria-label={`Agregar una porción de ${flavor.name}`}
                        disabled={isFull}
                        onClick={() => onAddFlavor(flavor.id)}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="real-box-card">
              <div className="real-box-card__photos">
                <img src="./images/caja-dolce.jpg?v=original" alt="Caja panorámica con visor Dolce Fiore" />
                <img src="./images/caja-bolsa.jpg?v=original" alt="Cajita con asa y visor Dolce Fiore" />
              </div>
              <div>
                <h4>Así llega tu cajita Dolce Fiore</h4>
                <p>
                  Tus galletas viajan protegidas en nuestros empaques impresos{' '}
                  <strong>Dolce Fiore</strong> con ventana transparente: caja panorámica para
                  compartir o cajita con asa ideal para regalar y llevar.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Action Bar */}
        <div className="builder-bar">
          <div className="builder-bar__totals">
            <small>
              {selectedBox.name} · {totalCookiesCount} galletas en total
            </small>
            <div className="builder-bar__price">
              <strong>{formatUsd(totalBoxUsd)}</strong>
              <span>{formatBs(totalBoxUsd, bcvRate)}</span>
            </div>
            <div className="builder-bar__breakdown">
              Galletas: {formatUsd(cookiesSubtotalUsd)} + Empaque: {formatUsd(selectedBox.packagingUsd)} (
              {selectedBox.packagingNote})
            </div>
          </div>

          <button
            type="button"
            className="btn btn--primary"
            disabled={!isFull}
            onClick={onSubmitBox}
            style={{ minWidth: 230 }}
          >
            {isFull ? (
              <>
                <PackageCheck size={18} />
                {editingBoxId ? 'Guardar cambios en la caja' : 'Agregar caja al pedido'}
              </>
            ) : (
              `Faltan ${remaining} ${remaining === 1 ? 'porción' : 'porciones'}`
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
