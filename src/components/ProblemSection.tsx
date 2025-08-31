import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Clock, MessageSquare, Star, TrendingDown, AlertTriangle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ProblemSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const problemsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 90%", // triggers earlier
            toggleActions: "play none none reverse"
          }
        }
      );

      // Problems grid items
      ScrollTrigger.batch(problemsRef.current?.children, {
        start: "top 90%", // fire when card enters earlier
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
            ease: "back.out(1.7)",
          }),
        onLeaveBack: (batch) =>
          gsap.to(batch, {
            opacity: 0,
            y: 30,
            scale: 0.95,
            duration: 0.5,
          }),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const problems = [
    {
      icon: Phone,
      title: "Missed Calls = Missed Money",
      stat: "85%",
      description: "of customers won't call back if their first call goes unanswered. You're spending money on ads and still missing hot leads",
      example: "\"I had 6 missed calls on Monday. When I called them back Tuesday, they had already booked with someone else. That's 6 sales gone in 24 hours.\" – HVAC Business, Michigan",
      color: "text-orange-400"
    },
    {
      icon: Clock,
      title: "Speed Sells",
      stat: "300%",
      description: "Following up within 10 minutes boosts conversions by 300%. But if you wait more than 15 mins… you've lost them.",
      example: "\"I tested fast follow-up using automation. Called within 5 minutes – closed 3 deals in a day. Earlier, I'd follow up after lunch and wonder why no one responded.\" – Financial Consultant, New Jersey",
      color: "text-orange-400"
    },
    {
      icon: MessageSquare,
      title: "Delayed Chat Response = Lost Trust",
      stat: "5 min",
      description: "Customers expect instant replies on chat, social, and WhatsApp. Delay more than 5 minutes? They've already moved on.",
      example: "\"A prospect messaged us on Instagram asking for a quote. I saw it two hours later. They replied, 'Already booked someone else. Thanks anyway!'\" – Personal Trainer, California",
      color: "text-orange-400"
    },
    {
      icon: TrendingDown,
      title: "Nights & Weekends = 45% of Business Calls",
      stat: "45%",
      description: "Your prospects call after hours — when your team's off. 45% of calls come in when no one's answering.",
      example: "\"People messaged us on Facebook about party orders. I'd respond 2 hours later – they were already done talking to a competitor who replied in 30 seconds.\" – Catering Business, Atlanta",
      color: "text-orange-400"
    },
    {
      icon: AlertTriangle,
      title: "Follow-Up is the Fortune",
      stat: "60%",
      description: "60% of sales need at least 5 follow-ups. But 44% of businesses quit after just one. You're stopping before the magic happens.",
      example: "\"A client ghosted me after the first call. I followed up 4 times with short Emails and sms check-ins. On the 5th try, he said, 'I was busy, but I appreciate the follow-up. Let's do this.' Closed a $35k project.\" – Home Remodeling Contractor, Florida",
      color: "text-orange-400"
    },
    {
      icon: Star,
      title: "Poor Review Management = Reputation Damage",
      stat: "1 star",
      description: "You work hard to give great service… but 1 bad review can kill trust. Happy customers often forget to leave reviews– while angry ones don't",
      example: "\"We didn't realize how many unhappy customers were silently leaving. Then 3 back-to-back 1-star reviews hit our Google profile. It tanked our online traffic.\" – Dental Practice, New Jersey",
      color: "text-orange-400"
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-b from-background to-secondary/10">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
            <span className="text-sm font-medium gradient-text">The Real Struggles</span>
          </div>
          <h2 
            ref={titleRef}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            <span className="gradient-text">Let's Get Real</span> About the{' '}
            <span className="text-foreground">Struggles</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Here's what we've seen time and again from small and mid-sized business owners.
          </p>
        </div>

        {/* Problems Grid */}
        <div 
          ref={problemsRef} 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {problems.map((problem, index) => {
            const IconComponent = problem.icon;
            return (
              <div
                key={index}
                className="glass p-8 rounded-2xl opacity-0 transform translate-y-6 scale-95 will-change-transform will-change-opacity hover:shadow-glow transition-all duration-500 group hover:scale-105"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary/20 to-accent/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className={`w-6 h-6 ${problem.color}`} />
                  </div>
                  <div className={`text-3xl font-bold ${problem.color}`}>
                    {problem.stat}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors duration-300">
                  {problem.title}
                </h3>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {problem.description}
                </p>

                <div className="p-4 bg-secondary/30 rounded-lg border-l-4 border-primary/50">
                  <p className="text-sm text-muted-foreground italic">
                    {problem.example}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 p-8 glass rounded-2xl border border-primary/20">
          <p className="text-xl md:text-2xl font-semibold text-foreground mb-4">
            You may not see it, but every missed call, delayed response, or forgotten follow-up is{' '}
            <span className="gradient-text">money walking straight into your competitor's pocket.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
