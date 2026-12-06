import { CRAFTSMANSHIP_IMAGE } from '../data/conceptCatalog';
import { ArrowRightIcon } from './Icons';
import './BrandPhilosophy.css';

export function BrandPhilosophy() {
  return (
    <section id="philosophy" className="philosophy" aria-labelledby="philosophy-heading">
      <div className="container">
        <div className="philosophy__split">
          <div className="philosophy__media reveal-media">
            <img
              src={CRAFTSMANSHIP_IMAGE}
              alt="Macro detail of sculptural brushed champagne-gold rings and diamond facets on travertine"
              loading="lazy"
              className="philosophy__img"
            />
          </div>

          <div className="philosophy__panel reveal">
            <span className="eyebrow">Our Philosophy</span>

            <h2 id="philosophy-heading" className="display-heading philosophy__quote">
              Design leads.
              <br />
              Craftsmanship follows.
              <br />
              <span className="editorial-italic">Meaning endures.</span>
            </h2>

            <p className="philosophy__prose">
              Founded in Cairo as a progressive jewelry and art house, GLO BY FG treats fine
              jewelry as wearable sculpture—conceived for personal expression, architectural
              clarity, and enduring meaning rather than excess.
            </p>

            <a href="#academy" className="philosophy__cta">
              <span>Learn More</span>
              <ArrowRightIcon />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
