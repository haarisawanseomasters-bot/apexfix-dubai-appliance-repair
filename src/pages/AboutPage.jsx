import { ArrowRight, Award, CheckCircle2, Clock, ShieldCheck, Star, Wrench } from 'lucide-react';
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
      {/* 1. Home-Style 2-Column Split Banner with New Generated Team Image */}
      <section className="about-page-banner">
        <div className="about-banner-glow" aria-hidden="true" />
        <div className="container about-banner-grid">
          <div className="about-banner-content">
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
              Dubai’s Certified
              <br />
              <span className="text-cyan">Appliance Engineers</span>
            </h1>

            <p className="about-banner-subtitle">
              Since 2014, ApexFix Dubai has set the benchmark for punctual, uniformed, and
              factory-grade home appliance repair across every Dubai community.
            </p>

            <div className="about-banner-actions">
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
                href="#about-story"
                variant="outline-dark"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('about-story');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Our Standards</span>
              </TrackButton>
            </div>

            <div className="about-banner-trust">
              <span>
                <CheckCircle2 size={16} className="text-cyan" aria-hidden="true" />
                DED Licensed Team
              </span>
              <span>
                <ShieldCheck size={16} className="text-gold" aria-hidden="true" />
                18,400+ Repairs
              </span>
              <span>
                <Star size={16} className="text-gold" aria-hidden="true" />
                4.9/5 Dubai Rating
              </span>
            </div>
          </div>

          <div className="about-banner-visual">
            <div className="about-banner-rings" aria-hidden="true">
              <span className="ring ring-a" />
              <span className="ring ring-b" />
            </div>

            <div className="about-banner-card parallax-hero">
              <img
                src="./images/about-banner-team.jpg"
                alt="Two ApexFix Dubai engineers in black and copper-orange uniforms inside a luxury Dubai kitchen"
                title="ApexFix Dubai Certified Engineering Team"
                width="1280"
                height="960"
                className="about-banner-img"
              />
              <div className="about-banner-float">
                <Award size={22} aria-hidden="true" />
                <div>
                  <strong>12+ Years in Dubai</strong>
                  <small>100% In-House Uniformed Engineers</small>
                </div>
              </div>
            </div>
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
                <span>Schedule a Dubai Visit</span>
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
