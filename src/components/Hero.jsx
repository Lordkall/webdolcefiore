import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FLAVORS, formatUsd, formatBs } from '../data/catalog';

export default function Hero({ bcvRate }) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: nx, y: ny });
  };

  const handleMouseLeave = () => setParallax({ x: 0, y: 0 });

  const mantequilla = FLAVORS[0];
  const duraznitos = FLAVORS[1];
  const naranjitas = FLAVORS[2];
  const chocos = FLAVORS[3];

  const renderCookie = (flavor, slotClass, depth) => (
    <a
      key={flavor.id}
      href="#sabores"
      className={`hero-float-cookie ${slotClass}`}
      style={{
        transform: `translate3d(${parallax.x * depth}px, ${parallax.y * depth}px, 0)`,
      }}
    >
      <img src={flavor.cutoutImage} alt={flavor.name} />
      <span className="hero-float-cookie__pill">
        {flavor.available
          ? `${flavor.shortName} · ${flavor.shortUnit} · ${formatUsd(flavor.priceUsd)}`
          : `${flavor.shortName} · Próximamente`}
      </span>
    </a>
  );

  return (
    <section
      id="top"
      className="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Subtle bakery background graphics matching reference depth */}
      <div className="hero__bg-arches" aria-hidden="true">
        <span className="arch-a" />
        <span className="arch-b" />
        <span className="arch-c" />
      </div>
      <div className="hero__bg-rays" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="container">
        <div className="hero__inner">
          <div className="hero__cookies-col hero__cookies-col--left">
            {renderCookie(duraznitos, 'hero-float-cookie--far hero-float-cookie--1', -10)}
            {renderCookie(mantequilla, 'hero-float-cookie--near hero-float-cookie--2', 26)}
          </div>

          <div className="hero__center">
            <div className="hero__logo-wrap">
              <img src="./images/logo-dolce-fiore.png" alt="Dolce Fiore Repostería" />
            </div>

            {/* Mobile cookies directly below the logo (all 4 flavors) */}
            <div className="hero__mobile-cookies" aria-hidden="true">
              {renderCookie(mantequilla, 'hero-float-cookie--mobile hero-float-cookie--near hero-float-cookie--1', 0)}
              {renderCookie(duraznitos, 'hero-float-cookie--mobile hero-float-cookie--far hero-float-cookie--2', 0)}
              {renderCookie(chocos, 'hero-float-cookie--mobile hero-float-cookie--near hero-float-cookie--3', 0)}
              {renderCookie(naranjitas, 'hero-float-cookie--mobile hero-float-cookie--far hero-float-cookie--4', 0)}
            </div>

            <span className="hero__badge">Bolsitas individuales · $ y Bs. (Tasa BCV)</span>

            <h1 className="hero__headline">
              Galletas artesanales, <span className="italic-serif">hechas en casa.</span>
            </h1>

            <p className="hero__sub">
              Pide tus bolsitas individuales de Mantequilla, Duraznitos y Naranjitas desde Trujillo.
            </p>

            <div className="hero__ctas">
              <a href="#box" className="btn btn--primary">
                Hacer mi pedido <ArrowRight size={17} />
              </a>
              <a href="#sabores" className="btn btn--outline">
                Ver sabores
              </a>
            </div>

            <span className="hero__micro">
              Bolsitas a {formatUsd(1)} ({formatBs(1, bcvRate)} hoy)
            </span>
          </div>

          <div className="hero__cookies-col hero__cookies-col--right">
            {renderCookie(chocos, 'hero-float-cookie--near hero-float-cookie--3', 24)}
            {renderCookie(naranjitas, 'hero-float-cookie--far hero-float-cookie--4', -12)}
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <a href="#sabores" className="hero__scroll">
            Descubre los sabores <ChevronDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
