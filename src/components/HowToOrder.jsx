import { MapPin } from 'lucide-react';
import { BRAND, FLAVORS, formatUsd, formatBs } from '../data/catalog';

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
                <h3>1. Elige tus bolsitas individuales</h3>
                <p>
                  Disponibles hoy en presentación individual: Galletas de Mantequilla (15 unid. ·
                  $1.00), Duraznitos a base de leche (5 unid. · $1.00) y Naranjitas con lluvia de
                  chocolate (5 unid. · $1.00).
                </p>
                <div className="step-pills">
                  <span className="step-pill">Bolsitas de $1.00</span>
                  <span className="step-pill">Listas para llevar</span>
                </div>
              </div>

              <div className="step-card">
                <h3>2. Calcula en $ o Bs. (BCV)</h3>
                <p>
                  El resumen convierte tu pedido automáticamente a Bolívares según la tasa oficial
                  del BCV del día.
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
              <img
                src="./images/bolsa-navidad-1.jpg"
                alt="Bolsita de regalo Dolce Fiore con galletas surtidas"
                style={{ objectPosition: 'center 42%' }}
              />
              <div className="polaroid__caption">
                <span>Bolsitas surtidas con etiqueta y lazo Dolce Fiore.</span>
                <span className="polaroid__stamp">PARA REGALAR</span>
              </div>
            </div>
          </div>

          <div className="info-panel">
            <h3>Presentación disponible y próximos lanzamientos</h3>
            <p style={{ margin: '0 0 12px', fontSize: '0.9rem', opacity: 0.85 }}>
              Por ahora trabajamos con nuestras bolsitas individuales a $1.00. Muy pronto
              sumaremos Chocos y cajas personalizadas.
            </p>

            <table className="pack-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Presentación</th>
                  <th>Precio</th>
                </tr>
              </thead>
              <tbody>
                {FLAVORS.map((flavor) => (
                  <tr key={flavor.id}>
                    <td>
                      <strong>{flavor.name}</strong>
                    </td>
                    <td>
                      <span>{flavor.available ? flavor.shortUnit : 'Próximamente'}</span>
                    </td>
                    <td>
                      {flavor.available ? (
                        <>
                          <strong>{formatUsd(flavor.priceUsd)}</strong>
                          <div style={{ fontSize: '0.76rem', opacity: 0.78 }}>
                            {formatBs(flavor.priceUsd, bcvRate)}
                          </div>
                        </>
                      ) : (
                        <span className="step-pill">Pronto</span>
                      )}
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
