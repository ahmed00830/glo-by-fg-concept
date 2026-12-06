import { CRAFTSMANSHIP_IMAGE } from '../data/conceptCatalog';
import './CraftsmanshipDetail.css';

const CRAFT_NOTES = [
  {
    num: '01',
    title: 'Architectural Proportion',
    text: 'Every millimeter of negative space is calibrated so the piece reads clearly from across a room and up close.',
  },
  {
    num: '02',
    title: 'Surface & Tension',
    text: 'Restrained brushed champagne-metal finishes soften reflection, letting gemstone facets carry crisp light.',
  },
  {
    num: '03',
    title: 'Structural Poise',
    text: 'Settings are conceived as part of the sculpture itself—never an afterthought hidden beneath the stone.',
  },
];

export function CraftsmanshipDetail() {
  return (
    <section className="craft" aria-labelledby="craft-heading">
      <div className="container">
        <div className="craft__layout">
          <div className="craft__copy reveal">
            <span className="eyebrow">Craftsmanship &amp; Detail</span>
            <h2 id="craft-heading" className="display-heading craft__title">
              Precision in the
              <br />
              quietest details.
            </h2>
            <p className="craft__lead">
              When design leads, every junction—from bezel edge to inner curvature—exists to
              serve longevity, comfort, and sculptural clarity.
            </p>

            <div className="craft__details">
              {CRAFT_NOTES.map((item) => (
                <div key={item.num} className="craft__detail-row">
                  <span className="craft__detail-num">{item.num}</span>
                  <div>
                    <h3 className="craft__detail-title">{item.title}</h3>
                    <p className="craft__detail-text">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="craft__visual reveal reveal-delay-1">
            <img
              src={CRAFTSMANSHIP_IMAGE}
              alt="Macro detail study of brushed champagne-metal rings and faceted diamond geometry on travertine"
              loading="lazy"
              className="craft__img"
            />
            <span className="craft__frame-note">Macro Surface Study</span>
          </div>
        </div>
      </div>
    </section>
  );
}
