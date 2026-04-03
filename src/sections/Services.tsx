import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertTriangle, Droplets, Flame, Wrench, Search, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 1,
    title: 'Emergency Repairs',
    subtitle: '24/7 Available',
    description: 'Burst pipes, severe leaks, or flooding? Our emergency team responds within 60 minutes, any time of day or night.',
    icon: AlertTriangle,
    image: '/images/service-emergency.jpg',
    features: ['60-min response time', 'Fully equipped vans', 'Temporary fixes available'],
  },
  {
    id: 2,
    title: 'Drain Cleaning',
    subtitle: 'Clear Flow Guaranteed',
    description: 'From minor clogs to major blockages, we use advanced hydro-jetting and camera inspection to clear your drains completely.',
    icon: Droplets,
    image: '/images/service-drain.jpg',
    features: ['Hydro-jetting technology', 'Camera inspection', 'Preventive maintenance'],
  },
  {
    id: 3,
    title: 'Water Heater Services',
    subtitle: 'Hot Water Solutions',
    description: 'Installation, repair, and maintenance of all water heater types including tankless systems and heat pumps.',
    icon: Flame,
    image: '/images/service-heater.jpg',
    features: ['Tank & tankless systems', 'Energy-efficient options', 'Same-day installation'],
  },
  {
    id: 4,
    title: 'Pipe Installation',
    subtitle: 'Quality Craftsmanship',
    description: 'Professional pipe installation and replacement using premium materials that last. Copper, PEX, and PVC expertise.',
    icon: Wrench,
    image: '/images/service-pipe.jpg',
    features: ['Copper & PEX piping', 'Code compliant', '25-year warranty'],
  },
  {
    id: 5,
    title: 'Leak Detection',
    subtitle: 'Precision Technology',
    description: 'State-of-the-art acoustic and thermal imaging to locate hidden leaks without destructive exploration.',
    icon: Search,
    image: '/images/service-leak.jpg',
    features: ['Non-invasive detection', 'Thermal imaging', 'Accurate location'],
  },
];

export const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const cards = cardsRef.current;
    if (!section || !title || !cards) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        title.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards stagger animation
      const cardElements = cards.querySelectorAll('.service-card');
      gsap.fromTo(
        cardElements,
        { y: 60, opacity: 0, rotateY: -15 },
        {
          y: 0,
          opacity: 1,
          rotateY: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cards,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="section-padding bg-white relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-navy rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <span className="inline-block text-gold font-oswald text-sm tracking-widest uppercase mb-4">
            What We Offer
          </span>
          <h2 className="font-poppins font-bold text-4xl sm:text-5xl text-navy mb-4">
            Our Services
          </h2>
          <p className="font-inter text-gray-dark text-lg max-w-2xl mx-auto">
            Comprehensive plumbing solutions delivered with precision, professionalism, 
            and a commitment to excellence.
          </p>
        </div>

        {/* Service Cards - Desktop Accordion */}
        <div
          ref={cardsRef}
          className="hidden lg:flex gap-4 h-[500px]"
        >
          {services.map((service) => {
            const Icon = service.icon;
            const isActive = activeCard === service.id;

            return (
              <div
                key={service.id}
                className={cn(
                  'service-card relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ease-out',
                  isActive ? 'flex-[3]' : 'flex-1'
                )}
                onMouseEnter={() => setActiveCard(service.id)}
                onMouseLeave={() => setActiveCard(null)}
                style={{ perspective: '1000px' }}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className={cn(
                      'w-full h-full object-cover transition-transform duration-700',
                      isActive ? 'scale-110' : 'scale-100'
                    )}
                  />
                  <div
                    className={cn(
                      'absolute inset-0 transition-opacity duration-500',
                      isActive
                        ? 'bg-gradient-to-t from-navy via-navy/80 to-transparent'
                        : 'bg-gradient-to-t from-navy/90 to-navy/60'
                    )}
                  />
                </div>

                {/* Content */}
                <div className="relative h-full p-6 flex flex-col justify-end">
                  {/* Icon */}
                  <div
                    className={cn(
                      'w-12 h-12 rounded-xl bg-gold/20 backdrop-blur-sm flex items-center justify-center mb-4 transition-all duration-500',
                      isActive ? 'bg-gold' : ''
                    )}
                  >
                    <Icon
                      className={cn(
                        'w-6 h-6 transition-colors duration-500',
                        isActive ? 'text-navy' : 'text-gold'
                      )}
                    />
                  </div>

                  {/* Title - Vertical when collapsed */}
                  <h3
                    className={cn(
                      'font-poppins font-bold text-white transition-all duration-500',
                      isActive
                        ? 'text-2xl mb-2'
                        : 'text-lg writing-mode-vertical transform rotate-180 whitespace-nowrap'
                    )}
                    style={
                      !isActive
                        ? { writingMode: 'vertical-rl', textOrientation: 'mixed' }
                        : undefined
                    }
                  >
                    {service.title}
                  </h3>

                  {/* Expanded Content */}
                  <div
                    className={cn(
                      'overflow-hidden transition-all duration-500',
                      isActive ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                    )}
                  >
                    <p className="text-gold font-oswald text-sm uppercase tracking-wider mb-3">
                      {service.subtitle}
                    </p>
                    <p className="font-inter text-white/80 text-sm mb-4 line-clamp-2">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-4">
                      {service.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-2 text-white/70 text-sm"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <button className="inline-flex items-center gap-2 text-gold font-poppins font-semibold text-sm group">
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Service Cards - Mobile/Tablet Grid */}
        <div className="lg:hidden grid sm:grid-cols-2 gap-6">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className="service-card group relative rounded-2xl overflow-hidden bg-navy"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-gold" />
                    </div>
                    <span className="text-gold font-oswald text-xs uppercase tracking-wider">
                      {service.subtitle}
                    </span>
                  </div>
                  <h3 className="font-poppins font-bold text-xl text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="font-inter text-white/70 text-sm mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-1.5">
                    {service.features.slice(0, 2).map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-center gap-2 text-white/60 text-xs"
                      >
                        <div className="w-1 h-1 rounded-full bg-gold" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
