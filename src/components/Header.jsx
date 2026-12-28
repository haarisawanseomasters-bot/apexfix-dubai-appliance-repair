import { useState, useEffect } from 'react';
import { PhoneCall, Wrench, Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteData';
import TrackButton from './TrackButton';
import './Header.css';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#hero" className="brand-logo" aria-label="ApexFix Dubai Home">
          <span className="brand-icon" aria-hidden="true">
            <Wrench size={20} strokeWidth={2.4} />
          </span>
          <span className="brand-text">
            <strong>ApexFix</strong>
            <small>DUBAI</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`} className="header-phone">
            <PhoneCall size={16} aria-hidden="true" />
            <span>{BRAND.phone}</span>
          </a>
          <TrackButton href="#booking-areas" variant="primary" className="header-cta">
            <span>Book Repair</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </TrackButton>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="mobile-drawer" aria-label="Mobile Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-nav-link"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#booking-areas"
            className="btn btn-primary"
            onClick={() => setMobileOpen(false)}
          >
            Book Same-Day Repair
          </a>
        </nav>
      )}
    </header>
  );
}
