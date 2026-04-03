import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, ArrowRight, Shield, Clock, Award } from 'lucide-react';
import { MagneticButton } from '@/components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;
    const badges = badgesRef.current;
    const overlay = overlayRef.current;

    if (!section || !image || !content || !headline || !subheadline || !cta || !badges || !overlay) return;

    const ctx = gsap.context(() => {
      // Initial states
      gsap.set(image, { scale: 1.2, opacity: 0 });
      gsap.set(overlay, { opacity: 1 });
      gsap.set(headline.children, { y: 80, opacity: 0, rotateX: -40 });
      gsap.set(subheadline, { y: 40, opacity: 0 });
      gsap.set(cta.children, { y: 30, opacity: 0, scale: 0.9 });
      gsap.set(badges.children, { y: 20, opacity: 0 });

      // Entrance timeline
      const tl = gsap.timeline({ delay: 0.3 });

      tl.to(image, {
        scale: 1,
        opacity: 1,
        duration: 1.5,
        ease: 'power2.out',
      })
        .to(overlay, {
          opacity: 0.6,
          duration: 1,
          ease: 'power2.out',
        }, '-=1')
        .to(headline.children, {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.05,
          ease: 'power3.out',
        }, '-=0.5')
        .to(subheadline, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
        }, '-=0.4')
        .to(cta.children, {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'back.out(1.7)',
        }, '-=0.3')
        .to(badges.children, {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: 'power3.out',
        }, '-=0.2');

      // Scroll parallax
      gsap.to(image, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Content fade on scroll
      gsap.to(content, {
        y: -50,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'center center',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const headlineWords = 'Expert Plumbing'.split(' ');
  const headlineWords2 = 'Services'.split(' ');

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center"
    >
      {/* Background Image */}
      <div
        ref={imageRef}
        className="absolute inset-0 w-full h-full"
        style={{ willChange: 'transform' }}
      >
        <img
          src="/images/hero-plumbers.jpg"
          alt="Professional plumbers"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-transparent"
      />

      {/* Content */}
      <div className="container-custom relative z-10 pt-24">
        <div ref={contentRef} className="max-w-2xl">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 bg-gold/20 backdrop-blur-sm border border-gold/30 rounded-full px-4 py-2 mb-6">
            <Clock className="w-4 h-4 text-gold" />
            <span className="text-gold font-inter text-sm font-medium">
              24/7 Emergency Service Available
            </span>
          </div>

          {/* Headline */}
          <h1
            ref={headlineRef}
            className="font-poppins font-bold text-5xl sm:text-6xl lg:text-7xl text-white leading-tight mb-6"
            style={{ perspective: '1000px' }}
          >
            <span className="block overflow-hidden">
              {headlineWords.map((word, i) => (
                <span key={i} className="inline-block mr-4">
                  {word}
                </span>
              ))}
            </span>
            <span className="block overflow-hidden text-gold">
              {headlineWords2.map((word, i) => (
                <span key={i} className="inline-block mr-4">
                  {word}
                </span>
              ))}
            </span>
          </h1>

          {/* Subheadline */}
          <p
            ref={subheadlineRef}
            className="font-inter text-lg sm:text-xl text-white/90 mb-8 max-w-xl"
          >
            Fast, reliable, and professional solutions for your home and business. 
            Licensed experts with over 20 years of experience.
          </p>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="flex flex-wrap gap-4 mb-10">
            <MagneticButton
              variant="gold"
              size="lg"
              href="#contact"
              className="group"
            >
              Get a Free Quote
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </MagneticButton>
            <MagneticButton
              variant="outline"
              size="lg"
              href="tel:+15551234567"
              className="border-white text-white hover:bg-white hover:text-navy"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </MagneticButton>
          </div>

          {/* Trust Badges */}
          <div ref={badgesRef} className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2 text-white/80">
              <Shield className="w-5 h-5 text-gold" />
              <span className="font-inter text-sm">Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <Award className="w-5 h-5 text-gold" />
              <span className="font-inter text-sm">20+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <Clock className="w-5 h-5 text-gold" />
              <span className="font-inter text-sm">Same-Day Service</span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10" />
    </section>
  );
};
