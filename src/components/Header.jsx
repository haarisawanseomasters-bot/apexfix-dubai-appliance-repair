import { useState, useEffect } from 'react';
import {
  PhoneCall,
  Wrench,
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  WashingMachine,
  RefreshCw,
  Flame,
  Utensils,
  Snowflake,
} from 'lucide-react';
import TrackButton from './TrackButton';
import { BRAND, NAV_LINKS, SERVICES } from '../data/siteData';
import './Header.css';

const SERVICE_ICONS = {
  'washing-machine-repair': WashingMachine,
  'washer-dryer-repair': RefreshCw,
  'cooking-range-repair': Flame,
  'dishwasher-repair': Utensils,
  'fridge-repair': Snowflake,
};

const DROPDOWN_SERVICES = SERVICES.filter(
  (s) => s.id !== 'home-appliances-repair'
);

export default function Header({ currentRoute = '#/', onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, targetRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    setServicesOpen(false);
    if (onNavigate) {
      onNavigate(targetRoute);
    } else {
      window.location.hash = targetRoute;
    }
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a
          href="#/"
          className="brand-logo"
          aria-label="ApexFix Dubai Home"
          onClick={(e) => handleLinkClick(e, '#/')}
        >
          <span className="brand-icon" aria-hidden="true">
            <Wrench size={20} strokeWidth={2.4} />
          </span>
          <span className="brand-text">
            <strong>ApexFix</strong>
            <small>DUBAI</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => {
            const isActive =
              (item.route === '#/' && (currentRoute === '#/' || currentRoute === '')) ||
              (item.route === '#/about' && currentRoute === '#/about');

            if (item.hasDropdown) {
              return (
                <div
                  key={item.label}
                  className="nav-dropdown-wrap"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <a
                    href={item.route}
                    className={`nav-link nav-dropdown-trigger ${servicesOpen ? 'is-open' : ''}`}
                    onClick={(e) => handleLinkClick(e, item.route)}
                  >
                    <span>{item.label}</span>
                    <ChevronDown size={15} className="nav-chevron" aria-hidden="true" />
                  </a>

                  {servicesOpen && (
                    <div className="nav-mega-dropdown" role="menu">
                      <div className="mega-services-grid">
                        {DROPDOWN_SERVICES.map((service) => {
                          const Icon = SERVICE_ICONS[service.id] || Wrench;
                          const target =
                            service.id === 'washing-machine-repair'
                              ? '#/washing-machine-repair'
                              : '#/#services';
                          return (
                            <a
                              key={service.id}
                              href={target}
                              className="mega-service-item"
                              role="menuitem"
                              onClick={(e) => handleLinkClick(e, target)}
                            >
                              <span className="mega-item-icon" aria-hidden="true">
                                <Icon size={17} />
                              </span>
                              <div>
                                <strong>{service.title}</strong>
                                <p>{service.description}</p>
                              </div>
                            </a>
                          );
                        })}
                      </div>

                      <div className="mega-cta-panel">
                        <span className="mega-cta-phone-icon" aria-hidden="true">
                          <PhoneCall size={22} />
                        </span>
                        <div>
                          <strong>Need it today?</strong>
                          <p>Call now to check the next available Dubai visit.</p>
                        </div>
                        <a
                          href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                          className="mega-cta-number"
                        >
                          {BRAND.phone}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.label}
                href={item.route}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
                onClick={(e) => handleLinkClick(e, item.route)}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`} className="header-phone">
            <PhoneCall size={16} aria-hidden="true" />
            <span>{BRAND.phone}</span>
          </a>
          <TrackButton
            href="#/#booking-areas"
            variant="primary"
            className="header-cta"
            onClick={(e) => handleLinkClick(e, '#/#booking-areas')}
          >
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
          <a
            href="#/"
            className="mobile-nav-link"
            onClick={(e) => handleLinkClick(e, '#/')}
          >
            Home
          </a>
          <a
            href="#/about"
            className="mobile-nav-link"
            onClick={(e) => handleLinkClick(e, '#/about')}
          >
            About Us
          </a>
          <div className="mobile-services-group">
            <a
              href="#/#services"
              className="mobile-nav-link"
              onClick={(e) => handleLinkClick(e, '#/#services')}
            >
              Services
            </a>
            <div className="mobile-sublinks">
              {DROPDOWN_SERVICES.map((s) => {
                const target =
                  s.id === 'washing-machine-repair'
                    ? '#/washing-machine-repair'
                    : '#/#services';
                return (
                  <a
                    key={s.id}
                    href={target}
                    onClick={(e) => handleLinkClick(e, target)}
                  >
                    {s.title}
                  </a>
                );
              })}
            </div>
          </div>
          <a
            href="#/#booking-areas"
            className="mobile-nav-link"
            onClick={(e) => handleLinkClick(e, '#/#booking-areas')}
          >
            Contact Us
          </a>
        </nav>
      )}
    </header>
  );
}
