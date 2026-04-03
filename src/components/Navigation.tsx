import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
            : 'bg-transparent py-5'
        )}
      >
        <div className="container-custom flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 group"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="w-10 h-10 bg-navy rounded-lg flex items-center justify-center group-hover:bg-gold transition-colors duration-300">
              <span className="text-white font-poppins font-bold text-xl">E</span>
            </div>
            <div className="hidden sm:block">
              <span
                className={cn(
                  'font-poppins font-bold text-xl transition-colors duration-300',
                  isScrolled ? 'text-navy' : 'text-white'
                )}
              >
                Elite
              </span>
              <span
                className={cn(
                  'font-poppins font-light text-xl transition-colors duration-300',
                  isScrolled ? 'text-navy' : 'text-white'
                )}
              >
                Plumbing
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className={cn(
                  'font-inter text-sm font-medium underline-animate transition-colors duration-300',
                  isScrolled ? 'text-navy' : 'text-white'
                )}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+15551234567"
              className={cn(
                'flex items-center gap-2 font-inter text-sm font-medium transition-colors duration-300',
                isScrolled ? 'text-navy' : 'text-white'
              )}
            >
              <Phone className="w-4 h-4" />
              <span>(555) 123-4567</span>
            </a>
            <button
              onClick={() => scrollToSection('#contact')}
              className="bg-gold text-navy-dark px-5 py-2.5 rounded-lg font-poppins font-semibold text-sm hover:bg-gold-light transition-colors duration-300"
            >
              Get Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className={cn('w-6 h-6', isScrolled ? 'text-navy' : 'text-white')} />
            ) : (
              <Menu className={cn('w-6 h-6', isScrolled ? 'text-navy' : 'text-white')} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 lg:hidden transition-all duration-500',
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        )}
      >
        <div
          className="absolute inset-0 bg-navy/95 backdrop-blur-md"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div
          className={cn(
            'absolute top-20 left-4 right-4 bg-white rounded-2xl p-6 shadow-elevated transition-all duration-500',
            isMobileMenuOpen
              ? 'translate-y-0 opacity-100'
              : '-translate-y-4 opacity-0'
          )}
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-navy font-poppins font-medium text-lg py-2 text-left hover:text-gold transition-colors"
              >
                {link.label}
              </button>
            ))}
            <hr className="border-gray-light my-2" />
            <a
              href="tel:+15551234567"
              className="flex items-center gap-2 text-navy font-inter font-medium"
            >
              <Phone className="w-5 h-5 text-gold" />
              <span>(555) 123-4567</span>
            </a>
            <button
              onClick={() => scrollToSection('#contact')}
              className="bg-gold text-navy-dark px-5 py-3 rounded-lg font-poppins font-semibold text-center hover:bg-gold-light transition-colors"
            >
              Get Free Quote
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
