import { MessageCircle, Instagram } from 'lucide-react';
import { BRAND } from '../data/catalog';

export default function OurStory() {
  const waUrl = `https://api.whatsapp.com/send?phone=${BRAND.whatsappNumber}&text=${encodeURIComponent(
    'Hola Dolce Fiore Repostería! Quiero saludar y consultar disponibilidad para un pedido.'
  )}`;

  return (
    <section id="historia" className="story">
      <div className="container">
        <div className="story__grid">
          <div className="story__photo">
            <img
              src="./images/caja-bolsa.jpg?v=original"
              alt="Cajita con asa Dolce Fiore con galletas variadas"
            />
            <div className="story__photo-foot">
              <span style={{ fontFamily: 'var(--f-serif)', fontStyle: 'italic' }}>
                Urb. El Prado · Trujillo, Venezuela
              </span>
              <img src="./images/logo-dolce-fiore.png" alt="Logo Dolce Fiore" />
            </div>
          </div>

          <div className="story__copy">
            <span className="eyebrow">Nuestra historia</span>
            <h2 className="section-title" style={{ marginBottom: 22 }}>
              Más que galletas, es <span className="italic-serif">repostería con alma.</span>
            </h2>

            <p>
              Desde <strong>Urbanización El Prado en Trujillo</strong>, en{' '}
              <strong>Dolce Fiore Repostería</strong> horneamos sabores pensados para acompañar las
              sobremesas, los cafés de media tarde y esos detalles que alegran el día.
            </p>
            <p>
              Por eso nos enfocamos en perfeccionar <strong>cuatro recetas emblemáticas</strong>: la
              suavidad mantequillosa de nuestras figuritas doradas, los coloridos duraznitos con
              azúcar brillante, las tiernas naranjitas con lluvia de chocolate y nuestros chocos con
              lluvia de colores.
            </p>
            <p>
              Cada cajita se prepara bajo pedido, cuidando tanto la textura de cada galleta como
              su presentación para que llegue impecable a tus manos.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--primary"
              >
                <MessageCircle size={17} /> WhatsApp {BRAND.whatsappDisplay}
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--outline"
              >
                <Instagram size={17} /> {BRAND.instagram}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
