import React, { useEffect, useRef } from 'react';
import { ArrowRight, Phone, MessageCircle, Star, Zap, Clock, Sparkles } from 'lucide-react';

// Mock Button + Card (replace with shadcn/ui if available)
const Button = ({ children, className, variant, ...props }) => (
  <button
    className={`px-6 py-3 font-semibold rounded-full transition-colors duration-300
    ${variant === 'outline'
      ? 'border border-gray-400 text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700'
      : 'bg-orange-500 text-white hover:bg-orange-600'}
    ${className}`}
    {...props}
  >
    {children}
  </button>
);

const Card = ({ children, className }) => (
  <div
    className={`rounded-2xl shadow-lg bg-white/10 backdrop-blur-md border border-gray-200 dark:border-gray-700 ${className}`}
  >
    {children}
  </div>
);

const SolutionSection = () => {
  const videoRef = useRef(null);
  const featuresRef = useRef(null);

  // Intersection Observer for animations
  useEffect(() => {
    const videoElement = videoRef.current;
    const featureElements = featuresRef.current ? Array.from(featuresRef.current.children) : [];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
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
      },
      { threshold: 0.3 }
    );

    if (videoElement) observer.observe(videoElement);
    if (featuresRef.current) observer.observe(featuresRef.current);

    return () => {
      if (videoElement) observer.unobserve(videoElement);
      if (featuresRef.current) observer.unobserve(featuresRef.current);
    };
  }, []);

  const scrollToDemo = () => {
    videoRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // First solution list (icons)
  const solutions = [
    { icon: Phone, title: "Convert every missed lead...", description: "Never lose another potential customer to timing." },
    { icon: Clock, title: "Let AI answer calls...", description: "24/7 availability means 24/7 revenue potential." },
    { icon: Zap, title: "Qualify leads instantly...", description: "Focus your time on the prospects most likely to convert." },
    { icon: MessageCircle, title: "Give customers instant answers...", description: "First impressions matter. Make yours count every time." },
    { icon: ArrowRight, title: "Auto-follow up with every lead...", description: "Consistent follow-up is the key to conversion success." },
    { icon: Star, title: "Use AI to monitor reviews...", description: "Protect and enhance your online reputation automatically." }
  ];

  // Feature sections with hardcoded image URLs
  const features = [
    {
      icon: <Zap className="w-8 h-8 text-orange-500" />,
      title: "Smart AI Scheduling",
      subtitle: "Never miss an appointment again",
      description: "AI Employee handles scheduling, rescheduling, and reminders without human error.",
      points: ["24/7 Appointment Booking", "Instant Reminders", "Automatic Follow-ups"],
      highlight: "80% of missed calls result in missed revenue. Fix that instantly.",
      stats: ["+40% more booked calls", "Reduced no-shows by 30%"],
      image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2832&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      icon: <Phone className="w-8 h-8 text-orange-500" />,
      title: "Instant Customer Engagement",
      subtitle: "First response = first impression",
      description: "AI answers calls/chats instantly, keeping customers warm until your team engages.",
      points: ["Zero wait time", "Personalized responses", "Scalable communication"],
      highlight: "Customers are 70% more likely to convert after a fast response.",
      stats: ["Average response time: <1s", "Boosts trust & loyalty"],
            image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2832&auto=format&fit=crop&ixlib=rb-3.0.1&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

    }
  ];

  const benefits = [
    { title: "No Missed Calls", desc: "With the AI handling inquiries, no customer will feel ignored." },
    { title: "Instant Appointment Scheduling", desc: "Book services right away, no waiting for office hours." },
    { title: "No Hold Times", desc: "AI instantly delivers info without long waits." },
    { title: "Smarter Responses", desc: "Your team focuses only on hot leads with info already captured." },
    { title: "Enhanced Trust", desc: "Professional, fast responses improve your brand image." },
    { title: "5-Star Reviews", desc: "Happy customers mean stronger reputation & more referrals." }
  ];

  return (
    <>
      {/* SOLUTIONS SECTION */}
      <section className="py-20 bg-gradient-to-b from-secondary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-orange-400/40 mb-6">
              <span className="text-sm font-medium text-orange-500">The Solution</span>
            </div>
            <h2 className="text-4xl md:text-4xl font-bold mb-6">
              What if your <span className="text-orange-500">Biggest Business Challenges</span>{" "}
              became your <span className="text-foreground">Greatest Growth Opportunities?</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Video/Demo */}
            <div
              ref={videoRef}
              className="order-2 lg:order-1"
              style={{ opacity: 0, transform: "scale(0.8) rotateY(15deg)", transition: "all 1.2s ease-out" }}
            >
              <div className="relative group">
                <div className="aspect-video bg-black rounded-2xl overflow-hidden border border-orange-400/30 shadow-lg">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/IPukuYb9xWw?rel=0&autoplay=0&mute=1"
                    title="AI Employee Demo"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="absolute -top-3 left-6 px-4 py-2 bg-gradient-to-r from-orange-500 to-yellow-500 rounded-full text-white text-sm font-semibold">
                  Live Demo
                </div>
              </div>

              <div className="mt-8 text-center">
                <Button className="mr-4 mb-8">Demo The AI Employee</Button>
                <Button variant="outline">Watch How It Works</Button>
              </div>
            </div>

            {/* Solutions List */}
            <div ref={featuresRef} className="order-1 lg:order-2 space-y-6">
              {solutions.map((solution, index) => {
                const IconComponent = solution.icon;
                return (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-6 glass rounded-xl hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-500 group hover:scale-105"
                    style={{ opacity: 0, transform: "translateX(-50px)", transition: "all 0.8s ease-out" }}
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2 group-hover:text-orange-500 transition-colors duration-300">
                        {solution.title}
                      </h3>
                      <p className="text-muted-foreground">{solution.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-20 bg-gradient-to-b from-card to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">Meet your Smartest Hire:</h2>
            <p className="text-2xl text-orange-500 font-semibold mb-4">
              An AiEmployee that Cuts Costs, Boosts Revenue, and Streamlines Operations effortlessly.
            </p>
            <p className="text-xl text-muted-foreground">
              AiEmployee is here to solve these exact problems with AI-powered automation – built for real-world businesses just like yours.
            </p>
          </div>

          <div className="space-y-20">
            {features.map((feature, index) => (
              <div key={index} className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-12`}>
                {/* Text Content */}
                <div className="flex-1 space-y-6 animate-fade-in-up">
                  <div className="flex items-center space-x-4">
                    {feature.icon}
                    <div>
                      <h3 className="text-3xl font-bold text-foreground">{feature.title}</h3>
                      <p className="text-xl text-orange-500 font-semibold">{feature.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-lg text-muted-foreground">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.points.map((point, pointIndex) => (
                      <li key={pointIndex} className="flex items-center space-x-3">
                        <ArrowRight className="h-5 w-5 text-orange-500 flex-shrink-0" />
                        <span className="text-foreground">{point}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                    <p className="font-semibold text-foreground">{feature.highlight}</p>
                  </div>
                  <div className="space-y-2">
                    {feature.stats.map((stat, statIndex) => (
                      <div key={statIndex} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span className="text-muted-foreground">{stat}</span>
                      </div>
                    ))}
                  </div>
                  <Button onClick={scrollToDemo}>Demo The AI Employee</Button>
                </div>

                {/* 🔥 Animated Image */}
                <div className="flex-1">
                  <Card className="overflow-hidden group relative">
                      <img
                        src={feature.image}
                        alt={feature.title}
                        className="w-full h-64 sm:h-80 object-cover transform transition-all duration-700 ease-in-out group-hover:scale-110 group-hover:brightness-90"
                      />
                    {/* Orange overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500/40 to-yellow-500/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out"></div>
                  </Card>
                </div>
              </div>
            ))}
          </div>

          {/* Benefits */}
          <div className="mt-20 text-center">
            <h3 className="text-3xl font-bold mb-8">
              <span className="text-orange-500">What Does This Mean for Your Business?</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <Card
                  key={index}
                  className="p-6 hover:scale-105 transition-transform duration-500 group relative overflow-hidden"
                >
                  {/* Orange overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out rounded-2xl"></div>
                  <h4 className="text-xl font-bold mb-3 text-orange-500 relative z-10">{benefit.title}</h4>
                  <p className="text-muted-foreground relative z-10">{benefit.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HER SECTION */}
      <section className="py-20 bg-gradient-to-b from-background to-secondary/10">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 mb-6">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-medium text-orange-500">Meet Her</span>
          </div>
          <h2 className="text-4xl font-bold mb-6">
            She’s not just AI — she’s your <span className="text-orange-500">Smartest Employee</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Always-on, never tired, and built to make your business unstoppable. She’s ready to talk
            to your customers, schedule appointments, and follow up automatically — all while keeping
            that human touch.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <Card className="p-6 flex-1 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out rounded-2xl"></div>
              <h3 className="text-2xl font-semibold text-orange-500 mb-3 relative z-10">Reliable</h3>
              <p className="text-muted-foreground relative z-10">
                Never takes breaks, never misses a call. Always ready to serve your customers.
              </p>
            </Card>
            <Card className="p-6 flex-1 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out rounded-2xl"></div>
              <h3 className="text-2xl font-semibold text-orange-500 mb-3 relative z-10">Personable</h3>
              <p className="text-muted-foreground relative z-10">
                Responds with warmth and professionalism, leaving every customer feeling valued.
              </p>
            </Card>
            <Card className="p-6 flex-1 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-in-out rounded-2xl"></div>
              <h3 className="text-2xl font-semibold text-orange-500 mb-3 relative z-10">Scalable</h3>
              <p className="text-muted-foreground relative z-10">
                Whether you have 10 or 10,000 customers, she handles them with ease.
              </p>
            </Card>
          </div>
          <div className="mt-10">
            <Button>Let Her Join Your Team</Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default SolutionSection;
