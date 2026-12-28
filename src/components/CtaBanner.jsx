import { ArrowRight, ShieldCheck } from 'lucide-react';
import TrackButton from './TrackButton';
import './CtaBanner.css';

export default function CtaBanner({
  badge = '90-Day Written Warranty',
  title = 'Same-Day Repair Across Every Dubai Community',
  subtitle = 'Certified technicians stationed across Dubai Marina, Downtown, Palm Jumeirah, and Al Quoz — zero hidden callout fees.',
  primaryLabel = 'Book Same-Day Slot',
}) {
  return (
    <section className="cta-counter-section" aria-label={title}>
      <div className="container">
        <div className="cta-counter-card reveal-up">
          <div className="cta-left">
            <span className="cta-counter-pill">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>{badge}</span>
            </span>
            <h2 className="cta-counter-title">{title}</h2>
            <p className="cta-counter-subtitle">{subtitle}</p>
          </div>

          <div className="cta-single-action">
            <TrackButton href="#booking-areas" variant="primary">
              <span>{primaryLabel}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </TrackButton>
          </div>
        </div>
      </div>
    </section>
  );
}
