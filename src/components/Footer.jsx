import { Clock, Mail, MapPin, PhoneCall, Wrench } from 'lucide-react';
import { BRAND, DUBAI_AREAS, SERVICES } from '../data/siteData';
import './Footer.css';

export default function Footer({ onNavigate }) {
  const handleFooterNav = (e, route) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(route);
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <a
            href="#/"
            className="brand-logo"
            aria-label="ApexFix Dubai Home"
            onClick={(e) => handleFooterNav(e, '#/')}
          >
            <span className="brand-icon" aria-hidden="true">
              <Wrench size={20} strokeWidth={2.4} />
            </span>
            <span className="brand-text">
              <strong>ApexFix</strong>
              <small>DUBAI</small>
            </span>
          </a>
          <p className="footer-desc">
            Dubai’s premier same-day home appliance repair specialists. Certified engineers,
            genuine OEM spare parts, and a written 90-day warranty across every Dubai
            community.
          </p>
        </div>

        <div className="footer-col">
          <h4>Our Services</h4>
          <ul>
            {SERVICES.map((s) => {
              const target =
                s.id === 'washing-machine-repair'
                  ? '#/washing-machine-repair'
                  : '#/#services';
              return (
                <li key={s.id}>
                  <a
                    href={target}
                    onClick={(e) => handleFooterNav(e, target)}
                  >
                    {s.title}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Key Dubai Areas</h4>
          <ul>
            {DUBAI_AREAS.slice(0, 6).map((a) => (
              <li key={a.name}>
                <a
                  href="#/#booking-areas"
                  onClick={(e) => handleFooterNav(e, '#/#booking-areas')}
                >
                  {a.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>24/7 Dubai Dispatch</h4>
          <ul className="footer-contact-list">
            <li>
              <PhoneCall size={15} className="text-cyan" aria-hidden="true" />
              <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}>{BRAND.phone}</a>
            </li>
            <li>
              <Mail size={15} className="text-cyan" aria-hidden="true" />
              <a href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
            </li>
            <li>
              <MapPin size={15} className="text-cyan" aria-hidden="true" />
              <span>{BRAND.address}</span>
            </li>
            <li>
              <Clock size={15} className="text-gold" aria-hidden="true" />
              <span>{BRAND.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved. Serving
            Dubai, UAE.
          </p>
          <p>Licensed Home Appliance Repair &amp; Maintenance — Dubai</p>
        </div>
      </div>
    </footer>
  );
}
