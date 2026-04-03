import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowUp, ShieldCheck, Award, Clock } from 'lucide-react';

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
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'Accessibility', href: '#' },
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
    <footer className="relative bg-navy-dark text-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold via-white/20 to-gold opacity-30" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-gold/5 rounded-full blur-[100px]" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary-light/10 rounded-full blur-[100px]" />

      {/* Main Footer Container */}
      <div className="container-custom relative z-10 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand & Mission Column */}
          <div className="lg:col-span-4 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-gold to-gold-dark rounded-xl flex items-center justify-center shadow-lg shadow-gold/20 ring-1 ring-white/20">
                <span className="text-navy-dark font-poppins font-bold text-2xl">E</span>
              </div>
              <div className="flex flex-col">
                <span className="font-poppins font-bold text-2xl tracking-tight">Elite<span className="text-gold">Plumbing</span></span>
                <span className="font-inter text-white/40 text-[10px] uppercase tracking-[0.2em] font-medium">Industry Leading Service</span>
              </div>
            </div>
            
            <p className="font-inter text-white/60 text-base leading-relaxed max-w-sm">
              Providing premium plumbing solutions for sophisticated homeowners and businesses. 
              Our commitment to technical excellence and 5-star service has made us the region's 
              most trusted plumbing partner for over two decades.
            </p>

            {/* Certification Badges */}
            <div className="flex items-center gap-6 pt-2">
              <div className="flex flex-col items-center gap-1 group">
                <ShieldCheck className="w-6 h-6 text-gold opacity-60 group-hover:opacity-100 transition-opacity" />
                <span className="text-[10px] text-white/40 group-hover:text-white/60 transition-colors uppercase font-bold tracking-widest">Licensed</span>
              </div>
              <div className="flex flex-col items-center gap-1 group">
                <Award className="w-6 h-6 text-gold opacity-60 group-hover:opacity-100 transition-opacity" />
                <span className="text-[10px] text-white/40 group-hover:text-white/60 transition-colors uppercase font-bold tracking-widest">Master</span>
              </div>
              <div className="flex flex-col items-center gap-1 group">
                <Clock className="w-6 h-6 text-gold opacity-60 group-hover:opacity-100 transition-opacity" />
                <span className="text-[10px] text-white/40 group-hover:text-white/60 transition-colors uppercase font-bold tracking-widest">24/7 Service</span>
              </div>
            </div>
          </div>

          {/* Quick Links Group */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-8">
            {/* Services Links */}
            <div className="space-y-6">
              <h4 className="font-poppins font-bold text-sm uppercase tracking-widest text-gold/80 border-l-2 border-gold pl-3">
                Strategic Services
              </h4>
              <ul className="space-y-4">
                {footerLinks.services.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="font-inter text-white/50 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 bg-gold/20 rounded-full group-hover:bg-gold transition-colors" />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div className="space-y-6">
              <h4 className="font-poppins font-bold text-sm uppercase tracking-widest text-gold/80 border-l-2 border-gold pl-3">
                Corporate
              </h4>
              <ul className="space-y-4">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="font-inter text-white/50 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 bg-gold/20 rounded-full group-hover:bg-gold transition-colors" />
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact & Support Column */}
          <div className="lg:col-span-3 space-y-8">
            <div className="space-y-6">
              <h4 className="font-poppins font-bold text-sm uppercase tracking-widest text-gold/80 border-l-2 border-gold pl-3">
                Connect With Us
              </h4>
              <div className="space-y-5">
                <a
                  href="tel:+15551234567"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <Phone className="w-4 h-4 text-gold" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Call Anytime</span>
                    <span className="font-inter text-sm text-white/80 group-hover:text-white transition-colors">(555) 123-4567</span>
                  </div>
                </a>
                
                <a
                  href="mailto:info@eliteplumbing.com"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <Mail className="w-4 h-4 text-gold" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Email Us</span>
                    <span className="font-inter text-sm text-white/80 group-hover:text-white transition-colors">info@eliteplumbing.com</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-gold" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white/40 uppercase font-bold tracking-widest">Base of Operations</span>
                    <span className="font-inter text-sm text-white/60">New York, NY 10001</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40 hover:bg-gold hover:text-navy-dark hover:-translate-y-1 transition-all duration-300 ring-1 ring-white/10"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Glassmorphic Bottom Bar */}
      <div className="relative border-t border-white/5 bg-navy/30 backdrop-blur-md">
        <div className="container-custom py-8">
          <div className="flex flex-col lg:row items-center justify-between gap-8 lg:flex-row">
            {/* Copyright & Legal */}
            <div className="flex flex-col items-center lg:items-start gap-4">
              <p className="font-inter text-white/30 text-xs">
                © {new Date().getFullYear()} Elite Plumbing Services. All rights reserved. Professionalism Guaranteed.
              </p>
              <div className="flex items-center gap-6">
                {footerLinks.legal.map((link, index) => (
                  <a key={index} href={link.href} className="text-[10px] text-white/20 hover:text-gold uppercase tracking-widest font-bold transition-colors">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Designer Credit & Back to Top */}
            <div className="flex flex-col items-center lg:items-end gap-4">
              <button
                onClick={scrollToTop}
                className="group flex items-center gap-3 bg-white/5 hover:bg-gold/20 px-6 py-3 rounded-full transition-all duration-300 ring-1 ring-white/10"
              >
                <span className="font-inter text-xs text-white/50 group-hover:text-white uppercase tracking-widest font-bold">Top of Page</span>
                <div className="w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold transition-colors">
                  <ArrowUp className="w-3 h-3 text-gold group-hover:text-navy-dark" />
                </div>
              </button>
              <p className="text-[10px] text-white/20 uppercase tracking-[0.3em] font-medium">
                Engineered for <span className="text-white/40">Performance</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
