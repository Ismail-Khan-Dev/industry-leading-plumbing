import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, AlertCircle, Clock, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const EmergencyCTA: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-gradient-to-r from-navy via-navy-dark to-navy relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-gold/10 rounded-full blur-3xl -translate-y-1/2 animate-pulse" />
        <div className="absolute top-1/2 right-1/4 w-48 h-48 bg-gold/5 rounded-full blur-3xl -translate-y-1/2" 
          style={{ animation: 'pulse 3s ease-in-out infinite 1s' }} 
        />
      </div>

      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)`,
        }} />
      </div>

      <div className="container-custom relative z-10">
        <div ref={contentRef} className="text-center max-w-3xl mx-auto">
          {/* Emergency Badge */}
          <div className="inline-flex items-center gap-2 bg-red-500/20 border border-red-500/30 rounded-full px-4 py-2 mb-6">
            <AlertCircle className="w-4 h-4 text-red-400" />
            <span className="text-red-400 font-inter text-sm font-medium">
              24/7 Emergency Service
            </span>
          </div>

          <h2 className="font-poppins font-bold text-4xl sm:text-5xl text-white mb-4">
            Plumbing Emergency?
          </h2>
          <p className="font-inter text-white/80 text-lg mb-8">
            Do not wait. Our emergency response team is standing by to help you 
            right now. We typically arrive within 60 minutes.
          </p>

          {/* Phone Number */}
          <a
            href="tel:+15551234567"
            className="inline-flex items-center gap-4 bg-gold hover:bg-gold-light rounded-2xl px-8 py-5 transition-colors group mb-8"
          >
            <div className="w-14 h-14 rounded-full bg-navy flex items-center justify-center group-hover:scale-110 transition-transform">
              <Phone className="w-6 h-6 text-gold" />
            </div>
            <div className="text-left">
              <div className="font-oswald text-navy-dark text-sm uppercase tracking-wider">
                Call Now
              </div>
              <div className="font-poppins font-bold text-navy-dark text-3xl">
                (555) 123-4567
              </div>
            </div>
          </a>

          {/* Features */}
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2 text-white/70">
              <Clock className="w-5 h-5 text-gold" />
              <span className="font-inter text-sm">60-min Response</span>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <MapPin className="w-5 h-5 text-gold" />
              <span className="font-inter text-sm">Local Technicians</span>
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <AlertCircle className="w-5 h-5 text-gold" />
              <span className="font-inter text-sm">No Extra After-Hours Fees</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
