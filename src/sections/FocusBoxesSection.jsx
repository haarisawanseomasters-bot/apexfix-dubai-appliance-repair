import { Layers } from 'lucide-react';
import { FOCUS_BOXES } from '../data/siteData';
import './FocusBoxesSection.css';

export default function FocusBoxesSection() {
  return (
    <section id="focus-boxes" className="section-light focus-section">
      <div className="container">
        <div className="focus-header reveal-up">
          <div className="eyebrow-pill">
            <Layers size={14} aria-hidden="true" />
            <span>Our Service Promise</span>
          </div>
          <h2 className="section-title">
            Built Around <span className="text-cyan">Dubai Standards</span>
          </h2>
          <p className="section-subtitle">
            Four core commitments that make ApexFix the first call for homeowners, tenants,
            and property managers across Dubai.
          </p>
        </div>

        <div className="focus-bento-grid">
          {FOCUS_BOXES.map((box) => (
            <article key={box.id} className={`focus-card focus-${box.span} reveal-up`}>
              <div className="focus-top">
                <span className="focus-badge">{box.badge}</span>
                <span className="focus-metric">{box.metric}</span>
              </div>
              <h3 className="focus-title">{box.title}</h3>
              <p className="focus-desc">{box.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
