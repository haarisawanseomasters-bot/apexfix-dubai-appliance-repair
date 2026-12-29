import { ArrowUpRight, CheckCircle2, Settings } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import './ServicesSection.css';

export default function ServicesSection({ onSelectService, onNavigate }) {
  return (
    <section id="services" className="section-light services-section">
      <div className="container">
        <div className="services-header reveal-up">
          <div>
            <div className="eyebrow-pill">
              <Settings size={14} aria-hidden="true" />
              <span>Our Core Dubai Services</span>
            </div>
            <h2 className="section-title">
              6 Specialized <span className="text-cyan">Appliance Repair</span> Solutions
            </h2>
          </div>
          <p className="section-subtitle">
            Every repair is performed inside your Dubai home or villa using factory-calibrated
            diagnostic tools and genuine OEM spare parts.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, index) => (
            <article key={service.id} className="service-card reveal-up">
              <div className="service-img-wrap">
                <img
                  src={service.image}
                  alt={service.alt}
                  title={service.imgTitle}
                  width="1280"
                  height="720"
                  loading="lazy"
                  className="service-img"
                />
                <span className="service-num">0{index + 1}</span>
                <span className="service-price">{service.badgeText}</span>
              </div>

              <div className="service-body">
                <span className="service-tag">{service.shortTag}</span>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>

                <ul className="service-highlights">
                  {service.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={14} className="text-cyan" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={
                    service.id === 'washing-machine-repair'
                      ? '#/washing-machine-repair'
                      : '#booking-areas'
                  }
                  className="service-link"
                  onClick={(e) => {
                    if (service.id === 'washing-machine-repair' && onNavigate) {
                      e.preventDefault();
                      onNavigate('#/washing-machine-repair');
                    } else {
                      onSelectService?.(service.title);
                    }
                  }}
                >
                  <span>
                    {service.id === 'washing-machine-repair'
                      ? 'Explore Washing Machine Repair'
                      : `Book ${service.title}`}
                  </span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
