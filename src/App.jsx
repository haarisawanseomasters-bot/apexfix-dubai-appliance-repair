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

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  const appRef = useRef(null);
  const [selectedService, setSelectedService] = useState('');

  // Smooth scrolling via Lenis synced with GSAP ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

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
      // 1. Hero entrance stagger
      gsap.from('.hero-anim', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // 2. Hero parallax image on scroll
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

      // 3. Continuous float on hero badges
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

      // 4. About Us opposing vertical scroll motion (Left goes UP, Right goes DOWN)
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

      // 5. Scroll-triggered vertical reveals
      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 42,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // 6. Scroll-triggered horizontal slide-ins
      gsap.utils.toArray('.reveal-left').forEach((el) => {
        gsap.from(el, {
          x: -50,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });

      gsap.utils.toArray('.reveal-right').forEach((el) => {
        gsap.from(el, {
          x: 50,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // 7. Scroll-triggered animated counters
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
    },
    { scope: appRef }
  );

  return (
    <div ref={appRef} className="app-shell">
      <Header />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={setSelectedService} />
        <CtaBanner
          badge="90-Day Written Warranty"
          title="Same-Day Repair Across Every Dubai Community"
          subtitle="Certified technicians stationed across Dubai Marina, Downtown, Palm Jumeirah, and Al Quoz — zero hidden callout fees."
          primaryLabel="Book Same-Day Slot"
        />
        <WhyChooseUsSection />
        <BookingAreasSection selectedService={selectedService} />
        <FocusBoxesSection />
        <FaqsTestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
