import { MapPin } from 'lucide-react';
import { BRAND, BOX_SIZES, formatUsd, formatBs } from '../data/catalog';

export default function HowToOrder({ bcvRate }) {
  return (
    <section id="donde" className="donde">
      <div className="container">
        <span className="eyebrow">Dónde y cómo pedir</span>
        <h2 className="section-title">
          Tus galletas. <span className="italic-serif">A tu manera.</span>
        </h2>

        <div className="donde__grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div className="step-cards">
              <div className="step-card">
                <h3>1. Arma tu cajita</h3>
                <p>
                  Escoge entre 4, 6 u 8 porciones combinando Galletas de Mantequilla (15 u.),
                  Duraznitos (5 u.), Naranjitas (5 u.) y Chocos (6 u.).
                </p>
                <div className="step-pills">
                  <span className="step-pill">Desde 20 galletas</span>
                  <span className="step-pill">Hasta 120 galletas</span>
                </div>
              </div>

              <div className="step-card">
                <h3>2. Calcula en $ o Bs. (BCV)</h3>
                <p>
                  El resumen convierte tu pedido automáticamente a Bolívares según la tasa oficial
                  del BCV del día, con el costo de empaque ya optimizado.
                </p>
                <div className="step-pills">
                  <span className="step-pill">Pago Móvil</span>
                  <span className="step-pill">Efectivo $</span>
                  <span className="step-pill">Zelle / Transferencia</span>
                </div>
              </div>

              <div className="step-card">
                <h3>3. Elige Delivery o Pickup en Trujillo</h3>
                <p>
                  Horneamos bajo pedido en <strong>{BRAND.address}</strong>. Puedes retirar sin
                  costo (Pickup) o pedir <strong>Delivery (pago aparte según zona)</strong>.
                </p>
                <div className="step-pills">
                  <span className="step-pill">Pickup en Urb. El Prado</span>
                  <span className="step-pill">Delivery (pago aparte)</span>
                </div>
              </div>
            </div>

            <div className="polaroid">
              <img src="./images/caja-dolce.jpg?v=original" alt="Caja Dolce Fiore lista para entregar" />
              <div className="polaroid__caption">
                <span>Empaque impreso Dolce Fiore con visor transparente.</span>
                <span className="polaroid__stamp">NUESTRA CAJA</span>
              </div>
            </div>
          </div>

          <div className="info-panel">
            <h3>Guía de cajitas y empaque</h3>
            <p style={{ margin: '0 0 12px', fontSize: '0.9rem', opacity: 0.85 }}>
              Al ofrecer porciones pequeñas a precio accesible, agruparlas en cajas de 4, 6 u 8
              porciones permite cubrir el empaque protector sin encarecer cada galleta.
            </p>

            <table className="pack-table">
              <thead>
                <tr>
                  <th>Cajita</th>
                  <th>Capacidad</th>
                  <th>Empaque</th>
                </tr>
              </thead>
              <tbody>
                {BOX_SIZES.map((box) => (
                  <tr key={box.id}>
                    <td>
                      <strong>{box.name}</strong>
                      <div style={{ fontSize: '0.78rem', opacity: 0.78 }}>{box.description}</div>
                    </td>
                    <td>
                      <strong>{box.portions} porciones</strong>
                      <div style={{ fontSize: '0.78rem', opacity: 0.78 }}>{box.cookieRange}</div>
                    </td>
                    <td>
                      <strong>{formatUsd(box.packagingUsd)}</strong>
                      <div style={{ fontSize: '0.76rem', opacity: 0.78 }}>
                        {formatBs(box.packagingUsd, bcvRate)}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 14px',
                borderRadius: 14,
                background: 'var(--paper)',
                border: '1.5px solid rgba(116, 37, 64, 0.25)',
                marginBottom: 14,
                fontSize: '0.88rem',
              }}
            >
              <MapPin size={18} color="#742540" style={{ flexShrink: 0 }} />
              <span>
                <strong>Ubicación:</strong> {BRAND.address}
              </span>
            </div>

            <h4 style={{ margin: '18px 0 6px', fontFamily: 'var(--f-flavor)' }}>
              Métodos de pago aceptados
            </h4>
            <div className="payment-methods">
              <div className="payment-method">
                <strong>Pago Móvil (Bs.)</strong>
                <span>Calculado a tasa BCV del día</span>
              </div>
              <div className="payment-method">
                <strong>Transferencia Bs.</strong>
                <span>Confirmación rápida al ordenar</span>
              </div>
              <div className="payment-method">
                <strong>Divisas en efectivo ($)</strong>
                <span>Al momento de entrega o retiro</span>
              </div>
              <div className="payment-method">
                <strong>Zelle / Binance</strong>
                <span>Consulta datos al confirmar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
