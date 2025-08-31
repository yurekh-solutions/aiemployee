import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from './ui/button';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Play,
  Shield,
  Clock,
  Star
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // CTA Section Animation
      gsap.fromTo(ctaRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ctaRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Footer links animation
      gsap.fromTo(footerRef.current?.querySelectorAll('.footer-section'),
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Contact', href: '#contact' },
    { name: 'FAQ', href: '#faq' }
  ];

  const services = [
    { name: 'Voice AI', href: '#voice-ai' },
    { name: 'Chat AI', href: '#chat-ai' },
    { name: 'Review Management', href: '#reviews' },
    { name: 'Lead Capture', href: '#leads' },
    { name: '24/7 Support', href: '#support' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', color: 'hover:text-blue-500' },
    { icon: Twitter, href: '#', color: 'hover:text-sky-400' },
    { icon: Instagram, href: '#', color: 'hover:text-pink-500' },
    { icon: Linkedin, href: '#', color: 'hover:text-blue-600' }
  ];

  return (
    <footer ref={footerRef} className="bg-gradient-to-b from-background to-secondary/20">
      {/* Final CTA Section */}
      <div ref={ctaRef} className="py-20 border-b border-border/20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-8">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium gradient-text">Don't Wait Until You're Playing Catch-Up</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              The Future of Business Growth Isn't About{' '}
              <span className="gradient-text">Hiring More People</span>—It's About{' '}
              <span className="text-foreground">Deploying Smarter, Automated Systems</span> That Work 24/7.
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Big businesses already have these tools. We've made it affordable and simple for small businesses too.
              Every call you miss, every slow reply, every uncollected review — that's business lost.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button className="btn-primary">
                <Play className="w-4 h-4 mr-2" />
                Demo The AI Employee
              </Button>
              <Button variant="outline" className="btn-secondary">
                <Shield className="w-4 h-4 mr-2" />
                Start 7-Day Free Trial
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center justify-center gap-3 glass p-4 rounded-xl">
                <Shield className="w-6 h-6 text-primary" />
                <span className="font-semibold">100% Money Back Guarantee</span>
              </div>
              <div className="flex items-center justify-center gap-3 glass p-4 rounded-xl">
                <Clock className="w-6 h-6 text-primary" />
                <span className="font-semibold">24/7 Customer Support</span>
              </div>
              <div className="flex items-center justify-center gap-3 glass p-4 rounded-xl">
                <Star className="w-6 h-6 text-primary" />
                <span className="font-semibold">No Setup Fees</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Brand Section */}
            <div className="footer-section lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold gradient-text">AI EMPLOYEE</span>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
                Let your AI Employee Capture Leads, Manage Bookings, and respond naturally to client 
                Inquiries & Convert them into Customers! 24/7.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <a href="tel:+18508091888" className="hover:text-primary transition-colors">
                    +1 850-809-1888
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <a href="mailto:support@info.aiemployee.in" className="hover:text-primary transition-colors">
                    support@info.aiemployee.in
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">www.AiEmployee.in</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h3 className="font-bold text-lg mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href} 
                      className="text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="footer-section">
              <h3 className="font-bold text-lg mb-6">Services</h3>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service.name}>
                    <a 
                      href={service.href} 
                      className="text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div className="footer-section">
              <h3 className="font-bold text-lg mb-6">Support</h3>
              <div className="space-y-4">
                <Button variant="outline" className="btn-ghost w-full">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Live Chat
                </Button>
                <div className="p-4 glass rounded-xl">
                  <p className="text-sm text-muted-foreground mb-2">
                    Have a question? Text us here.
                  </p>
                  <Button className="btn-primary w-full text-sm">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Start Chat
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/20 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <div className="text-muted-foreground text-sm">
              © 2025 SpeedLead Consulting LLP - All Rights Reserved.
            </div>

            {/* Legal Links */}
            <div className="flex gap-6 text-sm">
              <a href="#privacy" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-muted-foreground hover:text-primary transition-colors">
                Terms & Conditions
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className={`w-10 h-10 glass rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110 ${social.color}`}
                  >
                    <IconComponent className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;