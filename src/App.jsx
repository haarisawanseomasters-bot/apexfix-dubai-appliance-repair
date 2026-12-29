import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import Header from './components/Header';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import CtaBanner from './components/CtaBanner';
import WhyChooseUsSection from './sections/WhyChooseUsSection';
import BookingAreasSection from './sections/BookingAreasSection';
import FocusBoxesSection from './sections/FocusBoxesSection';
import FaqsTestimonialsSection from './sections/FaqsTestimonialsSection';
import Footer from './components/Footer';
import AboutPage from './pages/AboutPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ContactPage from './pages/ContactPage';
import { SERVICE_PAGES } from './data/servicePagesData';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SERVICE_ROUTES = new Set(Object.keys(SERVICE_PAGES).map((id) => `#/${id}`));

const HOME_SEO = {
  title: 'ApexFix Dubai — Trusted Same-Day Home Appliance Repair in Dubai',
  description:
    'Book trusted same-day home appliance repair in Dubai. DED-licensed technicians for washing machines, washer dryers, cooking ranges, dishwashers, and fridges with genuine OEM parts and a 90-day written warranty.',
};

const ABOUT_SEO = {
  title: 'About ApexFix Dubai — DED-Licensed Appliance Engineers Since 2014',
  description:
    'Meet ApexFix Dubai: 12+ years of trusted home appliance engineering in Dubai. In-house uniformed technicians, stocked mobile workshops, and a 90-day written warranty.',
};

const CONTACT_SEO = {
  title: 'Contact ApexFix Dubai — Book Same-Day Appliance Repair | 123456790',
  description:
    'Contact ApexFix Dubai 24/7 for same-day washing machine, washer dryer, cooking range, dishwasher, and fridge repair across Dubai. Call 123456790 or book online.',
};

function parseRoute(hash) {
  if (hash === '#/about') return '#/about';
  if (hash === '#/contact') return '#/contact';
  if (SERVICE_ROUTES.has(hash)) return hash;
  return '#/';
}

export default function App() {
  const appRef = useRef(null);
  const lenisRef = useRef(null);
  const [selectedService, setSelectedService] = useState('');
  const [currentRoute, setCurrentRoute] = useState(() =>
    parseRoute(window.location.hash)
  );

  useEffect(() => {
    const onHashChange = () => {
      setCurrentRoute(parseRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Dynamic On-Page SEO: Title, Meta Description, OG tags & JSON-LD Schema per route
  useEffect(() => {
    const serviceId = SERVICE_ROUTES.has(currentRoute) ? currentRoute.slice(2) : null;
    const servicePage = serviceId ? SERVICE_PAGES[serviceId] : null;

    const seo =
      currentRoute === '#/about'
        ? ABOUT_SEO
        : currentRoute === '#/contact'
        ? CONTACT_SEO
        : servicePage?.seo || HOME_SEO;

    document.title = seo.title;

    const setMeta = (selector, attr, val) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, val);
    };
    setMeta('meta[name="description"]', 'content', seo.description);
    setMeta('meta[property="og:title"]', 'content', seo.title);
    setMeta('meta[property="og:description"]', 'content', seo.description);

    // Inject per-page Service + FAQPage JSON-LD Schema
    let schemaEl = document.getElementById('dynamic-page-schema');
    if (!schemaEl) {
      schemaEl = document.createElement('script');
      schemaEl.id = 'dynamic-page-schema';
      schemaEl.type = 'application/ld+json';
      document.head.appendChild(schemaEl);
    }

    if (servicePage) {
      schemaEl.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            serviceType: `${servicePage.serviceTitle} in Dubai`,
            provider: {
              '@type': 'LocalBusiness',
              name: 'ApexFix Dubai',
              telephone: '123456790',
              areaServed: 'Dubai, UAE',
            },
            description: seo.description,
          },
          {
            '@type': 'FAQPage',
            mainEntity: servicePage.closing.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a,
              },
            })),
          },
        ],
      });
    } else if (currentRoute === '#/about') {
      schemaEl.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: seo.title,
        description: seo.description,
      });
    } else if (currentRoute === '#/contact') {
      schemaEl.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: seo.title,
        description: seo.description,
      });
    } else {
      schemaEl.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'ApexFix Dubai',
        url: 'https://haarisawanseomasters-bot.github.io/apexfix-dubai-appliance-repair/',
      });
    }
  }, [currentRoute]);

  const handleNavigate = (targetRoute) => {
    if (
      targetRoute === '#/about' ||
      targetRoute === '#/contact' ||
      SERVICE_ROUTES.has(targetRoute)
    ) {
      window.location.hash = targetRoute;
      setCurrentRoute(targetRoute);
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      return;
    }

    if (targetRoute.startsWith('#/#')) {
      const sectionId = targetRoute.slice(3);
      window.location.hash = '#/';
      setCurrentRoute('#/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el);
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 90);
      return;
    }

    window.location.hash = '#/';
    setCurrentRoute('#/');
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Smooth scrolling via Lenis synced with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useGSAP(
    () => {
      ScrollTrigger.refresh();

      if (currentRoute === '#/') {
        gsap.from('.hero-anim', {
          y: 34,
          opacity: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        gsap.to('.parallax-hero', {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('.hero-float-top', {
          y: -8,
          duration: 2.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to('.hero-float-bottom', {
          y: 8,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.fromTo(
          '.about-oval-left',
          { y: 24 },
          {
            y: -48,
            ease: 'none',
            scrollTrigger: {
              trigger: '#about',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
        gsap.fromTo(
          '.about-oval-right',
          { y: -24 },
          {
            y: 48,
            ease: 'none',
            scrollTrigger: {
              trigger: '#about',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );

        gsap.utils.toArray('.gsap-counter').forEach((counterEl) => {
          const target = Number(counterEl.dataset.target || 0);
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: counterEl,
              start: 'top 88%',
              once: true,
            },
            onUpdate: () => {
              counterEl.textContent = Math.round(obj.val);
            },
          });
        });
      }

      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 96%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.reveal-left').forEach((el) => {
        gsap.from(el, {
          x: -44,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 96%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.reveal-right').forEach((el) => {
        gsap.from(el, {
          x: 44,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 96%',
            once: true,
          },
        });
      });
    },
    { scope: appRef, dependencies: [currentRoute], revertOnUpdate: true }
  );

  return (
    <div ref={appRef} className="app-shell">
      <Header currentRoute={currentRoute} onNavigate={handleNavigate} />

      {currentRoute === '#/about' ? (
        <>
          <AboutPage onNavigate={handleNavigate} />
          <Footer onNavigate={handleNavigate} />
        </>
      ) : currentRoute === '#/contact' ? (
        <>
          <ContactPage selectedService={selectedService} onNavigate={handleNavigate} />
          <Footer onNavigate={handleNavigate} />
        </>
      ) : SERVICE_ROUTES.has(currentRoute) ? (
        <>
          <ServiceDetailPage
            serviceId={currentRoute.slice(2)}
            onNavigate={handleNavigate}
            onSelectService={setSelectedService}
          />
          <Footer onNavigate={handleNavigate} />
        </>
      ) : (
        <>
          <main id="main-content">
            <HeroSection />
            <AboutSection onNavigate={handleNavigate} />
            <ServicesSection
              onSelectService={setSelectedService}
              onNavigate={handleNavigate}
            />
            <CtaBanner
              badge="90-Day Written Warranty"
              title="Need Same-Day Appliance Repair in Dubai?"
              subtitle="Certified mobile workshops stationed across Dubai Marina, Downtown Dubai, Palm Jumeirah, and Al Quoz — upfront AED quote with zero hidden fees."
              primaryLabel="Book Your Technician"
            />
            <WhyChooseUsSection />
            <BookingAreasSection selectedService={selectedService} />
            <FocusBoxesSection />
            <FaqsTestimonialsSection />
          </main>
          <Footer onNavigate={handleNavigate} />
        </>
      )}
    </div>
  );
}
