import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, MapPin, Wrench, CreditCard } from 'lucide-react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Book Online',
    description: 'Schedule your service through our easy online booking system or call us directly. Choose a time that works for you.',
    icon: Calendar,
  },
  {
    number: '02',
    title: 'We Arrive',
    description: 'Our licensed plumber arrives on time, in uniform, with a fully stocked van ready to handle your plumbing needs.',
    icon: MapPin,
  },
  {
    number: '03',
    title: 'Expert Fix',
    description: 'We diagnose the issue, explain the solution, and complete the repair with quality parts and workmanship.',
    icon: Wrench,
  },
  {
    number: '04',
    title: 'Easy Payment',
    description: 'Review the work, approve the job, and pay securely. We offer multiple payment options for your convenience.',
    icon: CreditCard,
  },
];

export const Process: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const pipelineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const pipeline = pipelineRef.current;
    const stepsEl = stepsRef.current;
    if (!section || !title || !pipeline || !stepsEl) return;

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

      // Pipeline fill animation
      const pipelineFill = pipeline.querySelector('.pipeline-fill');
      if (pipelineFill) {
        gsap.fromTo(
          pipelineFill,
          { height: '0%' },
          {
            height: '100%',
            ease: 'none',
            scrollTrigger: {
              trigger: stepsEl,
              start: 'top 70%',
              end: 'bottom 50%',
              scrub: true,
            },
          }
        );
      }

      // Steps animation
      const stepElements = stepsEl.querySelectorAll('.process-step');
      stepElements.forEach((step, index) => {
        const isEven = index % 2 === 0;
        const iconRing = step.querySelector('.icon-ring');

        gsap.fromTo(
          step,
          { x: isEven ? -50 : 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        // Icon ring rotation
        if (iconRing) {
          gsap.fromTo(
            iconRing,
            { rotation: -180, scale: 0.5 },
            {
              rotation: 0,
              scale: 1,
              duration: 0.8,
              ease: 'back.out(1.7)',
              scrollTrigger: {
                trigger: step,
                start: 'top 75%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="section-padding bg-navy relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-20">
          <span className="inline-block text-gold font-oswald text-sm tracking-widest uppercase mb-4">
            How It Works
          </span>
          <h2 className="font-poppins font-bold text-4xl sm:text-5xl text-white mb-4">
            Our Process
          </h2>
          <p className="font-inter text-white/70 text-lg max-w-2xl mx-auto">
            Simple, transparent, and hassle-free. From booking to completion, 
            we have perfected the plumbing service experience.
          </p>
        </div>

        {/* Process Steps */}
        <div ref={stepsRef} className="relative max-w-4xl mx-auto">
          {/* Central Pipeline */}
          <div
            ref={pipelineRef}
            className="absolute left-1/2 top-0 bottom-0 w-1 bg-white/10 -translate-x-1/2 hidden md:block"
          >
            <div className="pipeline-fill absolute top-0 left-0 right-0 bg-gradient-to-b from-gold to-gold-light" />
          </div>

          {/* Steps */}
          <div className="space-y-12 md:space-y-0">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={cn(
                    'process-step relative md:grid md:grid-cols-2 md:gap-8 md:items-center',
                    index !== steps.length - 1 && 'md:pb-16'
                  )}
                >
                  {/* Content */}
                  <div
                    className={cn(
                      'mb-6 md:mb-0',
                      isEven ? 'md:text-right md:pr-12' : 'md:col-start-2 md:pl-12'
                    )}
                  >
                    <div
                      className={cn(
                        'inline-flex items-center gap-3 mb-3',
                        !isEven && 'md:flex-row-reverse'
                      )}
                    >
                      <span className="font-oswald text-gold text-sm tracking-wider">
                        STEP {step.number}
                      </span>
                    </div>
                    <h3 className="font-poppins font-bold text-2xl text-white mb-3">
                      {step.title}
                    </h3>
                    <p className="font-inter text-white/70">
                      {step.description}
                    </p>
                  </div>

                  {/* Icon Node */}
                  <div
                    className={cn(
                      'hidden md:flex absolute left-1/2 top-0 -translate-x-1/2',
                      isEven ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1'
                    )}
                  >
                    <div className="icon-ring relative w-16 h-16 rounded-full bg-navy border-4 border-gold flex items-center justify-center z-10 shadow-lg shadow-gold/20">
                      <Icon className="w-7 h-7 text-gold" />
                      
                      {/* Pulse Effect */}
                      <div className="absolute inset-0 rounded-full border-2 border-gold animate-ping opacity-30" />
                    </div>
                  </div>

                  {/* Mobile Icon */}
                  <div className="md:hidden flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-gold" />
                    </div>
                    <span className="font-oswald text-gold text-sm tracking-wider">
                      STEP {step.number}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
