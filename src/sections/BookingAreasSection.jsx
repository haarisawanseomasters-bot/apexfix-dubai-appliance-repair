import { useState, useEffect } from 'react';
import { CalendarCheck, CheckCircle2, MapPin, Navigation, ShieldCheck, Clock } from 'lucide-react';
import TrackButton from '../components/TrackButton';
import { DUBAI_AREAS, SERVICES } from '../data/siteData';
import './BookingAreasSection.css';

export default function BookingAreasSection({ selectedService }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    appliance: selectedService || SERVICES[0].title,
    area: DUBAI_AREAS[0].name,
    preferredTime: 'Same-Day (Within 60-90 Mins)',
    issue: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [activeArea, setActiveArea] = useState(DUBAI_AREAS[0]);

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, appliance: selectedService }));
    }
  }, [selectedService]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleAreaPick = (areaObj) => {
    setActiveArea(areaObj);
    setFormData((prev) => ({ ...prev, area: areaObj.name }));
  };

  const mapQuery = encodeURIComponent(`${activeArea.name}, Dubai, UAE`);

  return (
    <section id="booking-areas" className="section-light booking-counter-bg">
      <div className="container">
        <div className="ba-header reveal-up">
          <div className="eyebrow-pill">
            <MapPin size={14} aria-hidden="true" />
            <span>Same-Day Booking &amp; Dubai Coverage</span>
          </div>
          <h2 className="section-title">
            Book Same-Day Repair &amp; <span className="text-cyan">Dubai Areas We Serve</span>
          </h2>
          <p className="section-subtitle">
            Exclusively serving Dubai residential communities — select your neighborhood to
            check live arrival time and book a certified technician to your doorstep.
          </p>
        </div>

        <div className="ba-grid">
          {/* Left: Booking Form */}
          <div className="booking-card reveal-left">
            <div>
              <h3>Book Your Dubai Technician</h3>
              <p className="booking-sub">
                Clear upfront AED quote before work starts—inspection fee waived on repair approval.
              </p>
            </div>

            {submitted ? (
              <div className="booking-success" role="status" aria-live="polite">
                <CheckCircle2 size={44} className="text-cyan" aria-hidden="true" />
                <h4>Dispatch Request Confirmed!</h4>
                <p>
                  Thank you, <strong>{formData.fullName}</strong>. Our nearest{' '}
                  <strong>{formData.area}</strong> van has received your{' '}
                  <strong>{formData.appliance}</strong> request and will call{' '}
                  <strong>{formData.phone}</strong> within 10 minutes.
                </p>
                <TrackButton
                  as="button"
                  type="button"
                  variant="outline-dark"
                  onClick={() => setSubmitted(false)}
                >
                  Book Another Appliance
                </TrackButton>
              </div>
            ) : (
              <form className="booking-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      placeholder="e.g. Tariq Al Mansoori"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">Dubai Mobile / WhatsApp</label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      placeholder="+971 50 000 0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="appliance">Appliance Type</label>
                    <select
                      id="appliance"
                      value={formData.appliance}
                      onChange={(e) =>
                        setFormData({ ...formData, appliance: e.target.value })
                      }
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="dubaiArea">Dubai Community</label>
                    <select
                      id="dubaiArea"
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    >
                      {DUBAI_AREAS.map((a) => (
                        <option key={a.name} value={a.name}>
                          {a.name} ({a.eta})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="preferredTime">Preferred Arrival Window</label>
                  <select
                    id="preferredTime"
                    value={formData.preferredTime}
                    onChange={(e) =>
                      setFormData({ ...formData, preferredTime: e.target.value })
                    }
                  >
                    <option value="Same-Day (Within 60-90 Mins)">
                      Same-Day Emergency (Within 60–90 Mins)
                    </option>
                    <option value="Morning (9:00 AM - 12:00 PM)">
                      Morning Slot (9:00 AM – 12:00 PM)
                    </option>
                    <option value="Afternoon (12:00 PM - 5:00 PM)">
                      Afternoon Slot (12:00 PM – 5:00 PM)
                    </option>
                    <option value="Evening (5:00 PM - 10:00 PM)">
                      Evening Slot (5:00 PM – 10:00 PM)
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="issue">Brief Fault Description</label>
                  <textarea
                    id="issue"
                    rows="3"
                    placeholder="e.g. Washing machine not draining, error code E24, fridge not cooling..."
                    value={formData.issue}
                    onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                  />
                </div>

                <TrackButton as="button" type="submit" variant="primary" className="submit-btn">
                  <CalendarCheck size={18} aria-hidden="true" />
                  <span>Confirm Dubai Technician Dispatch</span>
                </TrackButton>
              </form>
            )}

            <div className="booking-footer-strip">
              <span>
                <ShieldCheck size={15} className="text-cyan" aria-hidden="true" />
                90-Day Written Warranty
              </span>
              <span>
                <Clock size={15} className="text-gold" aria-hidden="true" />
                60-Min Rapid Arrival
              </span>
            </div>
          </div>

          {/* Right: Dubai Areas + Simple Google Map */}
          <div className="areas-map-card reveal-right">
            <div className="areas-top">
              <div>
                <h3>Dubai Communities We Serve</h3>
                <p>Click any Dubai neighborhood to focus it on Google Maps:</p>
              </div>
              <span className="eta-badge">
                <Navigation size={14} aria-hidden="true" />
                <span>
                  {activeArea.name}: {activeArea.eta}
                </span>
              </span>
            </div>

            <div className="dubai-areas-pills">
              {DUBAI_AREAS.map((areaObj) => (
                <button
                  key={areaObj.name}
                  type="button"
                  className={`area-pill ${
                    activeArea.name === areaObj.name ? 'is-active' : ''
                  }`}
                  onClick={() => handleAreaPick(areaObj)}
                >
                  <span>{areaObj.name}</span>
                  <small>{areaObj.eta}</small>
                </button>
              ))}
            </div>

            <div className="google-map-wrap">
              <iframe
                title={`Google Map of ${activeArea.name}, Dubai`}
                src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
                className="google-map-iframe"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="map-overlay-bar">
                <MapPin size={15} className="text-cyan" aria-hidden="true" />
                <span>
                  Dispatch Hub: <strong>Al Quoz Industrial Area 3, Dubai</strong> &bull; Active
                  Area: <strong>{activeArea.name}</strong> ({activeArea.eta})
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
