import {
  CONCEPT_COLLECTIONS,
  CONCEPT_PIECES,
  type CollectionSlug,
  type ConceptPiece,
} from '../data/conceptCatalog';
import { ArrowRightIcon } from './Icons';
import './FeaturedPieces.css';

interface FeaturedPiecesProps {
  activeCollection: CollectionSlug;
  onSelectCollection: (slug: CollectionSlug) => void;
  onOpenPiece: (piece: ConceptPiece) => void;
}

export function FeaturedPieces({
  activeCollection,
  onSelectCollection,
  onOpenPiece,
}: FeaturedPiecesProps) {
  const filteredPieces =
    activeCollection === 'all'
      ? CONCEPT_PIECES
      : CONCEPT_PIECES.filter((piece) => piece.collectionId === activeCollection);

  return (
    <section id="pieces" className="pieces" aria-labelledby="pieces-heading">
      <div className="container">
        <div className="pieces__top reveal">
          <div>
            <span className="eyebrow">Featured Concept Pieces — Non-Commercial Studies</span>
            <h2 id="pieces-heading" className="display-heading pieces__title">
              Wearable Architecture
            </h2>
          </div>

          <div className="pieces__filters" role="group" aria-label="Filter concept pieces by collection">
            <button
              type="button"
              className={`pieces__filter-btn ${activeCollection === 'all' ? 'is-active' : ''}`}
              onClick={() => onSelectCollection('all')}
            >
              All Studies
            </button>
            {CONCEPT_COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                className={`pieces__filter-btn ${activeCollection === col.id ? 'is-active' : ''}`}
                onClick={() => onSelectCollection(col.id)}
              >
                {col.title}
              </button>
            ))}
          </div>
        </div>

        <div className="pieces__grid">
          {filteredPieces.map((piece) => (
            <button
              key={piece.id}
              type="button"
              onClick={() => onOpenPiece(piece)}
              className="piece-card reveal"
            >
              <div className="piece-card__media">
                <img
                  src={piece.image}
                  alt={piece.imageAlt}
                  loading="lazy"
                  className="piece-card__img"
                  style={{
                    objectPosition: piece.objectPosition ?? 'center center',
                    transform: piece.imageScale ? `scale(${piece.imageScale})` : undefined,
                  }}
                />
                <span className="piece-card__badge">Concept Piece</span>
              </div>

              <div className="piece-card__body">
                <span className="piece-card__collection">{piece.collectionLabel}</span>
                <h3 className="piece-card__title">{piece.title}</h3>
                <p className="piece-card__note">{piece.formNote}</p>

                <div className="piece-card__foot">
                  <span>Inspect Study</span>
                  <ArrowRightIcon />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
