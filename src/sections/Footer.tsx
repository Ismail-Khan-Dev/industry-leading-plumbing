import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';

const footerLinks = {
  services: [
    { label: 'Emergency Repairs', href: '#services' },
    { label: 'Drain Cleaning', href: '#services' },
    { label: 'Water Heaters', href: '#services' },
    { label: 'Pipe Installation', href: '#services' },
    { label: 'Leak Detection', href: '#services' },
  ],
  company: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Process', href: '#process' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ],
  support: [
    { label: 'FAQs', href: '#' },
    { label: 'Warranty Info', href: '#' },
    { label: 'Service Areas', href: '#' },
    { label: 'Careers', href: '#' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    if (href === '#') return;
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-navy-dark text-white">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gold rounded-lg flex items-center justify-center">
                <span className="text-navy-dark font-poppins font-bold text-xl">E</span>
              </div>
              <div>
                <span className="font-poppins font-bold text-xl">Elite</span>
                <span className="font-poppins font-light text-xl">Plumbing</span>
              </div>
            </div>
            <p className="font-inter text-white/70 text-sm mb-6 max-w-sm">
              Professional plumbing services you can trust. Licensed, insured, 
              and committed to excellence for over 20 years.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a
                href="tel:+15551234567"
                className="flex items-center gap-3 text-white/70 hover:text-gold transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="font-inter text-sm">(555) 123-4567</span>
              </a>
              <a
                href="mailto:info@eliteplumbing.com"
                className="flex items-center gap-3 text-white/70 hover:text-gold transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span className="font-inter text-sm">info@eliteplumbing.com</span>
              </a>
              <div className="flex items-center gap-3 text-white/70">
                <MapPin className="w-4 h-4" />
                <span className="font-inter text-sm">123 Main Street, Your City, ST 12345</span>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-poppins font-semibold text-sm uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="font-inter text-white/70 text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-poppins font-semibold text-sm uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="font-inter text-white/70 text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="font-poppins font-semibold text-sm uppercase tracking-wider mb-4">
              Support
            </h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="font-inter text-white/70 text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="font-inter text-white/50 text-sm text-center sm:text-left">
              © {new Date().getFullYear()} Elite Plumbing Services. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:bg-gold hover:text-navy-dark transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-white/50 hover:text-gold transition-colors"
              aria-label="Back to top"
            >
              <span className="font-inter text-sm">Back to top</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
