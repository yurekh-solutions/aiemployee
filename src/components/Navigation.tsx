import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import Loggo from '../assets/loggo.png'; // 👈 adjust path to your logo file

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = ['Home', 'Demo', 'Pricing', 'Product', 'FAQ'];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/80 backdrop-blur-md shadow-lg' : 'bg-black/40 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo + Text */}
          <div className="flex items-center space-x-3">
            <img
              src={Loggo}
              alt="AI Employee Logo"
              className="h-10 w-auto object-contain"
            />
              {/* <span className="text-lg md:text-2xl font-bold text-orange-400">
                AI EMPLOYEE
              </span> */}
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-white/90 hover:text-orange-400 transition-colors duration-200 font-medium"
              >
                {item}
              </a>
            ))}
          </div>

          {/* CTA (Desktop) */}
          <div className="hidden md:block">
            <button
  onClick={() => {
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
  }}
  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white px-5 py-2 rounded-full flex items-center justify-center gap-2"
>
  <Phone className="w-4 h-4" />
  Get In Touch
</button>

          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black/90 backdrop-blur-md border-t border-white/10 py-4">
          <div className="px-4 space-y-4">
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block text-white/90 hover:text-orange-400 transition-colors duration-200 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white px-5 py-2 rounded-full flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" />
              Get In Touch
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
