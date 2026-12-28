import { ArrowUpRight, Sparkles, Star } from 'lucide-react';
import TrackButton from '../components/TrackButton';
import './AboutSection.css';

const COUNTERS = [
  { target: 18, suffix: 'K+', label: 'APPLIANCES RESTORED' },
  { target: 60, suffix: 'M', label: 'AVG DUBAI ARRIVAL' },
  { target: 98, suffix: '%', label: 'FIRST-VISIT FIX RATE' },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-light about-section">
      {/* Reference Image 2 Layout: Two Oval Image Frames flanking Centered Content + Rotating Stamp */}
      <div className="container about-oval-layout">
        <div className="about-oval-wrap about-oval-left">
          <div className="about-oval-frame">
            <img
              src="./images/hero-technician.jpg"
              alt="Certified ApexFix Dubai technician in midnight navy and cyan uniform holding diagnostic tablet"
              title="ApexFix Dubai Lead Appliance Engineer"
              width="1280"
              height="720"
              className="about-oval-img"
            />
          </div>
          <span className="oval-spark" aria-hidden="true">
            <Sparkles size={26} />
          </span>
        </div>

        <div className="about-center-content reveal-up">
          {/* Circular Rotating Stamp */}
          <div className="circular-stamp" aria-hidden="true">
            <svg viewBox="0 0 120 120" className="stamp-svg">
              <defs>
                <path
                  id="stampCircle"
                  d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                />
              </defs>
              <text fontSize="9.2" fontWeight="700" letterSpacing="2.2" fill="#0f172a">
                <textPath href="#stampCircle">
                  APEXFIX DUBAI • CERTIFIED REPAIR •
                </textPath>
              </text>
            </svg>
            <ArrowUpRight size={20} className="stamp-arrow" />
          </div>

          <h2 className="section-title">
            Comprehensive Home <span className="text-cyan">Appliance Repair</span> in Dubai.
          </h2>

          <p className="section-subtitle about-center-copy">
            Welcome to ApexFix Dubai — your trusted engineering partner for same-day washing
            machine, fridge, dishwasher, and cooking range repair across every Dubai
            community with genuine OEM parts.
          </p>

          <TrackButton href="#services" variant="primary">
            <span>Explore Services</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </TrackButton>
        </div>

        <div className="about-oval-wrap about-oval-right">
          <div className="about-oval-frame">
            <img
              src="./images/service-fridge.jpg"
              alt="ApexFix Dubai technician testing a modern French-door refrigerator in a Dubai kitchen"
              title="ApexFix Dubai Refrigerator & Kitchen Specialist"
              width="1280"
              height="720"
              className="about-oval-img"
            />
          </div>
          <span className="oval-orbit" aria-hidden="true" />
        </div>
      </div>

      {/* Reference Image 3 Layout: Topographic Counter Strip directly below About Us (replacing CTA 1) */}
      <div className="about-counter-strip">
        <div className="container counter-strip-grid">
          <div className="counter-intro reveal-up">
            <h3>Your Home Time Matters</h3>
            <p>
              Since 2014, ApexFix has pioneered rapid, transparent appliance engineering across
              Dubai’s residential communities.
            </p>
            <a href="#booking-areas" className="counter-link">
              Book Same-Day Dispatch
            </a>
          </div>

          <div className="counter-numbers-row">
            {COUNTERS.map((c, idx) => (
              <div key={c.label} className="counter-item-wrap">
                <div className="counter-item reveal-up">
                  <div className="counter-big-num">
                    <span className="gsap-counter" data-target={c.target}>
                      {c.target}
                    </span>
                    <span>{c.suffix}</span>
                  </div>
                  <span className="counter-label">{c.label}</span>
                </div>
                {idx < COUNTERS.length - 1 && (
                  <Star size={18} className="counter-star" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
