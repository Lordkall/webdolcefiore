import { useState } from 'react';
import { X, Plus, Minus, Trash2, Copy, Check, MessageCircle, ArrowLeft } from 'lucide-react';
import {
  BRAND,
  BOX_SIZES,
  FLAVORS,
  formatUsd,
  formatBs,
} from '../data/catalog';

function summarizeBox(item) {
  const boxMeta = BOX_SIZES.find((b) => b.id === item.boxSizeId) || BOX_SIZES[1];
  const counts = {};
  let cookiesCount = 0;
  let cookiesUsd = 0;

  item.slots.forEach((flId) => {
    counts[flId] = (counts[flId] || 0) + 1;
    const fl = FLAVORS.find((f) => f.id === flId);
    if (fl) {
      cookiesCount += fl.piecesPerPortion;
      cookiesUsd += fl.priceUsd;
    }
  });

  const flavorSummary = FLAVORS.filter((f) => counts[f.id] > 0)
    .map((f) => `${counts[f.id]} × ${f.shortName} (${counts[f.id] * f.piecesPerPortion} u.)`)
    .join(' · ');

  const unitTotalUsd = cookiesUsd + boxMeta.packagingUsd;

  return {
    boxMeta,
    cookiesCount,
    cookiesUsd,
    unitTotalUsd,
    flavorSummary,
  };
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onEditItem,
  onOrderSent,
  bcvRate,
}) {
  const [step, setStep] = useState(1);
  const [copied, setCopied] = useState(false);

  const [details, setDetails] = useState({
    name: '',
    phone: '',
    fulfillment: 'delivery',
    address: '',
    date: '',
    paymentMethod: 'Pago Móvil (Bs. a tasa BCV)',
    isGift: false,
    giftFor: '',
    giftMessage: '',
    notes: '',
  });

  if (!isOpen) return null;

  const totalUsd = cart.reduce((sum, item) => {
    const info = summarizeBox(item);
    return sum + info.unitTotalUsd * item.quantity;
  }, 0);

  const totalCookies = cart.reduce((sum, item) => {
    const info = summarizeBox(item);
    return sum + info.cookiesCount * item.quantity;
  }, 0);

  const buildOrderText = () => {
    const lines = [
      `*NUEVO PEDIDO — DOLCE FIORE REPOSTERÍA*`,
      `------------------------`,
      `• *Cliente:* ${details.name || 'Por confirmar'}`,
      `• *Teléfono / IG:* ${details.phone || 'Por confirmar'}`,
      `• *Modalidad:* ${
        details.fulfillment === 'delivery'
          ? `Delivery (costo aparte según zona) — ${details.address || 'dirección por confirmar'}`
          : 'Pickup / Retiro personal en Urb. El Prado, Trujillo (sin costo)'
      }`,
      details.date ? `• *Fecha deseada:* ${details.date}` : null,
      `• *Método de pago:* ${details.paymentMethod}`,
      details.notes ? `• *Notas:* ${details.notes}` : null,
      ``,
      `*DETALLE DE CAJITAS (${totalCookies} galletas totales):*`,
    ].filter(Boolean);

    cart.forEach((item, idx) => {
      const info = summarizeBox(item);
      lines.push(
        `${idx + 1}. ${item.quantity} x *${info.boxMeta.name}* (${info.cookiesCount} galletas c/u)`
      );
      lines.push(`   Sabores: ${info.flavorSummary}`);
      lines.push(
        `   Subtotal caja: ${formatUsd(info.unitTotalUsd * item.quantity)} (${formatBs(
          info.unitTotalUsd * item.quantity,
          bcvRate
        )})`
      );
    });

    lines.push(`------------------------`);
    lines.push(`*TOTAL USD (galletas + empaque):* ${formatUsd(totalUsd)}`);
    lines.push(
      `*TOTAL BS. (BCV ${Number(bcvRate).toFixed(2)}):* ${formatBs(totalUsd, bcvRate)}`
    );
    if (details.fulfillment === 'delivery') {
      lines.push(`*Delivery:* Pago aparte según zona de entrega en Trujillo.`);
    }

    return lines.join('\n');
  };

  const orderText = buildOrderText();
  const whatsappOrderUrl = `https://api.whatsapp.com/send?phone=${
    BRAND.whatsappNumber
  }&text=${encodeURIComponent(orderText)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const canContinueDetails = details.name.trim().length > 1 && details.phone.trim().length > 4;

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label="Mi pedido">
      <div className="drawer">
        <div className="drawer__head">
          <h2>Mi pedido</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar pedido"
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <X size={22} />
          </button>
        </div>

        <div className="drawer__steps">
          <div className={`drawer__step ${step === 1 ? 'is-active' : ''}`}>1. Revisar</div>
          <div className={`drawer__step ${step === 2 ? 'is-active' : ''}`}>2. Tus datos</div>
          <div className={`drawer__step ${step === 3 ? 'is-active' : ''}`}>3. Confirmar</div>
        </div>

        <div className="drawer__body">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 12px' }}>
              <p style={{ fontFamily: 'var(--f-serif)', fontStyle: 'italic', fontSize: '1.15rem' }}>
                Tu cajita aún está vacía.
              </p>
              <p style={{ fontSize: '0.9rem', opacity: 0.78, marginBottom: 20 }}>
                Arma una cajita de 4, 6 u 8 porciones con tus galletas favoritas.
              </p>
              <a href="#box" className="btn btn--primary" onClick={onClose}>
                Ir a armar mi caja
              </a>
            </div>
          ) : step === 1 ? (
            <>
              {cart.map((item) => {
                const info = summarizeBox(item);
                return (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item__top">
                      <div>
                        <strong>{info.boxMeta.name}</strong>
                        <div style={{ fontSize: '0.78rem', color: 'var(--wine)', fontWeight: 700 }}>
                          {info.cookiesCount} galletas por caja · incluye empaque
                        </div>
                      </div>
                      <strong>{formatUsd(info.unitTotalUsd * item.quantity)}</strong>
                    </div>

                    <p className="cart-item__flavors">{info.flavorSummary}</p>

                    <div className="cart-item__foot">
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <button
                          type="button"
                          className="carousel-arrow"
                          style={{ width: 30, height: 30 }}
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          aria-label="Disminuir cantidad"
                        >
                          <Minus size={14} />
                        </button>
                        <strong>{item.quantity}</strong>
                        <button
                          type="button"
                          className="carousel-arrow"
                          style={{ width: 30, height: 30 }}
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          aria-label="Aumentar cantidad"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                        <button
                          type="button"
                          className="link-btn"
                          onClick={() => {
                            onEditItem(item);
                            onClose();
                          }}
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          className="link-btn"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label="Eliminar caja"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div
                style={{
                  background: 'var(--cream-200)',
                  padding: 12,
                  borderRadius: 16,
                  fontSize: '0.82rem',
                }}
              >
                Tasa BCV aplicada: <strong>Bs. {Number(bcvRate).toFixed(2)} / $</strong>. Puedes
                pagar en dólares o en bolívares al cambio oficial del día.
              </div>
            </>
          ) : step === 2 ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (canContinueDetails) setStep(3);
              }}
            >
              <div className="form-field">
                <label htmlFor="cf-name">Tu nombre *</label>
                <input
                  id="cf-name"
                  required
                  placeholder="Ej. María González"
                  value={details.name}
                  onChange={(e) => setDetails({ ...details, name: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="cf-phone">Teléfono WhatsApp o Instagram @ *</label>
                <input
                  id="cf-phone"
                  required
                  placeholder="Ej. 0412-1234567"
                  value={details.phone}
                  onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label>¿Deseas Delivery o Pickup? *</label>
                <div className="fulfillment-toggle" role="radiogroup" aria-label="¿Deseas Delivery o Pickup?">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={details.fulfillment === 'delivery'}
                    className={`fulfillment-option ${details.fulfillment === 'delivery' ? 'is-active' : ''}`}
                    onClick={() => setDetails({ ...details, fulfillment: 'delivery' })}
                  >
                    <strong>Delivery</strong>
                    <span>Costo aparte según zona</span>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={details.fulfillment === 'pickup'}
                    className={`fulfillment-option ${details.fulfillment === 'pickup' ? 'is-active' : ''}`}
                    onClick={() => setDetails({ ...details, fulfillment: 'pickup' })}
                  >
                    <strong>Pickup</strong>
                    <span>Retiro en Urb. El Prado (gratis)</span>
                  </button>
                </div>
              </div>

              {details.fulfillment === 'delivery' ? (
                <>
                  <div className="delivery-notice">
                    <strong>Importante:</strong> El delivery tiene un costo adicional (pago
                    aparte) que se calcula y coordina por WhatsApp según tu zona.
                  </div>
                  <div className="form-field">
                    <label htmlFor="cf-address">Zona / Dirección para el delivery</label>
                    <input
                      id="cf-address"
                      placeholder="Sector, urbanización, calle y punto de referencia"
                      value={details.address}
                      onChange={(e) => setDetails({ ...details, address: e.target.value })}
                    />
                  </div>
                </>
              ) : (
                <div className="delivery-notice">
                  <strong>Retiro Pickup:</strong> Sin costo adicional en{' '}
                  <strong>{BRAND.address}</strong> (coordinamos hora al confirmar).
                </div>
              )}

              <div className="form-field">
                <label htmlFor="cf-date">Fecha deseada de entrega (opcional)</label>
                <input
                  id="cf-date"
                  type="date"
                  value={details.date}
                  onChange={(e) => setDetails({ ...details, date: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label htmlFor="cf-pay">Método de pago preferido</label>
                <select
                  id="cf-pay"
                  value={details.paymentMethod}
                  onChange={(e) => setDetails({ ...details, paymentMethod: e.target.value })}
                >
                  <option>Pago Móvil (Bs. a tasa BCV)</option>
                  <option>Transferencia Bs. (tasa BCV)</option>
                  <option>Efectivo en divisas ($)</option>
                  <option>Zelle / Binance</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="cf-notes">Notas adicionales (opcional)</label>
                <textarea
                  id="cf-notes"
                  rows={2}
                  placeholder="Horario preferido, alergias o indicación especial"
                  value={details.notes}
                  onChange={(e) => setDetails({ ...details, notes: e.target.value })}
                />
              </div>
            </form>
          ) : (
            <div>
              <p style={{ marginTop: 0, fontSize: '0.88rem', opacity: 0.85 }}>
                Revisa tu resumen. Al pulsar <strong>Enviar por WhatsApp</strong> se abrirá el chat
                con tu pedido completo listo para confirmar pago y hora de entrega.
              </p>
              <div className="receipt-box">{orderText}</div>
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer__foot">
            <div className="drawer__summary">
              <div>
                <div style={{ fontSize: '0.78rem', opacity: 0.8 }}>
                  Total cajitas ({totalCookies} galletas)
                </div>
                <strong style={{ fontFamily: 'var(--f-flavor)', fontSize: '1.45rem' }}>
                  {formatUsd(totalUsd)}
                </strong>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.76rem', opacity: 0.78 }}>
                  Tasa BCV {Number(bcvRate).toFixed(2)}
                </div>
                <strong style={{ color: 'var(--wine)' }}>{formatBs(totalUsd, bcvRate)}</strong>
                <div style={{ fontSize: '0.72rem', opacity: 0.8, marginTop: 2 }}>
                  {details.fulfillment === 'delivery'
                    ? '+ Delivery (pago aparte)'
                    : 'Pickup sin costo (Urb. El Prado)'}
                </div>
              </div>
            </div>

            {step === 1 && (
              <button
                type="button"
                className="btn btn--primary"
                style={{ width: '100%' }}
                onClick={() => setStep(2)}
              >
                Continuar con mis datos
              </button>
            )}

            {step === 2 && (
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="btn btn--outline" onClick={() => setStep(1)}>
                  <ArrowLeft size={16} /> Volver
                </button>
                <button
                  type="button"
                  className="btn btn--primary"
                  style={{ flex: 1 }}
                  disabled={!canContinueDetails}
                  onClick={() => setStep(3)}
                >
                  Revisar resumen
                </button>
              </div>
            )}

            {step === 3 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--primary"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setTimeout(() => {
                      setStep(1);
                      onOrderSent();
                    }, 150);
                  }}
                >
                  <MessageCircle size={18} /> Enviar pedido por WhatsApp
                </a>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button type="button" className="link-btn" onClick={() => setStep(2)}>
                    ← Editar datos
                  </button>
                  <button
                    type="button"
                    className="link-btn"
                    onClick={handleCopy}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? '¡Copiado!' : 'Copiar resumen'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
