import React from 'react';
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

// Assuming you have a Button component from Shadcn/ui
const Button = ({ children, className, variant = 'default', ...props }) => {
  const baseClasses = "font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-400";
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
    ghost: "hover:bg-accent hover:text-accent-foreground",
  };
  return (
    <button className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const Footer = () => {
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
    <footer className="bg-gradient-to-b from-background to-secondary/20">
      {/* CTA Section */}
      <div className="py-20 border-b border-border/20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-8">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium gradient-text">Don't Wait Until You're Playing Catch-Up</span>
            </div>
            
            <h2 className="text-3xl md:text-2xl font-medium mb-6">
              The Future of Business Growth Isn't About{' '}
              <span className="gradient-text">Hiring More People</span>—It's About{' '}
              <span className="text-foreground">Deploying Smarter, Automated Systems</span> That Work 24/7.
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Big businesses already have these tools. We've made it affordable and simple for small businesses too.
              Every call you miss, every slow reply, every uncollected review — that's business lost.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button className="btn-primary flex items-center justify-center">
                <Play className="w-4 h-4 mr-2" />
                Demo The AI Employee
              </Button>
              <Button variant="outline" className="btn-secondary flex items-center justify-center">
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
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-medium gradient-text">AI EMPLOYEE</span>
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
                    +91 99306 70707
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <a href="mailto:support@info.aiemployee.in" className="hover:text-primary transition-colors">
                    yurekhsolutions@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground">https://yurekh.com</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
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
            <div>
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
            <div>
              <h3 className="font-bold text-lg mb-6">Support</h3>
              <div className="space-y-4">
                <Button variant="outline" className="btn-ghost w-full flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Live Chat
                </Button>
                <div className="p-4 glass rounded-xl">
                  <p className="text-sm text-muted-foreground mb-2">
                    Have a question? Text us here.
                  </p>
                  <Button className="btn-primary w-full text-sm flex items-center justify-center">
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
            <div className="text-slate-400 text-sm">
              © 2025 SpeedLead Consulting LLP <span className="text-orange-500">Developed by YUREKH SOLUTIONS</span> - All Rights Reserved
            </div>

            <div className="flex gap-6 text-sm">
              <a href="#privacy" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-muted-foreground hover:text-primary transition-colors">
                Terms & Conditions
              </a>
            </div>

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
