import { useEffect, useState } from 'react';
import { CloseIcon, MenuIcon } from './Icons';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Collections', href: '#collections', num: '01' },
  { label: 'Our Philosophy', href: '#philosophy', num: '02' },
  { label: 'GLO Academy', href: '#academy', num: '03' },
  { label: 'Showroom', href: '#showroom', num: '04' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container site-header__inner">
          <a href="#top" className="site-header__brand" aria-label="GLO BY FG Concept Home">
            <span className="site-header__wordmark">GLO BY FG</span>
            <span className="site-header__tag">Concept</span>
          </a>

          <nav className="site-header__nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="site-header__link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header__right">
            <a href="#pieces" className="site-header__study-link">
              Concept Pieces
            </a>
            <button
              type="button"
              className="site-header__menu-btn"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setMenuOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer__top">
          <span className="site-header__wordmark">GLO BY FG</span>
          <button
            type="button"
            className="site-header__menu-btn"
            aria-label="Close navigation menu"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="mobile-drawer__links" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-drawer__link"
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
            >
              <span className="mobile-drawer__num">{item.num}</span>
              <span>{item.label}</span>
            </a>
          ))}
          <a
            href="#pieces"
            className="mobile-drawer__link"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            <span className="mobile-drawer__num">05</span>
            <span>Concept Pieces</span>
          </a>
        </nav>

        <div className="mobile-drawer__foot">
          <span className="eyebrow eyebrow--champagne">Unofficial Visual Concept</span>
          <span>35 Baghdad Street, Korba, Heliopolis, Cairo, Egypt.</span>
        </div>
      </div>
    </>
  );
}
