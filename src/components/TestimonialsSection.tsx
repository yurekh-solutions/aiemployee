import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, TrendingUp, Clock, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Mock component for a single testimonial card in the marquee
const MarqueeCard = ({ image, name, handle, date }) => (
  <div className="p-4 rounded-lg mx-4 shadow-lg bg-white/10 backdrop-blur-lg border border-white/20 hover:shadow-glow transition-all duration-200 w-[18rem] sm:w-[20rem] shrink-0 max-w-full break-words">
    <div className="flex gap-2">
      <img className="size-11 rounded-full object-cover" src={image} alt="User" />
      <div className="flex flex-col overflow-hidden">
        <div className="flex items-center gap-1 text-foreground">
          <p className="truncate max-w-[8rem]">{name}</p>
          <svg className="mt-0.5 flex-shrink-0" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" d="M4.555.72a4..." fill="#2196F3" />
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
      gsap.fromTo(statsRef.current?.children,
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
            toggleActions: "play none none reverse"
          },
          immediateRender: false
        }
      );

      // Marquee animations
      gsap.to(marqueeRef1.current, {
        xPercent: -100,
        duration: 25,
        repeat: -1,
        ease: "linear",
      });
      gsap.to(marqueeRef2.current, {
        xPercent: 100,
        duration: 25,
        repeat: -1,
        ease: "linear",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const successStories = [
    {
      business: "Medical Clinic",
      location: "Texas",
      problem: "Missed 20–30 weekend calls; 1-star reviews piling up.",
      results: ["87% drop in negative reviews", "22% more bookings", "18 hours/week saved at front desk"],
      icon: Users,
      color: "from-red-500 to-pink-500"
    },
    {
      business: "Auto Repair Shop",
      location: "Florida",
      problem: "Facebook leads dropped off after 6 PM.",
      results: ["Responses in 15 seconds", "42% more lead conversions", "Reviews boosted from 3.2★ to 4.6★ in 60 days"],
      icon: Clock,
      color: "from-blue-500 to-purple-500"
    },
    {
      business: "Salon Chain",
      location: "California",
      problem: "Staff couldn't handle call volume during peak hours.",
      results: ["38% more confirmed bookings", "50% fewer missed calls", "Staff focused on in-salon clients"],
      icon: TrendingUp,
      color: "from-orange-500 to-red-500"
    },
    {
      business: "Dental Practice",
      location: "New York",
      problem: "Patients waited hours for a callback.",
      results: ["Response time cut from 2 hours to 10 seconds", "No-shows reduced by 35%", "Patient satisfaction scores soared"],
      icon: Star,
      color: "from-green-500 to-emerald-500"
    }
  ];

  const stats = [
    { value: "40%", label: "More Bookings", sublabel: "Within just 2 weeks" },
    { value: "3x", label: "More 5-Star Reviews", sublabel: "Within 30 days" },
    { value: "60%", label: "Reduction in Staff Workload", sublabel: "Fewer repetitive tasks" },
    { value: "Hours to Seconds", label: "Response Time", sublabel: "Faster conversions" }
  ];

  const cardsData = [
    { image: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200', name: 'Briar Martin', handle: '@neilstellar', date: 'April 20, 2025' },
    { image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200', name: 'Avery Johnson', handle: '@averywrites', date: 'May 10, 2025' },
    { image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60', name: 'Jordan Lee', handle: '@jordantalks', date: 'June 5, 2025' },
    { image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60', name: 'Alex Chen', handle: '@alex.dev', date: 'June 15, 2025' },
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-background to-secondary/10 overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="text-center mb-16 px-2">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
            <Star className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium gradient-text">Real Results</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 break-words">
            <span className="gradient-text">Real Results.</span> Real Fast.
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            What Businesses Like Yours Are Achieving with AI Employee
          </p>
        </div>

        {/* Stats Grid */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 glass rounded-2xl hover:shadow-glow transition-all duration-500 group hover:scale-105 break-words"
            >
              <div className="text-2xl md:text-4xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="font-semibold text-foreground mb-1">{stat.label}</div>
              <div className="text-sm text-muted-foreground">{stat.sublabel}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Marquee */}
        <div className="py-10">
          <h3 className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text">Customer Testimonials</span>
          </h3>
          <div className="overflow-hidden relative w-full">
            <div className="absolute left-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-r from-background to-transparent"></div>
            <div ref={marqueeRef1} className="flex flex-nowrap">
              {cardsData.map((card, index) => (
                <MarqueeCard key={index} {...card} />
              ))}
            </div>
            <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-background to-transparent"></div>
          </div>
          <div className="overflow-hidden relative w-full mt-4">
            <div className="absolute left-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-r from-background to-transparent"></div>
            <div ref={marqueeRef2} className="flex flex-nowrap">
              {cardsData.map((card, index) => (
                <MarqueeCard key={index + cardsData.length} {...card} />
              ))}
            </div>
            <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-background to-transparent"></div>
          </div>
        </div>

        {/* Success Stories */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-12">
            Success Stories from <span className="gradient-text">Businesses Like Yours</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {successStories.map((story, index) => {
              const IconComponent = story.icon;
              return (
                <div
                  key={index}
                  className="glass p-8 rounded-2xl hover:shadow-glow transition-all duration-500 group hover:scale-105 relative overflow-hidden break-words"
                >
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${story.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    {/* Header */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-12 h-12 bg-gradient-to-r ${story.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className="overflow-hidden">
                        <h4 className="text-xl font-bold break-words">{story.business}</h4>
                        <p className="text-muted-foreground">{story.location}</p>
                      </div>
                    </div>

                    {/* Problem */}
                    <div className="mb-6">
                      <h5 className="font-semibold text-red-400 mb-2">Problem:</h5>
                      <p className="text-muted-foreground break-words">{story.problem}</p>
                    </div>

                    {/* Results */}
                    <div>
                      <h5 className="font-semibold text-primary mb-3">RESULT:</h5>
                      <div className="space-y-2">
                        {story.results.map((result, resultIndex) => (
                          <div key={resultIndex} className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-primary rounded-full mt-1 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground break-words">{result}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
