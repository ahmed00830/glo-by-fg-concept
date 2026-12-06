import { useState } from 'react';
import { GLO_ACADEMY_TOPICS, PHILOSOPHY_IMAGE } from '../data/conceptCatalog';
import { ArrowRightIcon } from './Icons';
import './GloAcademy.css';

export function GloAcademy() {
  const [expanded, setExpanded] = useState(true);

  return (
    <section id="academy" className="academy" aria-labelledby="academy-heading">
      <div className="container">
        <div className="academy__split">
          <div className="academy__copy reveal">
            <span className="eyebrow">GLO Academy</span>
            <h2 id="academy-heading" className="display-heading academy__title">
              Lab-Grown Diamonds
              <br />
              <span className="editorial-italic">&amp; Natural Gemstones</span>
            </h2>
            <p className="academy__intro">
              Explore modern fine jewelry with clarity and confidence. We share transparent,
              responsible education on how lab-grown diamonds and natural gemstones differ in
              origin, structure, and character.
            </p>
            <button
              type="button"
              className="academy__toggle"
              aria-expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
            >
              <span>{expanded ? 'Hide Study Notes' : 'Discover More'}</span>
              <ArrowRightIcon />
            </button>
          </div>

          <div className="academy__media reveal-media">
            <img
              src={PHILOSOPHY_IMAGE}
              alt="Sculptural diamond and champagne-gold jewelry study in soft gallery light"
              loading="lazy"
              className="academy__img"
            />
          </div>
        </div>

        {expanded && (
          <div className="academy__grid">
            {GLO_ACADEMY_TOPICS.map((topic, idx) => (
              <article
                key={topic.index}
                className={`academy-card reveal ${idx === 1 ? 'reveal-delay-1' : idx === 2 ? 'reveal-delay-2' : ''}`}
              >
                <div className="academy-card__top">
                  <span className="eyebrow">{topic.tag}</span>
                  <span className="academy-card__index">{topic.index}</span>
                </div>

                <h3 className="academy-card__title">{topic.title}</h3>
                <p className="academy-card__summary">{topic.summary}</p>

                <ul className="academy-card__list">
                  {topic.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
