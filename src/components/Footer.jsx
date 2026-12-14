import { ArrowUpRight, MessageCircle, Instagram, MapPin } from 'lucide-react';
import { BRAND } from '../data/catalog';

export default function Footer({ bcvRate }) {
  const waUrl = `https://api.whatsapp.com/send?phone=${BRAND.whatsappNumber}&text=${encodeURIComponent(
    'Hola Dolce Fiore Repostería! Quisiera hacer un pedido.'
  )}`;

  return (
    <footer id="cierre" className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="footer__logo-badge">
              <img src="./images/logo-dolce-fiore.png" alt="Dolce Fiore Repostería" />
            </div>
            <p style={{ margin: 0, maxWidth: '44ch', opacity: 0.9 }}>
              Galletas de Mantequilla · Duraznitos · Naranjitas · Chocos. Horneado artesanal desde{' '}
              <strong>{BRAND.address}</strong>.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
            <a href="#box" className="btn btn--cream">
              Hacer mi pedido ahora <ArrowUpRight size={17} />
            </a>
            <span style={{ fontSize: '0.82rem', opacity: 0.78 }}>
              Tasa BCV activa: Bs. {Number(bcvRate).toFixed(2)} / $
            </span>
          </div>
        </div>

        <div className="footer__links">
          <a href={waUrl} target="_blank" rel="noreferrer" className="footer__pill">
            <MessageCircle size={16} /> WhatsApp · {BRAND.whatsappDisplay}
          </a>
          <a href={BRAND.instagramUrl} target="_blank" rel="noreferrer" className="footer__pill">
            <Instagram size={16} /> Instagram · {BRAND.instagram}
          </a>
          <span className="footer__pill">
            <MapPin size={16} /> {BRAND.address}
          </span>
          <a href="#donde" className="footer__pill">
            Pagos en $ y Bs. (BCV)
          </a>
        </div>

        <div className="footer__legal">
          <span>© {new Date().getFullYear()} Dolce Fiore Repostería. Todos los derechos reservados.</span>
          <span>{BRAND.address}</span>
        </div>
      </div>
    </footer>
  );
}
