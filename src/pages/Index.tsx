import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import ProblemSection from '@/components/ProblemSection';
import SolutionSection from '@/components/SolutionSection';
import FeaturesSection from '@/components/FeaturesSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import PricingSection from '@/components/PricingSection';
import Footer from '@/components/Footer';
import StructuredLayout from '@/components/StructuredLayout';
import Demo from '@/components/Demo';
import FAQ from '@/components/FAQ';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.refresh();

    // Custom cursor
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    cursor.style.cssText = `
      position: fixed;
      width: 20px;
      height: 20px;
      background: linear-gradient(135deg, hsl(24, 95%, 53%), hsl(34, 95%, 58%));
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      mix-blend-mode: difference;
      transition: transform 0.1s ease;
    `;
    document.body.appendChild(cursor);

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, {
        x: e.clientX - 10,
        y: e.clientY - 10,
        duration: 0.1,
        ease: "power2.out"
      });
    };

    document.addEventListener('mousemove', moveCursor);

    // Parallax effect
    gsap.utils.toArray('.parallax-bg').forEach((element: any) => {
      gsap.fromTo(
        element,
        { y: -50 },
        {
          y: 50,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        }
      );
    });

    return () => {
      document.removeEventListener('mousemove', moveCursor);
      document.body.removeChild(cursor);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Scroll to top handler
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Navigation */}
      <Navigation />
      
      {/* Hero Section */}
 <section id="home">
      <Hero />
    </section>      
      {/* Problem Section */}
      <ProblemSection />
      <StructuredLayout />
      {/* Solution Section */}
  <section id="product">
      <SolutionSection />
    </section>      
      {/* Features Section */}
      <FeaturesSection />
      <Demo />
      {/* Testimonials Section */}
      <TestimonialsSection />
<section id="faq">
      <FAQ />
    </section>      {/* Pricing Section */}
 <section id="pricing">
      <PricingSection />
    </section>      
      {/* Footer */}
      <Footer />
      
      {/* Floating Action Buttons */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
        
        {/* Scroll to Top Button */}
        <button
          onClick={scrollToTop}
          className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center shadow-lg hover:shadow-glow-strong hover:scale-110 transition-all duration-300 group"
        >
          <svg
            className="w-8 h-8 text-white group-hover:scale-110 transition-transform"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </button>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/919930670707"
          target="_blank"
          rel="noopener noreferrer"
          className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-glow-strong hover:scale-110 transition-all duration-300 group"
        >
          <svg
            className="w-8 h-8 text-white group-hover:scale-110 transition-transform"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M20.52 3.48A11.82 11.82 0 0012 0C5.37 0 0 5.37 0 12c0 2.12.55 4.17 1.61 6L0 24l6.21-1.63A11.91 11.91 0 0012 24c6.63 0 12-5.37 12-12 0-3.19-1.24-6.19-3.48-8.52zM12 22c-1.74 0-3.41-.45-4.88-1.3l-.35-.2-3.69.97.99-3.6-.23-.37A9.94 9.94 0 012 12c0-5.52 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10zm5.2-7.28c-.28-.14-1.65-.81-1.9-.9-.25-.09-.43-.14-.61.14-.18.27-.7.9-.85 1.08-.16.18-.31.2-.59.07-.28-.14-1.18-.44-2.25-1.4-.83-.74-1.4-1.65-1.56-1.93-.16-.27-.02-.42.12-.56.13-.13.28-.34.42-.51.14-.17.19-.29.28-.48.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.83-2.01-.22-.52-.44-.45-.61-.46h-.52c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.29 0 1.35.99 2.65 1.13 2.83.14.18 1.95 2.97 4.74 4.17.66.28 1.18.45 1.58.57.66.21 1.26.18 1.74.11.53-.08 1.65-.68 1.88-1.34.23-.66.23-1.22.16-1.34-.07-.12-.25-.2-.53-.34z"/>
          </svg>
        </a>

        {/* Call Button */}
        <a
          href="tel:+919930670707"
                    className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center shadow-lg hover:shadow-glow-strong hover:scale-110 transition-all duration-300 group"

          
        >
          <svg
            className="w-8 h-8 text-white group-hover:scale-110 transition-transform"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.35 1.02-.24 1.12.37 2.32.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.24 1.02l-2.21 2.2z"/>
          </svg>
        </a>
      </div>
    </div>
  );
};

export default Index;
