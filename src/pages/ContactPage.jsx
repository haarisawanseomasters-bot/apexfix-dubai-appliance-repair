import { useEffect, useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import TrackButton from '../components/TrackButton';
import { BRAND, DUBAI_AREAS, SERVICES } from '../data/siteData';
import './ContactPage.css';

const URGENCY_OPTIONS = [
  {
    id: 'emergency',
    title: 'Emergency Dispatch',
    window: '1–2 Hours',
    desc: 'Priority arrival for active leaks, warm fridges, or gas faults',
  },
  {
    id: 'same-day',
    title: 'Same-Day Visit',
    window: 'Today Afternoon / Evening',
    desc: 'Standard same-day arrival across all Dubai communities',
  },
  {
    id: 'flexible',
    title: 'Flexible Schedule',
    window: 'Tomorrow or Later',
    desc: 'Choose your preferred morning or afternoon slot',
  },
];

export default function ContactPage({ selectedService, onNavigate }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: selectedService || SERVICES[0].title,
    area: DUBAI_AREAS[0].name,
    address: '',
    urgency: 'emergency',
  });
  const [bookingRef, setBookingRef] = useState('');

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const refCode = `AFX-${Math.floor(10000 + Math.random() * 90000)}`;
    setBookingRef(refCode);
  };

  return (
    <main id="contact-page-main">
      {/* 1. Contact Hero Banner */}
      <section className="contact-hero hero-counter-bg">
        <div className="contact-diagonal-accent" aria-hidden="true" />
        <div className="container contact-hero-grid">
          <div className="contact-hero-copy hero-anim">
            <span className="eyebrow-pill">CONTACT APEXFIX DUBAI</span>
            <h1 className="contact-hero-title">
              Need Appliance Repair? <span className="text-cyan">Contact Us</span>
            </h1>
          </div>

          <div className="contact-hero-card hero-anim">
            <span className="contact-hero-icon" aria-hidden="true">
              <CalendarCheck size={22} />
            </span>
            <p>
              Share the appliance, fault, and Dubai area. We will confirm technician coverage
              and your available visit window within minutes.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Direct Contact (Sticky Left) & Booking Form Panel (Right) */}
      <section id="book" className="contact-workspace">
        <div className="container contact-workspace-grid">
          {/* Left Sticky Column: Direct Contact */}
          <div className="contact-options-col">
            <span className="contact-kicker">DIRECT CONTACT</span>
            <h2 className="contact-col-title">Book the way that suits you</h2>
            <p className="contact-license-note">
              Licensed Dubai Dispatch &bull; ApexFix Technical Services LLC
            </p>

            <div className="contact-cards-2x2">
              <a
                href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                className="contact-info-card"
              >
                <span className="ci-icon" aria-hidden="true">
                  <PhoneCall size={19} />
                </span>
                <h3>Call ApexFix Dubai</h3>
                <p>{BRAND.phone}</p>
              </a>

              <a
                href="#book"
                className="contact-info-card"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact-name')?.focus();
                }}
              >
                <span className="ci-icon" aria-hidden="true">
                  <MessageCircle size={19} />
                </span>
                <h3>WhatsApp Booking</h3>
                <p>Send appliance details &amp; fault photos</p>
              </a>

              <div className="contact-info-card">
                <span className="ci-icon" aria-hidden="true">
                  <Clock size={19} />
                </span>
                <h3>Working Hours</h3>
                <p>Monday – Sunday: 24/7 (Open 24 Hours)</p>
              </div>

              <div className="contact-info-card">
                <span className="ci-icon" aria-hidden="true">
                  <MapPin size={19} />
                </span>
                <h3>Service Hub</h3>
                <p>{BRAND.address}</p>
              </div>
            </div>

            <div className="contact-callout-note">
              <p>
                Same-day requests depend on your Dubai community, booking time, technician
                availability, and technical diagnostic requirements. Looking for{' '}
                <a
                  href="#/washing-machine-repair"
                  className="inline-seo-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#/washing-machine-repair');
                  }}
                >
                  washing machine repair
                </a>{' '}
                or{' '}
                <a
                  href="#/fridge-repair"
                  className="inline-seo-link"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('#/fridge-repair');
                  }}
                >
                  24/7 fridge repair
                </a>
                ? Select your appliance in the form.
              </p>
            </div>
          </div>

          {/* Right Column: Booking Form Panel */}
          <div className="contact-form-panel">
            <div className="panel-intro">
              <span className="contact-kicker">REPAIR BOOKING FORM</span>
              <h2 className="contact-col-title">Prepare your Dubai dispatch request</h2>
              <p className="panel-helper">
                Your request is logged with an instant booking reference before our nearest
                Dubai technician confirms your arrival window.
              </p>
            </div>

            <div className="contact-booking-card">
              <div className="cb-card-head">
                <h3>Book an Expert Appliance Technician</h3>
                <p>Upfront AED quote provided after on-site inspection.</p>
              </div>

              {bookingRef ? (
                <div className="cb-success" role="status" aria-live="polite">
                  <CheckCircle2 size={44} className="text-cyan" aria-hidden="true" />
                  <h4>Booking Confirmed ({bookingRef})</h4>
                  <p>
                    Thank you, <strong>{formData.name}</strong>. Our{' '}
                    <strong>{formData.area}</strong> dispatch desk has received your{' '}
                    <strong>{formData.service}</strong> request and will contact{' '}
                    <strong>+971 {formData.phone}</strong> shortly.
                  </p>
                  <TrackButton
                    as="button"
                    type="button"
                    variant="outline-dark"
                    onClick={() => setBookingRef('')}
                  >
                    Submit Another Request
                  </TrackButton>
                </div>
              ) : (
                <form className="cb-form" onSubmit={handleSubmit}>
                  <div className="cb-field">
                    <label htmlFor="contact-name">Full Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Tariq Al Mansoori"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>

                  <div className="cb-field">
                    <label htmlFor="contact-phone">WhatsApp / Phone Number *</label>
                    <div className="phone-prefix-wrap">
                      <span className="uae-prefix" aria-hidden="true">
                        🇦🇪 +971
                      </span>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="50 123 4567"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="cb-field">
                    <label htmlFor="contact-service">Select Your Appliance *</label>
                    <select
                      id="contact-service"
                      required
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="cb-field">
                    <label htmlFor="contact-area">Area in Dubai</label>
                    <select
                      id="contact-area"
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

                  <div className="cb-field">
                    <label htmlFor="contact-address">Address</label>
                    <input
                      id="contact-address"
                      type="text"
                      placeholder="Building, street, apartment or villa number"
                      value={formData.address}
                      onChange={(e) =>
                        setFormData({ ...formData, address: e.target.value })
                      }
                    />
                  </div>

                  <fieldset className="cb-urgency-group">
                    <legend>How urgently do you need the technician? *</legend>
                    <div className="urgency-cards">
                      {URGENCY_OPTIONS.map((opt) => (
                        <label
                          key={opt.id}
                          className={`urgency-card ${
                            formData.urgency === opt.id ? 'is-selected' : ''
                          }`}
                        >
                          <input
                            type="radio"
                            name="urgency"
                            value={opt.id}
                            checked={formData.urgency === opt.id}
                            onChange={(e) =>
                              setFormData({ ...formData, urgency: e.target.value })
                            }
                          />
                          <div className="urgency-text">
                            <div className="urgency-top">
                              <strong>{opt.title}</strong>
                              <span>{opt.window}</span>
                            </div>
                            <small>{opt.desc}</small>
                          </div>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <TrackButton
                    as="button"
                    type="submit"
                    variant="primary"
                    className="cb-submit-btn"
                  >
                    <ShieldCheck size={18} aria-hidden="true" />
                    <span>Confirm Booking</span>
                  </TrackButton>
                </form>
              )}
            </div>

            <div className="contact-strip">
              <a href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}>
                <PhoneCall size={16} className="text-cyan" aria-hidden="true" />
                <span>{BRAND.phone}</span>
              </a>
              <span>
                <MessageCircle size={16} className="text-cyan" aria-hidden="true" />
                <span>WhatsApp ApexFix Dubai Dispatch</span>
              </span>
              <span>
                <Clock size={16} className="text-cyan" aria-hidden="true" />
                <span>Monday – Sunday: 24/7</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
