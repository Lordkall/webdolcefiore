import { REVIEWS } from '../data/catalog';

export default function Reviews() {
  return (
    <section id="resenas" className="reviews">
      <div className="container">
        <div className="reviews__top">
          <div>
            <span className="eyebrow">Reseñas</span>
            <h2 className="section-title">
              No solo lo <span className="italic-serif">decimos nosotros.</span>
            </h2>
          </div>

          <div className="reviews__ticket">
            <div style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.1em' }}>
              CLIENTES FELICES
            </div>
            <div className="reviews__score">5.0 ★</div>
            <div style={{ fontSize: '0.82rem', opacity: 0.85 }}>
              Calidad artesanal garantizada
            </div>
          </div>
        </div>

        <div className="reviews__cards">
          {REVIEWS.map((item) => (
            <article key={item.id} className="review-card">
              <div>
                <div className="review-card__stars" aria-label="5 de 5 estrellas">
                  ★★★★★
                </div>
                <blockquote style={{ marginTop: 10 }}>“{item.quote}”</blockquote>
              </div>

              <div className="review-card__foot">
                <span>{item.author}</span>
                <span className="step-pill">{item.tag}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
