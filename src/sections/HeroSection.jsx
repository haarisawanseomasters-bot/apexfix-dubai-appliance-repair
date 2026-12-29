import { ArrowRight, CheckCircle2, Clock, ShieldCheck, Star, Wrench } from 'lucide-react';
import TrackButton from '../components/TrackButton';
import { BRAND } from '../data/siteData';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section id="hero" className="section-light hero-section hero-counter-bg">
      <div className="hero-bg-glow hero-glow-1" aria-hidden="true" />
      <div className="hero-bg-glow hero-glow-2" aria-hidden="true" />
      <div className="hero-grid-pattern" aria-hidden="true" />

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="eyebrow-pill hero-anim">
            <Clock size={14} aria-hidden="true" />
            <span>DED-Licensed Appliance Repair in Dubai • 60-Min Dispatch</span>
          </div>

          <h1 className="hero-title hero-anim">
            Same-Day Appliance
            <br />
            <span className="text-cyan">Repair Across Dubai</span>
          </h1>

          <p className="hero-subtitle hero-anim">
            When a washing machine stops mid-cycle or a refrigerator loses cooling, you need
            a technician who arrives on time and fixes it properly. Our uniformed Dubai
            engineers bring factory-grade diagnostics, genuine OEM parts, and a clear upfront
            quote straight to your doorstep.
          </p>

          <div className="hero-cta-row hero-anim">
            <TrackButton href="#booking-areas" variant="primary">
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
              <span>Upfront AED Quote</span>
            </div>
            <div className="trust-item">
              <ShieldCheck size={18} className="text-gold" aria-hidden="true" />
              <span>90-Day Written Warranty</span>
            </div>
            <div className="trust-item">
              <Star size={18} className="text-gold" aria-hidden="true" />
              <span>4.9/5 Rated in Dubai</span>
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
              src="./images/hero-washing-clean.png"
              alt="ApexFix Dubai appliance repair technician sitting beside a front-load washing machine holding a wrench"
              title="ApexFix Dubai Washing Machine Repair Specialist with Wrench"
              width="1024"
              height="1024"
              className="hero-cutout-img"
            />

            <div className="hero-floating-card hero-float-top">
              <span className="wrench-badge-icon" aria-hidden="true">
                <Wrench size={18} />
              </span>
              <div>
                <strong>14 Vans Active Now</strong>
                <small>Marina • Downtown • JVC • Palm</small>
              </div>
            </div>

            <div className="hero-floating-card hero-float-bottom">
              <div className="rating-badge">4.9 ★</div>
              <div>
                <strong>98% First-Visit Fix Rate</strong>
                <small>Bosch, Siemens, LG &amp; Miele</small>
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
  );
}
