import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Star, Wrench } from 'lucide-react';
import TrackButton from '../components/TrackButton';
import { BRAND } from '../data/siteData';
import '../sections/HeroSection.css';
import './AboutPage.css';

const PILLARS = [
  {
    icon: Clock,
    title: '60-Minute Dubai Dispatch',
    text: 'Mobile workshops stationed in Al Quoz, Dubai Marina, and Deira for rapid same-day arrival.',
  },
  {
    icon: ShieldCheck,
    title: '90-Day Written Warranty',
    text: 'Every replaced OEM component and calibration is backed by a documented 90-day guarantee.',
  },
  {
    icon: Wrench,
    title: 'Factory-Trained Engineers',
    text: 'Specialists certified on Bosch, Siemens, Miele, LG, Samsung, Smeg, Teka, and Whirlpool.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Instant Dubai Dispatch',
    desc: 'Book online or call our dispatch desk. The nearest stocked van in your Dubai community is assigned immediately.',
  },
  {
    step: '02',
    title: 'Digital Fault Diagnostics',
    desc: 'Our uniformed technician inspects your appliance with calibrated diagnostic tools and gives an upfront AED quote.',
  },
  {
    step: '03',
    title: 'OEM Repair & 90-Day Guarantee',
    desc: 'We complete 98% of repairs on the first visit using genuine OEM parts and issue your 90-day warranty.',
  },
];

export default function AboutPage({ onNavigate }) {
  return (
    <main id="about-page-main">
      {/* 1. Exact Home-Style Banner with Updated About Us Heading, Description & Team Image */}
      <section className="section-light hero-section hero-counter-bg">
        <div className="hero-bg-glow hero-glow-1" aria-hidden="true" />
        <div className="hero-bg-glow hero-glow-2" aria-hidden="true" />
        <div className="hero-grid-pattern" aria-hidden="true" />

        <div className="container hero-grid">
          <div className="hero-content">
            <div className="eyebrow-pill hero-anim">
              <Clock size={14} aria-hidden="true" />
              <span>Trusted Since 2014 • DED-Licensed Dubai Engineers</span>
            </div>

            <h1 className="hero-title hero-anim">
              Dubai’s Trusted
              <br />
              <span className="text-cyan">Appliance Engineers</span>
            </h1>

            <p className="hero-subtitle hero-anim">
              Founded in Al Quoz, Dubai in 2014, ApexFix Dubai pairs punctual, in-house
              technicians with genuine OEM spare parts and a written 90-day warranty—so
              homeowners across Dubai can book with complete confidence.
            </p>

            <div className="hero-cta-row hero-anim">
              <TrackButton
                href="#/#booking-areas"
                variant="primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#/#booking-areas');
                }}
              >
                <span>Book Same-Day Technician</span>
                <ArrowRight size={18} aria-hidden="true" />
              </TrackButton>
              <TrackButton
                href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                variant="outline-dark"
              >
                <span>Call {BRAND.phone}</span>
              </TrackButton>
            </div>

            <div className="hero-trust-row hero-anim">
              <div className="trust-item">
                <CheckCircle2 size={18} className="text-cyan" aria-hidden="true" />
                <span>In-House Engineers</span>
              </div>
              <div className="trust-item">
                <ShieldCheck size={18} className="text-gold" aria-hidden="true" />
                <span>90-Day Written Warranty</span>
              </div>
              <div className="trust-item">
                <Star size={18} className="text-gold" aria-hidden="true" />
                <span>4.9/5 Dubai Rating</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-studio-rings" aria-hidden="true">
              <span className="ring ring-1" />
              <span className="ring ring-2" />
            </div>

            <div className="hero-cutout-stage parallax-hero">
              <img
                src="./images/about-banner-team.jpg"
                alt="Two certified ApexFix Dubai appliance repair engineers in black and copper-orange uniforms holding a diagnostic tablet in a luxury Dubai kitchen"
                title="About ApexFix Dubai — Certified Appliance Engineering Team"
                width="1280"
                height="960"
                className="hero-cutout-img about-hero-rounded"
              />

              <div className="hero-floating-card hero-float-top">
                <span className="wrench-badge-icon" aria-hidden="true">
                  <Wrench size={18} />
                </span>
                <div>
                  <strong>12+ Years in Dubai</strong>
                  <small>Al Quoz • Marina • Downtown • Deira</small>
                </div>
              </div>

              <div className="hero-floating-card hero-float-bottom">
                <div className="rating-badge">98% ★</div>
                <div>
                  <strong>First-Visit Fix Rate</strong>
                  <small>100% Genuine OEM Spare Parts</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scrolling Dubai Brands & Areas Marquee */}
        <div className="hero-marquee-wrap" aria-label="Supported Brands and Dubai Communities">
          <div className="hero-marquee-track">
            {[
              'BOSCH',
              'SIEMENS',
              'MIELE',
              'SAMSUNG',
              'LG',
              'SMEG',
              'WHIRLPOOL',
              'TEKA',
              'DUBAI MARINA',
              'DOWNTOWN DUBAI',
              'PALM JUMEIRAH',
              'ARABIAN RANCHES',
              'BOSCH',
              'SIEMENS',
              'MIELE',
              'SAMSUNG',
              'LG',
              'SMEG',
              'WHIRLPOOL',
              'TEKA',
            ].map((item, idx) => (
              <span key={`${item}-${idx}`} className="marquee-item">
                <span className="marquee-dot" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Distinct About Us Story & Process Section */}
      <section id="about-story" className="section-light about-story-section">
        <div className="container">
          <div className="about-story-grid">
            <div className="about-story-media reveal-left">
              <div className="about-story-frame">
                <img
                  src="./images/service-fridge.jpg"
                  alt="ApexFix Dubai technician diagnosing a built-in French-door refrigerator with a digital multimeter"
                  title="Precision Appliance Diagnostics — ApexFix Dubai"
                  width="1280"
                  height="720"
                  className="about-story-img"
                />
                <div className="about-story-badge">
                  <ShieldCheck size={24} aria-hidden="true" />
                  <div>
                    <strong>98% First-Visit</strong>
                    <small>Fix Rate Across Dubai</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="about-story-content reveal-right">
              <div className="eyebrow-pill">
                <CheckCircle2 size={14} aria-hidden="true" />
                <span>Our Story &amp; Engineering Standards</span>
              </div>

              <h2 className="section-title">
                Built for <span className="text-cyan">Dubai’s Modern Kitchens</span> &amp; Villas
              </h2>

              <p className="about-story-lead">
                Homeowners invite us into their kitchens and utility rooms expecting respect,
                honesty, and lasting workmanship—and that is exactly how we built our
                reputation across Dubai.
              </p>

              <p className="about-story-text">
                Every mobile workshop leaves our Al Quoz hub stocked with genuine OEM parts for
                Bosch, Siemens, Miele, LG, Samsung, Smeg, and Teka—covering{' '}
                <a
                  href="#/washing-machine-repair"
                  className="inline-seo-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#/washing-machine-repair');
                  }}
                >
                  washing machine repair
                </a>
                ,{' '}
                <a
                  href="#/washer-dryer-repair"
                  className="inline-seo-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#/washer-dryer-repair');
                  }}
                >
                  washer dryer repair
                </a>
                ,{' '}
                <a
                  href="#/cooking-range-repair"
                  className="inline-seo-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#/cooking-range-repair');
                  }}
                >
                  cooking range repair
                </a>
                ,{' '}
                <a
                  href="#/dishwasher-repair"
                  className="inline-seo-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#/dishwasher-repair');
                  }}
                >
                  dishwasher repair
                </a>
                , and{' '}
                <a
                  href="#/fridge-repair"
                  className="inline-seo-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#/fridge-repair');
                  }}
                >
                  24/7 fridge repair
                </a>{' '}
                across Dubai.
              </p>

              <div className="about-pillars-list">
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={pillar.title} className="about-pillar-row">
                      <div className="about-pillar-icon" aria-hidden="true">
                        <Icon size={20} />
                      </div>
                      <div>
                        <h3>{pillar.title}</h3>
                        <p>{pillar.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <TrackButton
                href="#/contact"
                variant="primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#/contact');
                }}
              >
                <span>Contact &amp; Book Dubai Visit</span>
                <ArrowRight size={17} aria-hidden="true" />
              </TrackButton>
            </div>
          </div>

          {/* 3-Step Engineering Process Row */}
          <div className="about-process-grid">
            {WORKFLOW_STEPS.map((item) => (
              <article key={item.step} className="about-process-card reveal-up">
                <span className="process-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
