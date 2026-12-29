import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Droplets,
  Gauge,
  Lock,
  MessageSquare,
  PhoneCall,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Volume2,
  WashingMachine,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import TrackButton from '../components/TrackButton';
import { BRAND } from '../data/siteData';
import '../sections/HeroSection.css';
import './WashingMachinePage.css';

const OVERVIEW_POINTS = [
  {
    icon: Search,
    title: 'Targeted Diagnostics',
    desc: 'Precision testing of the motor drive, drainage pump, drum bearings, and electronic PCB control boards.',
  },
  {
    icon: ClipboardCheck,
    title: 'Clear Upfront Quote',
    desc: 'Review the exact mechanical solution and fixed AED price in writing before any repair begins.',
  },
  {
    icon: CheckCircle2,
    title: 'Live Function Testing',
    desc: 'Full wash, rinse, drain, and high-speed spin cycle verification inside your home before handover.',
  },
];

const WASHER_FAULTS = [
  {
    num: '01',
    icon: Droplets,
    title: 'Washing Machine Not Draining Repair',
    notice: 'Standing water left inside the drum, slow drainage, or OE/E24 error codes mid-cycle.',
    response: 'We clear blocked coin traps, flush drain hoses, and replace faulty drain pumps on-site.',
  },
  {
    num: '02',
    icon: RefreshCw,
    title: "Won't Spin Fix & Drum Not Turning",
    notice: 'Clothes come out soaking wet, drum stalls during spin, or belt slips under load.',
    response: 'We inspect drive belts, carbon brushes, inverter motors, and tachometers to restore full spin.',
  },
  {
    num: '03',
    icon: Droplets,
    title: 'Leaking Water From Bottom',
    notice: 'Puddles forming under the washer in your laundry room during fill or rinse cycles.',
    response: 'We pressure-test inlet valves, replace torn rubber door gaskets, and reseal sump hoses.',
  },
  {
    num: '04',
    icon: Zap,
    title: 'Tripping Power & Control Board Repair',
    notice: 'Breaker trips when heating starts or display panel blinks erratically.',
    response: 'We isolate shorted heating elements, EMI filters, and repair electronic PCB control boards.',
  },
  {
    num: '05',
    icon: Volume2,
    title: 'Motor Repair & Loud Bearing Noise',
    notice: 'Heavy rumbling, grinding, or violent shaking during high-RPM spin cycles.',
    response: 'We replace worn drum bearings, spider shafts, and shock absorbers for whisper-quiet operation.',
  },
  {
    num: '06',
    icon: Lock,
    title: 'Stopped Working & Door Locked Shut',
    notice: 'Machine powers off unexpectedly or door latch stays jammed with laundry inside.',
    response: 'We safely release locked doors, replace thermal door interlocks, and restore power modules.',
  },
];

const WASHER_TYPES = [
  {
    title: 'Front Load Washing Machine Repair',
    image: './images/service-washing-machine.jpg',
    alt: 'Front load washing machine repair by ApexFix Dubai technician',
    imgTitle: 'Front Load Washing Machine Repair Dubai — ApexFix',
    desc: 'Expert care for Bosch Serie 6/8, Siemens iQ500/700, Miele, and Samsung front-load drums.',
  },
  {
    title: 'Top Load Washing Machine Repair',
    image: './images/hero-technician.jpg',
    alt: 'Top load washing machine repair technician in Dubai',
    imgTitle: 'Top Load Washing Machine Repair Dubai — ApexFix',
    desc: 'Agitator gearboxes, water level pressure switches, spin balance rods, and lid lock repairs.',
  },
  {
    title: 'Automatic Washer Dryer Repair',
    image: './images/service-fridge.jpg',
    alt: 'Automatic washer dryer combination repair specialist in Dubai',
    imgTitle: 'Automatic Washer Dryer Repair Dubai — ApexFix',
    desc: 'Specialized repair for Miele W1/TwinDos, LG Direct Drive, and Samsung EcoBubble combos.',
  },
];

const PROCESS_STEPS = [
  {
    num: '01',
    icon: PhoneCall,
    title: 'Contact Our Local Team',
    desc: 'Call or book online. Our nearest van in Dubai Marina, Downtown, or Al Quoz dispatches immediately.',
  },
  {
    num: '02',
    icon: Search,
    title: 'In-Home Diagnostic Check',
    desc: 'Our uniformed engineer pinpoints the exact fault and gives you a clear upfront AED quote.',
  },
  {
    num: '03',
    icon: ShieldCheck,
    title: 'On-Site Repair & Testing',
    desc: 'We fit genuine OEM parts, run a full test cycle, and hand over your 90-day warranty.',
  },
];

const WASHER_FAQS = [
  {
    q: 'Which brands do you service for washing machine repair in Dubai?',
    a: 'We repair all major European, American, and Asian brands including Bosch, Siemens, Miele, LG Direct Drive, Samsung EcoBubble, Whirlpool, Teka, Smeg, Ariston, and Electrolux.',
  },
  {
    q: 'How fast can a washing machine technician reach my area in Dubai?',
    a: 'Our mobile workshops are stationed in Al Quoz, Dubai Marina, and Deira. Average arrival across Dubai communities is 30 to 60 minutes.',
  },
  {
    q: 'Can I book emergency or same-day washing machine repair?',
    a: 'Yes! We offer 7-day-a-week same-day dispatch across Dubai, including urgent leak and locked-door callouts.',
  },
  {
    q: 'Will I receive an upfront price before the repair begins?',
    a: 'Always. After digital diagnostics, you receive a transparent fixed AED quote before any wrench turns.',
  },
];

export default function WashingMachinePage({ onNavigate, onSelectService }) {
  const [openFaq, setOpenFaq] = useState(0);

  const handleBookWasher = (e) => {
    e?.preventDefault();
    onSelectService?.('Washing Machine Repair');
    onNavigate?.('#/#booking-areas');
  };

  return (
    <main id="washer-page-main">
      {/* 1. Asymmetric 2-Column Hero Banner */}
      <section className="section-light hero-section hero-counter-bg">
        <div className="hero-bg-glow hero-glow-1" aria-hidden="true" />
        <div className="hero-bg-glow hero-glow-2" aria-hidden="true" />
        <div className="hero-grid-pattern" aria-hidden="true" />

        <div className="container hero-grid">
          <div className="hero-content">
            <div className="eyebrow-pill hero-anim">
              <WashingMachine size={14} aria-hidden="true" />
              <span>Washing Machine Repair in Dubai • Same-Day Dispatch</span>
            </div>

            <h1 className="hero-title hero-anim">
              Washing Machine Repair
              <br />
              <span className="text-cyan">Fast Dubai Doorstep Fix</span>
            </h1>

            <p className="hero-subtitle hero-anim">
              From Dubai Marina and Downtown to JVC and Arabian Ranches — our uniformed
              technicians arrive within 30–45 minutes with genuine OEM parts and a clear
              upfront quote before work begins.
            </p>

            <div className="hero-cta-row hero-anim">
              <TrackButton
                href="#/#booking-areas"
                variant="primary"
                onClick={handleBookWasher}
              >
                <span>Book Repair Now</span>
                <ArrowRight size={18} aria-hidden="true" />
              </TrackButton>
              <TrackButton
                href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
                variant="outline-dark"
              >
                <PhoneCall size={17} aria-hidden="true" />
                <span>Call {BRAND.phone}</span>
              </TrackButton>
            </div>

            <div className="washer-hero-checklist hero-anim">
              <span>
                <CheckCircle2 size={16} className="text-cyan" aria-hidden="true" />
                Average reach 32 mins
              </span>
              <span>
                <CheckCircle2 size={16} className="text-cyan" aria-hidden="true" />
                Quote before work begins
              </span>
              <span>
                <CheckCircle2 size={16} className="text-cyan" aria-hidden="true" />
                Certified Dubai technicians
              </span>
              <span>
                <CheckCircle2 size={16} className="text-cyan" aria-hidden="true" />
                90-Day workmanship guarantee
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-studio-rings" aria-hidden="true">
              <span className="ring ring-1" />
              <span className="ring ring-2" />
            </div>

            <div className="hero-cutout-stage parallax-hero">
              <img
                src="./images/service-washing-machine.jpg"
                alt="ApexFix Dubai technician inspecting a front-load washing machine in a Dubai home"
                title="Washing Machine Repair Specialist in Dubai — ApexFix Dubai"
                width="1280"
                height="720"
                className="hero-cutout-img washer-hero-img"
              />
              <div className="hero-floating-card hero-float-bottom">
                <div className="rating-badge">OEM</div>
                <div>
                  <strong>Upfront Assessment</strong>
                  <small>Review diagnostic findings &amp; fixed quote first</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 50/50 Split Diagnostic Overview Panel */}
      <section className="washer-overview-section">
        <div className="washer-overview-panel">
          <div className="washer-overview-media reveal-left">
            <img
              src="./images/hero-technician.jpg"
              alt="Certified ApexFix Dubai engineer reviewing washing machine diagnostics on a digital tablet"
              title="Fast On-Site Washing Machine Diagnostics in Dubai"
              width="1280"
              height="720"
            />
          </div>

          <div className="washer-overview-content reveal-right">
            <span className="washer-dark-eyebrow">ON-SITE DIAGNOSTICS</span>
            <h2>
              Reliable Washing Machine Service Dubai: Fast On-Site Diagnostics
            </h2>
            <p className="washer-overview-lead">
              Whether you live in Palm Jumeirah, Business Bay, or Dubai Marina, we diagnose
              both mechanical and electronic faults cleanly at your doorstep with zero surprise
              charges.
            </p>

            <div className="washer-overview-points">
              {OVERVIEW_POINTS.map((pt) => {
                const Icon = pt.icon;
                return (
                  <div key={pt.title} className="washer-ov-card">
                    <span className="washer-ov-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3>{pt.title}</h3>
                      <p>{pt.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. 6 Numbered Common Washer Faults Grid */}
      <section className="section-light washer-faults-section">
        <div className="container">
          <div className="washer-sec-head reveal-up">
            <div className="eyebrow-pill">
              <Wrench size={14} aria-hidden="true" />
              <span>Common Washer Faults</span>
            </div>
            <h2 className="section-title">
              Common Washer Faults We <span className="text-cyan">Repair Across Dubai</span>
            </h2>
            <p className="section-subtitle">
              Every van carries OEM pumps, bearings, door interlocks, and control modules to
              solve these 6 most common Dubai washer breakdowns in a single visit.
            </p>
          </div>

          <div className="washer-faults-grid">
            {WASHER_FAULTS.map((fault, i) => {
              const Icon = fault.icon;
              return (
                <article
                  key={fault.num}
                  className={`washer-fault-card ${i % 2 === 1 ? 'is-warm' : ''} reveal-up`}
                >
                  <div className="fault-card-top">
                    <div className="fault-title-wrap">
                      <span className="fault-icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <h3>{fault.title}</h3>
                    </div>
                    <span className="fault-num">{fault.num}</span>
                  </div>

                  <div className="fault-card-split">
                    <div>
                      <small>WHAT YOU MAY NOTICE</small>
                      <p>{fault.notice}</p>
                    </div>
                    <div>
                      <small>APEXFIX RESPONSE</small>
                      <p>{fault.response}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="washer-safety-callout reveal-up">
            <Wrench size={18} className="text-cyan" aria-hidden="true" />
            <p>
              <strong>Safety Notice:</strong> If your washing machine is leaking or tripping
              power in JVC, JVT, or any Dubai community, switch off the wall isolator and
              call our emergency dispatch team immediately.
            </p>
          </div>
        </div>
      </section>

      {/* 4. 3-Column Washer Types We Repair */}
      <section className="section-light washer-types-section">
        <div className="container">
          <div className="washer-sec-head center reveal-up">
            <div className="eyebrow-pill">
              <Gauge size={14} aria-hidden="true" />
              <span>Residential Appliance Care</span>
            </div>
            <h2 className="section-title">
              Washing Machine Repair <span className="text-cyan">By Machine Type</span>
            </h2>
            <p className="section-subtitle">
              Specialized tools and factory spare parts for every residential washing machine
              configuration across Arabian Ranches and premier Dubai communities.
            </p>
          </div>

          <div className="washer-types-grid">
            {WASHER_TYPES.map((type) => (
              <a
                key={type.title}
                href="#/#booking-areas"
                className="washer-type-card reveal-up"
                onClick={handleBookWasher}
              >
                <div className="type-img-wrap">
                  <img
                    src={type.image}
                    alt={type.alt}
                    title={type.imgTitle}
                    width="1280"
                    height="720"
                    loading="lazy"
                  />
                </div>
                <div className="type-card-body">
                  <div className="type-title-row">
                    <h3>{type.title}</h3>
                    <span className="type-arrow" aria-hidden="true">
                      <ArrowRight size={16} />
                    </span>
                  </div>
                  <p>{type.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 3-Step Fast Repair Process Dark Band */}
      <section className="section-dark washer-process-section">
        <div className="container">
          <div className="washer-process-head reveal-up">
            <h2 className="section-title">
              Fast Same-Day Washing Machine <span className="text-cyan">Repair in 3 Steps</span>
            </h2>
            <a href="#/#booking-areas" className="process-cta-link" onClick={handleBookWasher}>
              <span>Start your booking</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="washer-process-grid">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <article key={step.num} className="washer-process-col reveal-up">
                  <div className="wp-top">
                    <span className="wp-icon" aria-hidden="true">
                      <Icon size={22} />
                    </span>
                    <span className="wp-num">{step.num}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Closing FAQs & Urgent Booking Card */}
      <section className="section-light washer-closing-section">
        <div className="container washer-closing-grid">
          <div className="washer-faq-col reveal-left">
            <h2 className="section-title">
              Frequently Asked <span className="text-cyan">Questions</span>
            </h2>

            <div className="washer-faq-list">
              {WASHER_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className={`w-faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="w-faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="w-faq-toggle" aria-hidden="true">
                        {isOpen ? <X size={16} /> : <Plus size={16} />}
                      </span>
                    </button>
                    {isOpen && <p className="w-faq-answer">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="washer-urgent-card reveal-right">
            <span className="urgent-icon-box" aria-hidden="true">
              <MessageSquare size={22} />
            </span>
            <span className="urgent-eyebrow">NEED URGENT HELP TODAY?</span>
            <h2>Speak With a Local Washer Specialist Near You</h2>
            <p>
              Our Dubai dispatch engineers are ready to inspect your washing machine today
              with zero hidden fees.
            </p>
            <TrackButton
              href="#/#booking-areas"
              variant="primary"
              className="urgent-full-btn"
              onClick={handleBookWasher}
            >
              <span>Book Washing Machine Repair in Dubai</span>
              <ArrowRight size={17} aria-hidden="true" />
            </TrackButton>
            <a
              href={`tel:${BRAND.phone.replace(/\s+/g, '')}`}
              className="urgent-call-link"
            >
              Or call directly: {BRAND.phone}
            </a>
          </aside>
        </div>
      </section>
    </main>
  );
}
