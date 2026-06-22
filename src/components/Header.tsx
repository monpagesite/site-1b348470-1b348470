import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'হোম', href: '#hero' },
    { label: 'সম্পত্তি', href: '#properties' },
    { label: 'সেবা', href: '#services' },
    { label: 'প্রক্রিয়া', href: '#process' },
    { label: 'মতামত', href: '#testimonials' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg py-4' : 'bg-Background py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2" onClick={(e) => handleNavClick(e, '#hero')}>
            <div className="w-10 h-10 bg-Primary rounded-lg flex items-center justify-center">
              <span className="text-Accent text-xl font-heading font-semibold">স</span>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-semibold text-lg text-Primary leading-tight">
                স্বপ্নের বাড়ি
              </span>
              <span className="text-xs text-Text-muted leading-tight">রিয়েল এস্টেট</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-Text hover:text-Primary transition-colors duration-200 font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <a
            href="tel:+8801XXXXXXXX"
            className="hidden lg:flex items-center gap-2 bg-Accent hover:bg-Accent/90 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg"
          >
            <Phone className="w-4 h-4" />
            <span>যোগাযোগ করুন</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-Primary hover:bg-Primary/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-Border">
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-Text hover:text-Primary transition-colors duration-200 font-medium py-2"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:+8801XXXXXXXX"
                className="flex items-center justify-center gap-2 bg-Accent hover:bg-Accent/90 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 mt-2"
              >
                <Phone className="w-4 h-4" />
                <span>যোগাযোগ করুন</span>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
