import { BRAND_LINKS } from '../data/conceptCatalog';
import { ArrowUpRightIcon } from './Icons';
import './FinalStatement.css';

export function FinalStatement() {
  return (
    <section className="statement" aria-labelledby="statement-heading">
      <div className="container statement__inner reveal">
        <h2 id="statement-heading" className="display-heading statement__title">
          Luxury, <span className="editorial-italic">evolved.</span>
        </h2>

        <div className="statement__follow">
          <span className="eyebrow eyebrow--champagne">Follow Our Journey</span>
          <a
            href={BRAND_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="statement__link"
          >
            <span>Instagram @globyfg</span>
            <ArrowUpRightIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
