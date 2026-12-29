import { ArrowUpRight, BadgeCheck, Cpu, Shield, Zap } from 'lucide-react';
import TrackButton from '../components/TrackButton';
import './WhyChooseUsSection.css';

const REASONS = [
  {
    icon: Shield,
    title: '90-Day Written Warranty',
    text: 'Every replaced OEM component and calibration is backed by a documented 90-day Dubai service guarantee.',
  },
  {
    icon: Cpu,
    title: 'Digital Fault Diagnostics',
    text: 'We pinpoint exact electrical and mechanical faults using factory-calibrated meters—zero trial-and-error.',
  },
  {
    icon: BadgeCheck,
    title: 'DED-Licensed Engineers',
    text: 'In-house, uniformed specialists trained to work cleanly around luxury Dubai kitchens and flooring.',
  },
  {
    icon: Zap,
    title: '60-Minute Dubai Dispatch',
    text: 'GPS-routed mobile workshops stationed across Dubai Marina, Al Quoz, and Deira for rapid arrival.',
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
            Why Dubai Homeowners Trust <span className="text-cyan">ApexFix Engineers</span>
          </h2>

          <p className="section-subtitle">
            We protect your home, your time, and your appliances—delivering honest upfront
            diagnostics, genuine OEM parts, and spotless doorstep service across Dubai.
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
