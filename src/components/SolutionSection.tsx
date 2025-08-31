import React, { useEffect, useRef } from 'react';
import { ArrowRight, Phone, MessageCircle, Star, Zap, Clock } from 'lucide-react';

// Mock components for this single-file example
// In a real project, these would be imported from a UI library like shadcn/ui
const Button = ({ children, className, variant, ...props }) => (
  <button
    className={`px-6 py-3 font-semibold rounded-full transition-colors duration-300
    ${variant === 'outline' ? 'border border-gray-400 text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700' : 'bg-blue-600 text-white hover:bg-blue-700'}
    ${className}`}
    {...props}
  >
    {children}
  </button>
);

const SolutionSection = () => {
  const videoRef = useRef(null);
  const featuresRef = useRef(null);

  useEffect(() => {
    // Since GSAP modules cannot be resolved, we will provide a simpler animation
    // that doesn't rely on external libraries.
    const videoElement = videoRef.current;
    const featureElements = featuresRef.current ? Array.from(featuresRef.current.children) : [];

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target === videoElement) {
            videoElement.style.opacity = 1;
            videoElement.style.transform = 'scale(1) rotateY(0deg)';
          } else {
            featureElements.forEach((el, index) => {
              setTimeout(() => {
                el.style.opacity = 1;
                el.style.transform = 'translateX(0)';
              }, index * 150);
            });
          }
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    if (videoElement) {
      observer.observe(videoElement);
    }

    if (featuresRef.current) {
      observer.observe(featuresRef.current);
    }

    // Cleanup function
    return () => {
      if (videoElement) observer.unobserve(videoElement);
      if (featuresRef.current) observer.unobserve(featuresRef.current);
    };
  }, []);

  const solutions = [
    {
      icon: Phone,
      title: "Convert every missed lead, delayed response, and dropped call into revenue.",
      description: "Never lose another potential customer to timing."
    },
    {
      icon: Clock,
      title: "Let AI answer calls and schedule appointments after hours to never miss a revenue opportunity.",
      description: "24/7 availability means 24/7 revenue potential."
    },
    {
      icon: Zap,
      title: "Qualify leads instantly, deliver info, and route only hot leads to your team.",
      description: "Focus your time on the prospects most likely to convert."
    },
    {
      icon: MessageCircle,
      title: "Give customers instant answers 24/7 with AI chat or voice, creating lasting impressions.",
      description: "First impressions matter. Make yours count every time."
    },
    {
      icon: ArrowRight,
      title: "Auto-follow up with every lead using personalized emails and SMS to keep them warm.",
      description: "Consistent follow-up is the key to conversion success."
    },
    {
      icon: Star,
      title: "Use AI to monitor reviews, prompt feedback, and manage negatives before they impact your brand.",
      description: "Protect and enhance your online reputation automatically."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-secondary/10 to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
            <span className="text-sm font-medium gradient-text">The Solution</span>
          </div>
          <h2 className="text-4xl md:text-4xl font-bold mb-6">
            What if your <span className="gradient-text">Biggest Business Challenges</span>{' '}
            became your <span className="text-foreground">Greatest Growth Opportunities?</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Video/Demo Section */}
          <div 
            ref={videoRef} 
            className="order-2 lg:order-1"
            style={{ opacity: 0, transform: 'scale(0.8) rotateY(15deg)', transition: 'all 1.2s ease-out' }}
          >
            <div className="relative group">
              {/* Video Container */}
              <div className="aspect-video bg-black rounded-2xl overflow-hidden border border-primary/20 shadow-lg">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/IPukuYb9xWw?rel=0&autoplay=0&mute=1"
                  title="AI Employee Demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>

              {/* Demo Label */}
              <div className="absolute -top-3 left-6 px-4 py-2 bg-gradient-to-r from-primary to-accent rounded-full text-white text-sm font-semibold">
                Live Demo
              </div>
            </div>

            <div className="mt-8 text-center">
              <Button className="btn-primary mr-4 mb-8">
                Demo The AI Employee
              </Button>
              <Button variant="outline" className="btn-secondary ">
                Watch How It Works
              </Button>
            </div>
          </div>

          {/* Solutions List */}
          <div ref={featuresRef} className="order-1 lg:order-2 space-y-6">
            {solutions.map((solution, index) => {
              const IconComponent = solution.icon;
              return (
                <div
                  key={index}
                  className="flex items-start gap-4 p-6 glass rounded-xl hover:shadow-glow transition-all duration-500 group hover:scale-105"
                  style={{ opacity: 0, transform: 'translateX(-50px)', transition: 'all 0.8s ease-out' }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-primary/20 to-accent/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                      {solution.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {solution.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="inline-block p-8 glass rounded-2xl border border-primary/20 max-w-4xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              <span className="gradient-text">Deploy Voice AI</span> to answer inquiries, schedule calls, and follow up—
              <span className="text-foreground">freeing your team's time.</span>
            </h3>
            <p className="text-muted-foreground mb-6">
              Automate follow-ups with real-time, tailored emails and SMS to maximize your pipeline.
              Respond to customers instantly 24/7, deliver info, and book appointments without the wait.
            </p>
            <Button className="btn-primary">
              Demo The AI Employee
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;
