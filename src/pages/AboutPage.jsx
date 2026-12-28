import { Award, CheckCircle2, Clock, ShieldCheck, Wrench } from 'lucide-react';
import TrackButton from '../components/TrackButton';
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
      {/* 1. Dedicated About Us Banner */}
      <section className="about-page-banner">
        <div className="container about-banner-inner">
          <nav className="about-breadcrumb" aria-label="Breadcrumb">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('#/');
              }}
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="crumb-current">About Us</span>
          </nav>

          <h1 className="about-banner-title">
            About <span className="text-cyan">ApexFix Dubai</span>
          </h1>
          <p className="about-banner-subtitle">
            Trusted by 18,400+ Dubai homeowners and property managers since 2014 for fast,
            transparent, and factory-grade home appliance repair.
          </p>
        </div>
      </section>

      {/* 2. Distinct About Us Section (Different layout from Home Page About section) */}
      <section className="section-light about-story-section">
        <div className="container">
          <div className="about-story-grid">
            <div className="about-story-media reveal-left">
              <div className="about-story-frame">
                <img
                  src="./images/hero-technician.jpg"
                  alt="ApexFix Dubai certified appliance engineering team in luxury Dubai residence"
                  title="ApexFix Dubai — Certified Engineering Team"
                  width="1280"
                  height="720"
                  className="about-story-img"
                />
                <div className="about-story-badge">
                  <Award size={24} aria-hidden="true" />
                  <div>
                    <strong>12+ Years</strong>
                    <small>Serving Dubai Homes</small>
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
                Founded in Al Quoz, Dubai in 2014, ApexFix Dubai was created to replace
                unreliable callout technicians with punctual, uniformed, DED-licensed
                appliance engineers.
              </p>

              <p className="about-story-text">
                Every service van carries genuine OEM spare parts for European and Asian
                appliances so your washing machine, washer dryer, cooking range, dishwasher,
                or French-door refrigerator is restored cleanly on the very first visit.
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
                href="#/#booking-areas"
                variant="primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('#/#booking-areas');
                }}
              >
                <span>Book a Dubai Technician</span>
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
