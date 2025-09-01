import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, TrendingUp, Clock, Users } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Marquee card
const MarqueeCard = ({ image, name, handle, date }) => (
  <div className="p-4 rounded-lg mx-4 shadow-lg bg-white/10 backdrop-blur-lg border border-white/20 hover:shadow-glow transition-all duration-200 w-[18rem] sm:w-[20rem] shrink-0 max-w-full break-words">
    <div className="flex gap-2">
      <img className="size-11 rounded-full object-cover" src={image} alt="User" />
      <div className="flex flex-col overflow-hidden">
        <div className="flex items-center gap-1 text-foreground">
          <p className="truncate max-w-[8rem]">{name}</p>
          <svg className="mt-0.5 flex-shrink-0" width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M4.555.72a4..."
              fill="#2196F3"
            />
          </svg>
        </div>
        <span className="text-xs text-muted-foreground truncate max-w-[8rem]">{handle}</span>
      </div>
    </div>
    <p className="text-sm py-4 text-foreground break-words">
      Radiant made undercutting all of our competitors an absolute breeze.
    </p>
    <div className="flex items-center justify-between text-muted-foreground text-xs">
      <div className="flex items-center gap-1">
        <span>Posted on</span>
        <a href="https://x.com" target="_blank" className="hover:text-sky-500 flex-shrink-0">
          <svg width="11" height="10" viewBox="0 0 11 10" fill="none">
            <path d="m.027 0 4.247 5.516L0 10h.962..." fill="currentColor" />
          </svg>
        </a>
      </div>
      <p className="truncate">{date}</p>
    </div>
  </div>
);

const TestimonialsSection = () => {
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const marqueeRef1 = useRef(null);
  const marqueeRef2 = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stats animation
      gsap.fromTo(
        statsRef.current?.children,
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
          immediateRender: false,
        }
      );

      // Marquee seamless scrolling
      const marqueeWidth1 = marqueeRef1.current.scrollWidth / 2;
      const marqueeWidth2 = marqueeRef2.current.scrollWidth / 2;

      gsap.to(marqueeRef1.current, {
        x: -marqueeWidth1,
        duration: 25,
        repeat: -1,
        ease: "linear",
        modifiers: {
          x: (x) => `${parseFloat(x) % -marqueeWidth1}px`,
        },
      });

      gsap.to(marqueeRef2.current, {
        x: marqueeWidth2,
        duration: 25,
        repeat: -1,
        ease: "linear",
        modifiers: {
          x: (x) => `${parseFloat(x) % marqueeWidth2}px`,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const cardsData = [
    
    { image: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200", name: "Briar Martin", handle: "@neilstellar", date: "April 20, 2025" },
    { image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200", name: "Avery Johnson", handle: "@averywrites", date: "May 10, 2025" },
    { image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60", name: "Jordan Lee", handle: "@jordantalks", date: "June 5, 2025" },
    { image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60", name: "Alex Chen", handle: "@alex.dev", date: "June 15, 2025" },
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-background to-secondary/10 overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Testimonials Marquee */}
        <div className="py-10">
          <h3 className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text">Customer Testimonials</span>
          </h3>

          {/* First row */}
          <div className="overflow-hidden relative w-full">
            <div ref={marqueeRef1} className="flex flex-nowrap">
              {[...cardsData, ...cardsData].map((card, index) => (
                <MarqueeCard key={index} {...card} />
              ))}
            </div>
          </div>

          {/* Second row */}
          <div className="overflow-hidden relative w-full mt-4">
            <div ref={marqueeRef2} className="flex flex-nowrap">
              {[...cardsData, ...cardsData].map((card, index) => (
                <MarqueeCard key={index + "row2"} {...card} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
