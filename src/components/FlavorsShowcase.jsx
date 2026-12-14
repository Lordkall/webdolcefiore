import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { FLAVORS, formatUsd, formatBs } from '../data/catalog';

export default function FlavorsShowcase({ bcvRate, onQuickAddFlavor }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = FLAVORS[activeIndex];

  const goPrev = () => {
    setActiveIndex((prev) => (prev === 0 ? FLAVORS.length - 1 : prev - 1));
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev === FLAVORS.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="sabores"
      className="flavors"
      style={{
        backgroundColor: current.bgColor,
        color: current.inkColor,
      }}
    >
      <div className="container">
        <div className="flavors__header">
          <div>
            <span className="eyebrow">Nuestros 4 sabores</span>
            <h2 className="section-title">
              Muchos antojos. <span className="italic-serif">Un dulce dilema:</span> elegir.
            </h2>
          </div>

          <div className="flavors__counter" aria-live="polite">
            0{activeIndex + 1} / 0{FLAVORS.length}
          </div>
        </div>

        <div className="flavors__stage">
          <div className="flavors__photo-frame">
            <img src={current.image} alt={current.name} />
            <div className="flavors__price-chip">
              <strong>
                {current.portionLabel} · {formatUsd(current.priceUsd)}
              </strong>
              <span>{formatBs(current.priceUsd, bcvRate)}</span>
            </div>
          </div>

          <div>
            <h3 className="flavors__name">{current.name}</h3>
            <p className="flavors__tagline">{current.tagline}</p>
            <p className="flavors__desc">{current.description}</p>

            <div className="flavors__tags">
              {current.tags.map((tag) => (
                <span key={tag} className="flavor-tag">
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="#box"
              className="btn btn--primary"
              onClick={() => onQuickAddFlavor(current.id)}
            >
              <Plus size={17} /> Incluir {current.shortName} en mi caja
            </a>
          </div>
        </div>

        <div className="flavors__carousel">
          <button
            type="button"
            className="carousel-arrow"
            onClick={goPrev}
            aria-label="Sabor anterior"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="flavors__cards">
            {FLAVORS.map((flavor, idx) => (
              <button
                key={flavor.id}
                type="button"
                className={`flavor-thumb ${idx === activeIndex ? 'is-active' : ''}`}
                style={{ backgroundColor: flavor.cardColor }}
                onClick={() => setActiveIndex(idx)}
              >
                <img
                  src={flavor.cutoutImage}
                  alt={flavor.name}
                  style={{ objectFit: 'contain', background: '#ffffff', padding: 4 }}
                />
                <div>
                  <strong>{flavor.shortName}</strong>
                  <span>
                    {flavor.portionLabel} · {formatUsd(flavor.priceUsd)}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="carousel-arrow"
            onClick={goNext}
            aria-label="Siguiente sabor"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
