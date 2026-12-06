import { useEffect } from 'react';
import { BRAND_LINKS, type ConceptPiece } from '../data/conceptCatalog';
import { ArrowUpRightIcon, CloseIcon } from './Icons';
import './PieceModal.css';

interface PieceModalProps {
  piece: ConceptPiece | null;
  onClose: () => void;
}

export function PieceModal({ piece, onClose }: PieceModalProps) {
  useEffect(() => {
    if (!piece) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [piece, onClose]);

  if (!piece) return null;

  return (
    <div
      className="piece-modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="piece-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="piece-modal-title"
      >
        <button
          type="button"
          className="piece-modal__close"
          aria-label="Close concept piece details"
          onClick={onClose}
        >
          <CloseIcon />
        </button>

        <div className="piece-modal__media">
          <img
            src={piece.image}
            alt={piece.imageAlt}
            className="piece-modal__img"
            style={{
              objectPosition: piece.objectPosition ?? 'center center',
              transform: piece.imageScale ? `scale(${piece.imageScale})` : undefined,
            }}
          />
        </div>

        <div className="piece-modal__content">
          <div>
            <span className="eyebrow">{piece.studyCode}</span>
            <h2 id="piece-modal-title" className="display-heading piece-modal__title">
              {piece.title}
            </h2>
            <span className="eyebrow eyebrow--champagne">{piece.collectionLabel}</span>

            <div className="piece-modal__divider" />

            <div>
              <span className="piece-modal__label">Sculptural Form</span>
              <p className="piece-modal__text">{piece.formNote}</p>
            </div>

            <div className="piece-modal__divider" />

            <div>
              <span className="piece-modal__label">Design Intent</span>
              <p className="piece-modal__text">{piece.intent}</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="piece-modal__disclaimer">
              <strong>Unofficial Concept Piece:</strong> This item is a visual design study created
              for demonstration purposes. No real pricing, certifications, material weights, or
              inventory availability are represented.
            </div>

            <div className="piece-modal__actions">
              <a
                href={BRAND_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-btn editorial-btn--emerald"
              >
                <span>Official Instagram</span>
                <ArrowUpRightIcon />
              </a>
              <button type="button" className="editorial-btn" onClick={onClose}>
                Close Study
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
