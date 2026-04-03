import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle, Users, Calendar, Phone } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 20, suffix: '+', label: 'Years Experience', icon: Calendar },
  { value: 15, suffix: 'k+', label: 'Projects Completed', icon: CheckCircle },
  { value: 24, suffix: '/7', label: 'Availability', icon: Phone },
  { value: 50, suffix: '+', label: 'Expert Plumbers', icon: Users },
];

const features = [
  'Licensed & Insured Professionals',
  'Upfront Transparent Pricing',
  '100% Satisfaction Guaranteed',
  'Clean & Respectful Service',
];

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    const statsEl = statsRef.current;
    const title = titleRef.current;
    if (!section || !image || !content || !statsEl || !title) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        title.children,
        { y: 40, opacity: 0 },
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

      // Image parallax and reveal
      gsap.fromTo(
        image,
        { x: 80, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: image,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Parallax on scroll
      gsap.to(image.querySelector('img'), {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Content slide in
      gsap.fromTo(
        content.children,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: content,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Stats counter animation
      const statElements = statsEl.querySelectorAll('.stat-value');
      statElements.forEach((el, index) => {
        const target = stats[index].value;
        const obj = { value: 0 };

        gsap.to(obj, {
          value: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statsEl,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.value).toString();
          },
        });
      });

      // Stats cards pop in
      gsap.fromTo(
        statsEl.children,
        { scale: 0.8, opacity: 0, y: 30 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: statsEl,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding bg-gray-50 relative overflow-hidden"
    >
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content Side */}
          <div ref={contentRef} className="order-2 lg:order-1">
            <div ref={titleRef}>
              <span className="inline-block text-gold font-oswald text-sm tracking-widest uppercase mb-4">
                About Us
              </span>
              <h2 className="font-poppins font-bold text-4xl sm:text-5xl text-navy mb-6">
                Why Choose <span className="text-gold">Elite Plumbing</span>
              </h2>
            </div>

            <p className="font-inter text-gray-dark text-lg mb-6">
              For over two decades, Elite Plumbing has been the trusted name in 
              residential and commercial plumbing services. Our team of licensed 
              professionals brings unmatched expertise, cutting-edge technology, 
              and a genuine commitment to customer satisfaction.
            </p>

            <p className="font-inter text-gray-dark mb-8">
              We understand that plumbing issues can be stressful. That is why we 
              have built our reputation on reliability, transparency, and quality 
              workmanship. From routine maintenance to emergency repairs, we treat 
              every job with the same level of dedication and professionalism.
            </p>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 group-hover:bg-gold transition-colors">
                    <CheckCircle className="w-4 h-4 text-gold group-hover:text-navy transition-colors" />
                  </div>
                  <span className="font-inter text-navy text-sm">{feature}</span>
                </div>
              ))}
            </div>

            {/* Stats Grid */}
            <div
              ref={statsRef}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-shadow text-center group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-navy/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-navy transition-colors">
                      <Icon className="w-5 h-5 text-navy group-hover:text-white transition-colors" />
                    </div>
                    <div className="font-poppins font-bold text-2xl text-navy">
                      <span className="stat-value">0</span>
                      <span className="text-gold">{stat.suffix}</span>
                    </div>
                    <div className="font-inter text-gray-dark text-xs mt-1">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image Side */}
          <div ref={imageRef} className="order-1 lg:order-2 relative">
            {/* Blueprint Border Effect */}
            <div className="absolute -inset-4 border-2 border-dashed border-navy-light/30 rounded-2xl animate-pulse" />
            
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <img
                src="/images/about-plumbers.jpg"
                alt="Plumbers at work"
                className="w-full h-auto object-cover"
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-tr from-navy/20 to-transparent" />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-gold rounded-xl p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <div className="font-poppins font-bold text-navy-dark text-lg">
                    100%
                  </div>
                  <div className="font-inter text-navy-dark/70 text-xs">
                    Satisfaction Rate
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
