import { ArrowRightIcon } from './Icons';
import './Hero.css';

interface HeroProps {
  imageSrc: string;
}

export function Hero({ imageSrc }: HeroProps) {
  return (
    <section id="top" className="hero" aria-label="GLO BY FG Editorial Opening">
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__rule" aria-hidden="true" />
            <span className="eyebrow eyebrow--champagne">Cairo — Jewelry &amp; Art House</span>
          </div>

          <h1 className="hero__title">
            JEWELRY
            <br />
            IS ART.
          </h1>

          <p className="hero__sub">Designed for individuality.</p>

          <div className="hero__cta-wrap">
            <a href="#collections" className="editorial-btn editorial-btn--light">
              <span>Explore the Collection</span>
              <ArrowRightIcon />
            </a>
          </div>
        </div>

        <div className="hero__visual" data-parallax="0.06">
          <div className="hero__frame">
            <img
              src={imageSrc}
              alt="Sculptural fine jewelry editorial portrait in warm gallery light"
              className="hero__img"
              fetchPriority="high"
            />
            <div className="hero__frame-vignette" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-label">Scroll</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
