import { ArrowUpRight, BadgeCheck, Cpu, Shield, Zap } from 'lucide-react';
import TrackButton from '../components/TrackButton';
import './WhyChooseUsSection.css';

const REASONS = [
  {
    icon: Shield,
    title: 'Zero-Risk 90-Day Warranty',
    text: 'Written parts and workmanship guarantee on every Dubai repair.',
  },
  {
    icon: Cpu,
    title: 'Digital Fault Diagnostics',
    text: 'Factory-calibrated multimeters and PCB testers—zero guesswork.',
  },
  {
    icon: BadgeCheck,
    title: 'Uniformed Dubai Engineers',
    text: 'Vetted, DED-licensed specialists respectful of luxury interiors.',
  },
  {
    icon: Zap,
    title: '60-Minute Rapid Arrival',
    text: 'GPS-dispatched vans stationed across Marina, Al Quoz & Deira.',
  },
];

export default function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="section-light why-light-section">
      <div className="container why-light-grid">
        {/* Left: Overlapping Oval Visuals inspired by Reference Image 4 */}
        <div className="why-visual-collage reveal-left">
          <div className="why-oval-main">
            <img
              src="./images/hero-technician.jpg"
              alt="ApexFix Dubai certified engineer inspecting modern home appliances"
              title="Why Choose ApexFix Dubai — Certified Appliance Engineers"
              width="1280"
              height="720"
              className="why-collage-img"
            />
          </div>
          <div className="why-oval-sub">
            <img
              src="./images/service-fridge.jpg"
              alt="Technician calibrating refrigerator cooling system in Dubai"
              title="Precision Diagnostics in Dubai — ApexFix"
              width="1280"
              height="720"
              className="why-collage-img"
            />
          </div>
          <div className="why-floating-badge">
            <strong>12+ Years</strong>
            <small>Dubai Experience</small>
          </div>
        </div>

        {/* Right: Clean Light Why Choose Us Content */}
        <div className="why-light-content reveal-right">
          <div className="eyebrow-pill">
            <Shield size={14} aria-hidden="true" />
            <span>Why Choose ApexFix Dubai</span>
          </div>

          <h2 className="section-title">
            We Combine <span className="text-cyan">Precision Engineering</span> With Same-Day Care
          </h2>

          <p className="section-subtitle">
            Homeowners and property managers across Dubai trust our uniformed technicians for
            fast diagnostics, genuine OEM parts, and spotless service inside your home.
          </p>

          <div className="why-light-cards">
            {REASONS.map((reason) => {
              const Icon = reason.icon;
              return (
                <article key={reason.title} className="why-light-card">
                  <div className="why-light-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3>{reason.title}</h3>
                    <p>{reason.text}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="why-light-cta">
            <TrackButton href="#booking-areas" variant="primary">
              <span>Schedule Your Dubai Visit</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </TrackButton>
          </div>
        </div>
      </div>
    </section>
  );
}
