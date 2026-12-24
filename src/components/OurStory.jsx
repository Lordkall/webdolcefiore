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
              src="./images/bolsa-navidad-2.jpg"
              alt="Bolsita especial Dolce Fiore con duraznitos y galletas de mantequilla"
              style={{ objectPosition: 'center 45%' }}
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
              Hoy puedes disfrutar nuestras <strong>Galletas de Mantequilla</strong>,{' '}
              <strong>Duraznitos a base de leche</strong> y{' '}
              <strong>Naranjitas con lluvia de chocolate</strong> en prácticas bolsitas individuales
              desde <strong>$1.00</strong> — y muy pronto volverán los Chocos y nuestras cajas
              personalizadas de regalo.
            </p>
            <p>
              Cada pedido se prepara con ingredientes frescos para que cada galleta llegue suave,
              crujiente e impecable a tus manos.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12 }}>
              <a href={waUrl} target="_blank" rel="noreferrer" className="btn btn--primary">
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
