import { BRAND_LINKS } from '../data/conceptCatalog';
import { ArrowUpRightIcon } from './Icons';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <span className="site-footer__wordmark">GLO BY FG</span>
            <span className="site-footer__address">
              35 Baghdad Street, Korba, Heliopolis, Cairo, Egypt.
            </span>
          </div>

          <div className="site-footer__links">
            <a
              href={BRAND_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__link"
            >
              <span>Instagram</span>
              <ArrowUpRightIcon />
            </a>
            <a
              href={BRAND_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__link"
            >
              <span>LinkedIn</span>
              <ArrowUpRightIcon />
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__disclaimer">
            <strong>Unofficial Concept Demo:</strong> Prepared by an independent web designer as a
            visual direction proposal. Not an official brand guideline or website for GLO BY FG, and
            implies no affiliation, endorsement, or authorization. All featured items and collections
            are non-commercial concept studies.
          </p>
          <span className="eyebrow eyebrow--champagne">Concept Study</span>
        </div>
      </div>
    </footer>
  );
}
