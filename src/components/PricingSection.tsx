import { Check, Star, Zap, Crown, Rocket } from 'lucide-react';
import { Button } from './ui/button';

const PricingSection = () => {
  const plans = [
    {
      name: "Starter Plan",
      price: "$297",
      period: "/month",
      description: "Ideal for small businesses wanting to handle inbound calls without missing leads.",
      icon: Zap,
      features: [
        "Inbound Voice AI",
        "Appointment booking, FAQs, and call handling",
        "After-hours and workflow call automation",
        "Full setup & onboarding support",
        "$0.13/minute usage (pay-as-you-go)"
      ],
      popular: false,
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "Growth Plan",
      price: "$397",
      period: "/month",
      description: "Perfect for teams ready to automate both voice and chat channels.",
      icon: Star,
      features: [
        "Inbound Voice AI",
        "Conversational AI (Chatbots)",
        "Website chat, WhatsApp, Messenger integration",
        "Unified customer interaction handling",
        "Full setup, onboarding & performance insights",
        "$0.13/minute usage (pay-as-you-go)"
      ],
      popular: true,
      color: "from-orange-500 to-red-500"
    },
    {
      name: "Pro Plan",
      price: "$497",
      period: "/month",
      description: "Best for growing businesses that want to dominate reputation + response.",
      icon: Crown,
      features: [
        "Inbound Voice AI",
        "Conversational AI (Chatbots)",
        "Review AI – respond to reviews, auto-solicit positive ones",
        "360° automation for engagement, conversion, and credibility",
        "$0.13/minute usage (pay-as-you-go)"
      ],
      popular: false,
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "Unlimited Plan",
      price: "$599",
      period: "/month",
      description: "Built for businesses that don't want to be held back — and want a stress-free, end-to-end solution that just works.",
      icon: Rocket,
      features: [
        "Everything in Pro Plan",
        "Unlimited Voice Minutes – No per-minute charges",
        "24/7 AI availability across all touchpoints",
        "Premium support & priority optimization"
      ],
      popular: false,
      color: "from-emerald-500 to-teal-500"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-secondary/10 to-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
            <Crown className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium gradient-text">Choose Your Plan</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">AI Employee</span> Plans & <span className="text-foreground">Pricing</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Make Every Client Interaction Count – Empower Your Business 24/7.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-10">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <div
                key={index}
                className={`relative group ${plan.popular ? 'lg:scale-110 lg:-mt-8' : ''}`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-20">
                    <div className="bg-gradient-to-r from-primary to-accent px-6 py-2 rounded-full text-white text-sm font-semibold">
                      Most Popular
                    </div>
                  </div>
                )}

                {/* Card */}
                <div className={`glass p-8 rounded-2xl h-full hover:shadow-glow transition-all duration-500 group-hover:scale-105 relative overflow-hidden ${plan.popular ? 'border-primary/50' : 'border-border/50'}`}>
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${plan.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`w-16 h-16 bg-gradient-to-r ${plan.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>

                    {/* Plan Name */}
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>

                    {/* Price */}
                    <div className="mb-4">
                      <span className={`text-4xl font-bold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}>
                        {plan.price}
                      </span>
                      <span className="text-muted-foreground">{plan.period}</span>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                      {plan.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* CTA Button */}
                    <Button 
                      className={`w-full ${plan.popular ? 'btn-primary' : 'btn-secondary'} group-hover:scale-105 transition-transform duration-300`}
                    >
                      Get Started!
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Guarantee Section */}
        <div className="mt-16 text-center">
          <div className="inline-block p-8 glass rounded-2xl border border-primary/20">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold">TRY IT RISK FREE</h3>
            </div>
            <h4 className="text-xl font-semibold mb-4 gradient-text">100% Money Back Guarantee</h4>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Try AI Employee today—no commitments, just results. See how it can transform your business in just a few days!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
