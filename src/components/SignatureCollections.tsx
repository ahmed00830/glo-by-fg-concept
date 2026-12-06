import { CONCEPT_COLLECTIONS, type CollectionSlug } from '../data/conceptCatalog';
import { ArrowRightIcon } from './Icons';
import './SignatureCollections.css';

interface SignatureCollectionsProps {
  onSelectCollection: (slug: CollectionSlug) => void;
}

export function SignatureCollections({ onSelectCollection }: SignatureCollectionsProps) {
  const handleSelect = (slug: CollectionSlug) => {
    onSelectCollection(slug);
    const target = document.getElementById('pieces');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="collections" className="collections" aria-labelledby="collections-heading">
      <div className="container">
        <div className="collections__header reveal">
          <div>
            <span className="eyebrow">Collections</span>
            <h2 id="collections-heading" className="display-heading collections__title">
              Our Collections
            </h2>
          </div>

          <button
            type="button"
            className="collections__view-all"
            onClick={() => handleSelect('all')}
          >
            <span>View All</span>
            <ArrowRightIcon />
          </button>
        </div>

        <div className="collections__grid">
          {CONCEPT_COLLECTIONS.map((col, idx) => (
            <button
              key={col.id}
              type="button"
              onClick={() => handleSelect(col.id)}
              className={`collection-card reveal ${idx === 1 ? 'reveal-delay-1' : idx === 2 ? 'reveal-delay-2' : idx === 3 ? 'reveal-delay-3' : ''}`}
            >
              <img
                src={col.image}
                alt={col.imageAlt}
                loading="lazy"
                className="collection-card__img"
                style={{ objectPosition: col.objectPosition ?? 'center center' }}
              />
              <div className="collection-card__scrim" aria-hidden="true" />
              <div className="collection-card__meta" aria-hidden="true">
                <span>{col.index}</span>
                <span>{col.subtitle}</span>
              </div>
              <div className="collection-card__overlay">
                <h3 className="collection-card__name">{col.title}</h3>
                <ArrowRightIcon className="collection-card__arrow" />
              </div>
            </button>
          ))}
        </div>

        <p className="collections__footnote">
          Concept collection studies — not verified official product categories.
        </p>
      </div>
    </section>
  );
}
