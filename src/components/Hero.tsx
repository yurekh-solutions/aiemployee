import React, { useEffect, useState } from "react";
import { Play, MessageCircle } from "lucide-react";
import aiBg from "../assets/ai.webp";
import home from "../assets/home.webp";

// Button component
const Button = ({ children, className, variant = "primary", ...props }) => {
  const baseClasses =
    "relative inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 transform-gpu overflow-hidden focus:outline-none focus:ring-2 focus:ring-offset-2";

  const primaryClasses =
    "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg hover:from-orange-600 hover:to-red-600 hover:scale-105";

  const outlineClasses =
    "text-white border border-white/20 hover:bg-white/10 hover:border-orange-400";

  const variantClasses =
    variant === "primary" ? primaryClasses : outlineClasses;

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
  // Define text with highlight markers
  const texts = [
    "Let your AI Employee Capture Leads by engaging visitors instantly and collecting their details without missing opportunities.",
    "Manage Bookings and respond naturally to customers with confirmations, reminders, and real-time updates.",
    "Convert them into Customers 24/7 by nurturing conversations, offering recommendations, and closing sales automatically.",
  ];

  // Words you want highlighted
  const highlightWords = ["AI Employee", "Capture Leads", "Bookings", "Customers", "24/7"];

  const [index, setIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (charIndex < texts[index].length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + texts[index][charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 40); // typing speed
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCharIndex(0);
        setDisplayText("");
        setIndex((prev) => (prev + 1) % texts.length);
      }, 2000); // pause before next text
      return () => clearTimeout(timeout);
    }
  }, [charIndex, index, texts]);

  // Highlight function
  const getHighlightedText = (text) => {
    const parts = text.split(
      new RegExp(`(${highlightWords.join("|")})`, "gi")
    );
    return parts.map((part, i) =>
      highlightWords.some(
        (word) => word.toLowerCase() === part.toLowerCase()
      ) ? (
        <span
          key={i}
          className="font-semibold bg-gradient-to-r from-orange-400 via-red-500 to-orange-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(255,120,40,0.7)] animate-pulse-slow"
        >
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden font-sans bg-cover bg-center pt-20 md:pt-24"
      style={{ backgroundImage: `url(${aiBg})` }}
    >
      {/* Darker Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/95 to-black/40" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center mt-20">
        <div className="max-w-3xl md:max-w-5xl mx-auto">
          {/* Subtitle with typing + highlights */}
          <p className="text-lg sm:text-xl md:text-3xl lg:text-4xl text-white mb-8 sm:mb-12 leading-relaxed min-h-[90px]">
            {getHighlightedText(displayText)}
            <span className="animate-pulse">|</span>
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-12 sm:mb-16">
            <Button
              className="group w-full sm:w-auto animate-fade-in-up"
              style={{ animationDelay: "0.7s" }}
            >
              <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
              Demo The AI Employee
            </Button>
            <Button
              variant="outline"
              className="group w-full sm:w-auto animate-fade-in-up"
              style={{ animationDelay: "0.9s" }}
            >
              <MessageCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform text-orange-400" />
              Watch How It Works
            </Button>
          </div>

          {/* Stats + Image */}
          <div className="bg-black/40 rounded-[40px] shadow-xl shadow-orange-500/20 p-6 sm:p-10 max-w-5xl mx-auto animate-fade-in-up mb-10">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 mb-8">
              <div className="glass p-4 sm:p-6 rounded-2xl border border-white/20 hover:border-orange-400 transition-all duration-300 group hover:scale-105">
                <div className="text-2xl sm:text-3xl font-bold text-orange-400 mb-1">
                  24/7
                </div>
                <div className="text-muted-foreground text-sm sm:text-base">
                  Always Available
                </div>
              </div>
              <div className="glass p-4 sm:p-6 rounded-2xl border border-white/20 hover:border-orange-400 transition-all duration-300 group hover:scale-105">
                <div className="text-2xl sm:text-3xl font-bold text-orange-400 mb-1">
                  300%
                </div>
                <div className="text-muted-foreground text-sm sm:text-base">
                  Faster Response
                </div>
              </div>
              <div className="glass p-4 sm:p-6 rounded-2xl border border-white/20 hover:border-orange-400 transition-all duration-300 group hover:scale-105">
                <div className="text-2xl sm:text-3xl font-bold text-orange-400 mb-1">
                  85%
                </div>
                <div className="text-muted-foreground text-sm sm:text-base">
                  More Conversions
                </div>
              </div>
            </div>
            {/* Home Image */}
            <div className="flex justify-center">
              <img
                src={home}
                alt="Home Illustration"
                className="rounded-[32px] shadow-lg shadow-orange-500/30 max-w-full sm:max-w-lg md:max-w-4xl object-cover transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce" />
    </section>
  );
};

export default Hero;
