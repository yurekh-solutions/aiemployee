import React, { useEffect, useRef } from 'react';
import { Play, ArrowRight, Phone, MessageCircle, Star, Zap, Clock, Users, Shield, BarChart3, CheckCircle } from 'lucide-react';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Mock Button
const Button = ({ children, className, variant, ...props }) => (
  <button
    className={`px-6 py-3 font-semibold rounded-full transition-colors duration-300
    ${variant === 'outline' 
      ? 'border border-gray-400 text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700' 
      : 'bg-blue-600 text-white hover:bg-blue-700'}
    ${className}`}
    {...props}
  >
    {children}
  </button>
);

const SolutionSection = () => {
  const featuresRef = useRef(null);

  useEffect(() => {
    if (!featuresRef.current) return;

    const featureCards = featuresRef.current.children;

    gsap.fromTo(
      featureCards,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: featuresRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        },
        immediateRender: false // prevents hiding on load
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const features = [
    {
      icon: Phone,
      title: "Never Lose a Lead Again",
      stat: "78%",
      statDescription: "of customers buy from the first business that responds to them.",
      description: "AI Employee answers call instantly, ensuring you're always the first to engage.",
      benefits: ["Instant call answering", "24/7 availability", "First-responder advantage"],
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Users,
      title: "Engages Customers Like a Human",
      stat: "86%",
      statDescription: "of consumers prefer businesses that offer real-time, human-like conversations over chatbots or voicemail.",
      description: "AI Employee uses natural, conversational AI to build rapport and keep callers engaged.",
      benefits: ["Natural conversations", "Human-like responses", "Emotional intelligence"],
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Zap,
      title: "Captures Every Lead & Contact Info",
      stat: "85%",
      statDescription: "Missed calls lead to 85% of lost business opportunities.",
      description: "AI Employee collects and organizes customer details so you can follow up and convert leads into paying customers.",
      benefits: ["Complete lead capture", "Organized contact database", "Zero missed opportunities"],
      color: "from-red-500 to-orange-500"
    },
    {
      icon: BarChart3,
      title: "Summarizes Calls & Sends Follow-Ups",
      stat: "400%",
      statDescription: "Following up within 5 minutes increases conversions by 400%.",
      description: "AI Employee summarizes calls and emails a report instantly so no lead falls through the cracks.",
      benefits: ["Instant call summaries", "Automated follow-ups", "Detailed reporting"],
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: MessageCircle,
      title: "Automates Lead Nurturing",
      stat: "60%",
      statDescription: "60% of sales require at least 5 follow-ups, but 44% of businesses give up after one attempt.",
      description: "AI Employee automatically keeps leads engaged, following up with messages while you focus on running your business.",
      benefits: ["Multi-touch campaigns", "Personalized messaging", "Persistent follow-up"],
      color: "from-red-500 to-orange-500"
    },
    {
      icon: Clock,
      title: "Works 24/7, Weekends & Holidays",
      stat: "45%",
      statDescription: "45% of business calls happen after working hours, and customers expect instant answers.",
      description: "AI Employee handles call round the clock, ensuring you're always open for business.",
      benefits: ["Never closes", "Holiday coverage", "Global time zones"],
      color: "from-yellow-500 to-orange-500"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-secondary/10 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-4xl mx-auto px-2">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
            <Star className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium gradient-text whitespace-nowrap">
              Core Features
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 break-words">
            Meet your <span className="gradient-text">Smartest Hire:</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            An AI Employee that Cuts Costs, Boosts Revenue, and Streamlines Operations effortlessly.
            Built for real-world businesses just like yours.
          </p>
        </div>

        {/* Features Grid */}
        <div 
          ref={featuresRef} 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl mx-auto"
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="relative group rounded-2xl overflow-hidden w-full"
              >
                <div className="glass p-8 h-full rounded-2xl hover:shadow-glow transition-all duration-500 group-hover:scale-105 relative z-10">
                  {/* Icon and Stat */}
                  <div className="flex items-center justify-between mb-6 flex-wrap">
                    <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-right">
                      <div className={`text-3xl font-bold bg-gradient-to-r ${feature.color} bg-clip-text text-transparent break-words`}>
                        {feature.stat}
                      </div>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors duration-300 break-words">
                    {feature.title}
                  </h3>

                  {/* Stat Description */}
                  <p className="text-sm text-muted-foreground mb-4 font-medium leading-relaxed">
                    {feature.statDescription}
                  </p>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Benefits */}
                  <div className="space-y-2 mb-6">
                    {feature.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <Button variant="outline" className="btn-ghost w-full group-hover:btn-primary transition-all duration-300">
                    Demo The AI Employee
                  </Button>
                </div>

                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-2xl`} />
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-20 text-center px-2">
          <div className="glass p-8 md:p-12 rounded-3xl border border-primary/20 max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold mb-6 break-words">
              <span className="gradient-text">AiEmployee</span> is designed for businesses of{' '}
              <span className="text-foreground">all sizes.</span>
            </h3>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              One missed call can cost thousands. Whether you get 20 or 200 calls a week, 
              AiEmployee ensures you capture every sales opportunity—no matter your business size.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="btn-primary">
                Demo The AI Employee
              </Button>
              <Button variant="outline" className="btn-secondary">
                7-Day Free Trial
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
