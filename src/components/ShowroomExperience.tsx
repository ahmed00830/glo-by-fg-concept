import { BRAND_LINKS, SHOWROOM_IMAGE } from '../data/conceptCatalog';
import { ArrowUpRightIcon } from './Icons';
import './ShowroomExperience.css';

export function ShowroomExperience() {
  return (
    <section id="showroom" className="showroom" aria-labelledby="showroom-heading">
      <div className="container">
        <div className="showroom__split">
          <div className="showroom__content reveal">
            <span className="eyebrow">Our Showroom</span>

            <h2 id="showroom-heading" className="display-heading showroom__title">
              Korba, Heliopolis,
              <br />
              <span className="editorial-italic">Cairo.</span>
            </h2>

            <address className="showroom__address">
              35 Baghdad Street, Korba,
              <br />
              Heliopolis, Cairo, Egypt.
            </address>

            <p className="showroom__note">
              For official inquiries and brand updates, connect directly with GLO BY FG through
              their official public channels.
            </p>

            <div className="showroom__actions">
              <a
                href={BRAND_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="showroom__link"
              >
                <span>Contact via Instagram</span>
                <ArrowUpRightIcon />
              </a>

              <a
                href={BRAND_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="showroom__link"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon />
              </a>
            </div>
          </div>

          <div className="showroom__media reveal-media">
            <img
              src={SHOWROOM_IMAGE}
              alt="Architectural concept gallery interior in Korba, Heliopolis with warm limestone arches and travertine plinths"
              loading="lazy"
              className="showroom__img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
