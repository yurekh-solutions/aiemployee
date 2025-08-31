import React from 'react';
import { Play, MessageCircle } from 'lucide-react';
import aiBg from '../assets/ai.webp';

// Button component
const Button = ({ children, className, variant = 'primary', ...props }) => {
  const baseClasses =
    'relative inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 transform-gpu overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const primaryClasses =
    'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg hover:from-orange-600 hover:to-red-600 hover:scale-105';
  
  const outlineClasses =
    'text-white border border-white/20 hover:bg-white/10 hover:border-orange-400';

  const variantClasses = variant === 'primary' ? primaryClasses : outlineClasses;

  return (
    <button
      className={`${baseClasses} ${variantClasses} px-6 py-2 md:px-8 md:py-3 text-sm md:text-base group ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const Hero = () => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden font-sans bg-cover bg-center pt-20 md:pt-24"
      style={{ backgroundImage: `url(${aiBg})` }}
    >
      {/* Darker Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/95 to-black/40" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-3xl md:max-w-5xl mx-auto">
          
          {/* Subtitle */}
          <p
            className="text-lg sm:text-xl md:text-3xl lg:text-4xl text-white mb-8 sm:mb-12 leading-relaxed animate-fade-in-up"
            style={{ animationDelay: '0.5s' }}
          >
            Let your AI Employee{' '}
            <span className="gradient-text font-semibold text-orange-400">Capture Leads</span>,{' '}
            <span className="gradient-text font-semibold text-orange-400">Manage Bookings</span>, and respond naturally to client
            inquiries &{' '} <br />
            <span className="gradient-text font-semibold text-orange-400 ">Convert them into Customers!</span>{' '}
            24/7.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-12 sm:mb-16">
            <Button
              className="group w-full sm:w-auto animate-fade-in-up"
              style={{ animationDelay: '0.7s' }}
            >
              <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Demo The AI Employee
            </Button>
            <Button
              variant="outline"
              className="group w-full sm:w-auto animate-fade-in-up"
              style={{ animationDelay: '0.9s' }}
            >
              <MessageCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform text-orange-400" />
              Watch How It Works
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 max-w-xl md:max-w-3xl mx-auto">
            <div
              className="glass p-4 sm:p-6 rounded-2xl border border-white/20 hover:border-orange-400 transition-all duration-300 group hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: '1.1s' }}
            >
              <div className="text-2xl sm:text-3xl font-bold text-orange-400 mb-1">24/7</div>
              <div className="text-muted-foreground text-sm sm:text-base">Always Available</div>
            </div>
            <div
              className="glass p-4 sm:p-6 rounded-2xl border border-white/20 hover:border-orange-400 transition-all duration-300 group hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: '1.3s' }}
            >
              <div className="text-2xl sm:text-3xl font-bold text-orange-400 mb-1">300%</div>
              <div className="text-muted-foreground text-sm sm:text-base">Faster Response</div>
            </div>
            <div
              className="glass p-4 sm:p-6 rounded-2xl border border-white/20 hover:border-orange-400 transition-all duration-300 group hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: '1.5s' }}
            >
              <div className="text-2xl sm:text-3xl font-bold text-orange-400 mb-1">85%</div>
              <div className="text-muted-foreground text-sm sm:text-base">More Conversions</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      </div>
    </section>
  );
};

export default Hero;
