import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';
import './FaqsTestimonialsSection.css';

export default function FaqsTestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="section-light testimonials-ref-section">
      <div className="container">
        {/* Top Row: Reference Image 1 Header */}
        <div className="t-ref-top reveal-up">
          <div>
            <span className="t-bracket-tag">[ Verified Dubai Reviews ]</span>
            <h2 className="section-title t-ref-heading">
              Trusted by Homeowners
              <br />
              Across Dubai
            </h2>
          </div>
          <p className="t-ref-intro">
            Every doorstep appliance repair in Dubai is backed by transparent communication,
            genuine OEM spare parts, and a written 90-day warranty. Read what residents say
            about working with ApexFix.
          </p>
        </div>

        {/* Bottom Row: Left Accent Rating Card + Right Featured Review Card */}
        <div className="t-ref-grid">
          <div className="t-score-card reveal-left">
            <div className="t-score-avatars-row">
              <div className="t-avatar-stack" aria-hidden="true">
                <img src="./images/hero-technician.jpg" alt="" />
                <img src="./images/service-fridge.jpg" alt="" />
                <img src="./images/service-washing-machine.jpg" alt="" />
              </div>
              <div>
                <strong className="t-reviews-count">1,800+</strong>
                <span className="t-reviews-sub">Dubai Client Reviews</span>
              </div>
            </div>

            <div className="t-score-divider" />

            <div className="t-score-bottom">
              <div className="t-big-score">4.9</div>
              <p className="t-score-caption">
                Customers are satisfied with our Dubai Appliance Repair Services.
              </p>
            </div>
          </div>

          <article className="t-quote-card reveal-right">
            <div className="t-quote-watermark" aria-hidden="true">
              &rdquo;
            </div>

            <div className="t-stars" aria-label={`${current.rating} out of 5 stars`}>
              {Array.from({ length: current.rating }).map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  fill="#ea580c"
                  color="#ea580c"
                  aria-hidden="true"
                />
              ))}
            </div>

            <blockquote className="t-ref-quote">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="t-quote-footer">
              <div className="t-author">
                <div className="t-avatar" aria-hidden="true">
                  {current.name.charAt(0)}
                </div>
                <div>
                  <strong>{current.name}</strong>
                  <small>
                    {current.area} &bull; {current.appliance}
                  </small>
                </div>
              </div>

              <div className="t-nav-controls">
                <button
                  type="button"
                  className="t-nav-btn"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="t-nav-btn"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
