import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  PhoneCall,
  Plus,
  Wrench,
  X,
} from 'lucide-react';
import TrackButton from '../components/TrackButton';
import { BRAND } from '../data/siteData';
import { SERVICE_PAGES } from '../data/servicePagesData';
import '../sections/HeroSection.css';
import './WashingMachinePage.css';

export default function ServiceDetailPage({
  serviceId = 'washing-machine-repair',
  onNavigate,
  onSelectService,
}) {
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    setOpenFaq(0);
  }, [serviceId]);
  const page = SERVICE_PAGES[serviceId] || SERVICE_PAGES['washing-machine-repair'];
  const HeroIcon = page.hero.icon;

  const handleBookService = (e) => {
    e?.preventDefault();
    onSelectService?.(page.serviceTitle);
    onNavigate?.('#/contact');
  };

  const relatedServices = Object.values(SERVICE_PAGES).filter(
    (s) => s.id !== page.id
  );

  const renderSection = (key) => {
    switch (key) {
      case 'hero':
        return (
          <section key="hero" className="section-light washer-hero-section hero-counter-bg">
            <div className="hero-bg-glow hero-glow-1" aria-hidden="true" />
            <div className="hero-bg-glow hero-glow-2" aria-hidden="true" />
            <div className="hero-grid-pattern" aria-hidden="true" />

            <div className="washer-hero-grid">
              <div className="washer-hero-copy">
                <div className="eyebrow-pill hero-anim">
                  <HeroIcon size={14} aria-hidden="true" />
                  <span>{page.hero.eyebrow}</span>
                </div>

                <h1 className="hero-title hero-anim">
                  {page.hero.titleLine1}
                  <br />
                  <span className="text-cyan">{page.hero.titleLine2}</span>
                </h1>

                <p className="hero-subtitle hero-anim">{page.hero.subtitle}</p>

                <div className="hero-cta-row hero-anim">
                  <TrackButton
                    href="#/#booking-areas"
                    variant="primary"
                    onClick={handleBookService}
                  >
                    <span>Book Repair Now</span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </TrackButton>
                  <TrackButton
                    href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                    variant="outline-dark"
                  >
                    <PhoneCall size={17} aria-hidden="true" />
                    <span>Call {BRAND.phone}</span>
                  </TrackButton>
                </div>

                <div className="washer-hero-checklist hero-anim">
                  {page.hero.checklist.map((item) => (
                    <span key={item}>
                      <CheckCircle2 size={16} className="text-cyan" aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="washer-hero-visual-flush">
                <img
                  src={page.hero.image}
                  alt={page.hero.alt}
                  title={page.hero.imgTitle}
                  width="1280"
                  height="720"
                  className="washer-hero-flush-img"
                />
                <div className="washer-flush-badge">
                  <div className="rating-badge">OEM</div>
                  <div>
                    <strong>{page.hero.badgeTitle}</strong>
                    <small>{page.hero.badgeSub}</small>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 'overview':
        return (
          <section key="overview" className="washer-overview-section">
            <div className="washer-overview-panel">
              <div className="washer-overview-media reveal-left">
                <img
                  src={page.overview.image}
                  alt={page.overview.alt}
                  title={page.overview.imgTitle}
                  width="1280"
                  height="720"
                />
              </div>

              <div className="washer-overview-content reveal-right">
                <span className="washer-dark-eyebrow">{page.overview.eyebrow}</span>
                <h2>{page.overview.title}</h2>
                <p className="washer-overview-lead">{page.overview.lead}</p>

                <div className="washer-overview-points">
                  {page.overview.points.map((pt) => {
                    const Icon = pt.icon;
                    return (
                      <div key={pt.title} className="washer-ov-card">
                        <span className="washer-ov-icon" aria-hidden="true">
                          <Icon size={20} />
                        </span>
                        <div>
                          <h3>{pt.title}</h3>
                          <p>{pt.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        );

      case 'faults':
        return (
          <section key="faults" className="section-light washer-faults-section">
            <div className="container">
              <div className="washer-sec-head reveal-up">
                <div className="eyebrow-pill">
                  <Wrench size={14} aria-hidden="true" />
                  <span>{page.faults.eyebrow}</span>
                </div>
                <h2 className="section-title">
                  {page.faults.titlePre}{' '}
                  <span className="text-cyan">{page.faults.titleAccent}</span>
                </h2>
                <p className="section-subtitle">{page.faults.subtitle}</p>
              </div>

              <div className="washer-faults-grid">
                {page.faults.items.map((fault, i) => {
                  const Icon = fault.icon;
                  return (
                    <article
                      key={fault.num}
                      className={`washer-fault-card ${i % 2 === 1 ? 'is-warm' : ''} reveal-up`}
                    >
                      <div className="fault-card-top">
                        <div className="fault-title-wrap">
                          <span className="fault-icon" aria-hidden="true">
                            <Icon size={18} />
                          </span>
                          <h3>{fault.title}</h3>
                        </div>
                        <span className="fault-num">{fault.num}</span>
                      </div>

                      <div className="fault-card-split">
                        <div>
                          <small>WHAT YOU MAY NOTICE</small>
                          <p>{fault.notice}</p>
                        </div>
                        <div>
                          <small>APEXFIX RESPONSE</small>
                          <p>{fault.response}</p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="washer-safety-callout reveal-up">
                <Wrench size={18} className="text-cyan" aria-hidden="true" />
                <p>
                  <strong>Safety Notice:</strong> {page.faults.safetyText}
                </p>
              </div>
            </div>
          </section>
        );

      case 'types':
        return (
          <section key="types" className="section-light washer-types-section">
            <div className="container">
              <div className="washer-sec-head center reveal-up">
                <div className="eyebrow-pill">
                  <HeroIcon size={14} aria-hidden="true" />
                  <span>{page.types.eyebrow}</span>
                </div>
                <h2 className="section-title">
                  {page.types.titlePre}{' '}
                  <span className="text-cyan">{page.types.titleAccent}</span>
                </h2>
                <p className="section-subtitle">{page.types.subtitle}</p>
              </div>

              <div className="washer-types-grid">
                {page.types.items.map((type) => (
                  <a
                    key={type.title}
                    href="#/#booking-areas"
                    className="washer-type-card reveal-up"
                    onClick={handleBookService}
                  >
                    <div className="type-img-wrap">
                      <img
                        src={type.image}
                        alt={type.alt}
                        title={type.imgTitle}
                        width="1280"
                        height="720"
                        loading="lazy"
                      />
                    </div>
                    <div className="type-card-body">
                      <div className="type-title-row">
                        <h3>{type.title}</h3>
                        <span className="type-arrow" aria-hidden="true">
                          <ArrowRight size={16} />
                        </span>
                      </div>
                      <p>{type.desc}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        );

      case 'process':
        return (
          <section key="process" className="section-dark washer-process-section">
            <div className="container">
              <div className="washer-process-head reveal-up">
                <h2 className="section-title">
                  {page.process.titlePre}{' '}
                  <span className="text-cyan">{page.process.titleAccent}</span>
                </h2>
                <a
                  href="#/#booking-areas"
                  className="process-cta-link"
                  onClick={handleBookService}
                >
                  <span>Start your booking</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </a>
              </div>

              <div className="washer-process-grid">
                {page.process.steps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <article key={step.num} className="washer-process-col reveal-up">
                      <div className="wp-top">
                        <span className="wp-icon" aria-hidden="true">
                          <Icon size={22} />
                        </span>
                        <span className="wp-num">{step.num}</span>
                      </div>
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        );

      case 'closing':
        return (
          <section key="closing" className="section-light washer-closing-section">
            <div className="container washer-closing-grid">
              <div className="washer-faq-col reveal-left">
                <h2 className="section-title">
                  Frequently Asked <span className="text-cyan">Questions</span>
                </h2>

                <div className="washer-faq-list">
                  {page.closing.faqs.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={item.q} className={`w-faq-item ${isOpen ? 'is-open' : ''}`}>
                        <button
                          type="button"
                          className="w-faq-btn"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        >
                          <span>{item.q}</span>
                          <span className="w-faq-toggle" aria-hidden="true">
                            {isOpen ? <X size={16} /> : <Plus size={16} />}
                          </span>
                        </button>
                        {isOpen && <p className="w-faq-answer">{item.a}</p>}
                      </div>
                    );
                  })}
                </div>
              </div>

              <aside className="washer-urgent-card reveal-right">
                <span className="urgent-icon-box" aria-hidden="true">
                  <MessageSquare size={22} />
                </span>
                <span className="urgent-eyebrow">NEED URGENT HELP TODAY?</span>
                <h2>{page.closing.urgentTitle}</h2>
                <p>{page.closing.urgentDesc}</p>
                <TrackButton
                  href="#/contact"
                  variant="primary"
                  className="urgent-full-btn"
                  onClick={handleBookService}
                >
                  <span>{page.closing.ctaLabel}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </TrackButton>
                <a
                  href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                  className="urgent-call-link"
                >
                  Or call directly: {BRAND.phone}
                </a>
              </aside>
            </div>

            {/* Site-wide Contextual Internal Links Strip */}
            <div className="container related-services-strip reveal-up">
              <div className="related-strip-head">
                <strong>Explore Other Dubai Appliance Repair Services:</strong>
                <a
                  href="#/about"
                  className="inline-seo-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#/about');
                  }}
                >
                  About ApexFix Dubai →
                </a>
              </div>
              <div className="related-links-pills">
                {relatedServices.map((rel) => (
                  <a
                    key={rel.id}
                    href={rel.route}
                    className="related-pill-link"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.(rel.route);
                    }}
                  >
                    {rel.serviceTitle} in Dubai
                  </a>
                ))}
                <a
                  href="#/contact"
                  className="related-pill-link is-cta"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#/contact');
                  }}
                >
                  Contact &amp; Book Now
                </a>
              </div>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <main id="service-detail-main">
      {page.sectionOrder.map((sectionKey) => renderSection(sectionKey))}
    </main>
  );
}
