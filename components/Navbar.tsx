
import React, { useState, useEffect } from 'react';
import { Menu, Search, Phone, Grid, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About us', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Franchise', href: '#franchise' },
    { name: 'Contact us', href: '#contact' },
  ];

  return (
    <nav className={`sticky top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'shadow-md' : ''}`}>
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-lg px-6 py-3 flex items-center justify-between shadow-sm">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex flex-col leading-none border-r border-stone-200 pr-6 mr-6">
              <span className="text-[#A35D31] font-bold text-2xl font-serif tracking-tight">PURE</span>
              <span className="text-[#A35D31] text-[10px] font-bold tracking-[0.2em]">HOME FOODS</span>
            </div>
          </div>

          {/* Links */}
          <div className="hidden lg:flex items-center flex-1 justify-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-stone-600 hover:text-[#A35D31] text-sm font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button className="text-stone-600 hover:text-[#A35D31]">
              <Search size={18} />
            </button>
          </div>

          {/* Right Info */}
          <div className="flex items-center space-x-3">
            <div className="hidden sm:flex items-center bg-stone-50 rounded-full pl-1 pr-4 py-1 border border-stone-100">
              <div className="bg-[#4D2413] p-1.5 rounded-full text-white mr-3">
                <Phone size={16} fill="currentColor" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-stone-400 text-[10px] font-medium uppercase tracking-wider">For Franchise</span>
                <span className="text-[#4D2413] font-bold text-sm">+91 9121310000</span>
              </div>
            </div>
            <button className="bg-[#4D2413] p-2.5 rounded-full text-white hover:bg-[#3d1c0f] transition-colors">
              <Grid size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
