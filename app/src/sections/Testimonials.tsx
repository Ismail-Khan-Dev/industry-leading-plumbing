import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: 'John Davidson',
    role: 'Homeowner',
    image: '/images/testimonial-1.jpg',
    rating: 5,
    text: 'Elite Plumbing saved us during a major leak on a Sunday night. Their team arrived within 45 minutes and had everything fixed before midnight. Professional, courteous, and fairly priced. I cannot recommend them enough!',
  },
  {
    id: 2,
    name: 'Sarah Mitchell',
    role: 'Business Owner',
    image: '/images/testimonial-2.jpg',
    rating: 5,
    text: 'We have used Elite Plumbing for our restaurant chain for three years now. Their commercial expertise is unmatched. They understand the urgency of keeping our business running and always deliver exceptional service.',
  },
  {
    id: 3,
    name: 'Michael Rodriguez',
    role: 'Property Manager',
    image: '/images/testimonial-3.jpg',
    rating: 5,
    text: 'Managing 50+ properties means I need a plumbing company I can trust. Elite Plumbing has been our go-to for five years. Their response time, quality of work, and transparent pricing make them invaluable partners.',
  },
];

export const Testimonials: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const carousel = carouselRef.current;
    if (!section || !title || !carousel) return;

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

      // Carousel reveal
      gsap.fromTo(
        carousel,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: carousel,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const goToSlide = (index: number) => {
    if (isAnimating || index === activeIndex) return;
    setIsAnimating(true);
    setActiveIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const nextSlide = () => {
    goToSlide((activeIndex + 1) % testimonials.length);
  };

  const prevSlide = () => {
    goToSlide((activeIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="section-padding bg-white relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gray-50 -skew-x-12 translate-x-1/4" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <span className="inline-block text-gold font-oswald text-sm tracking-widest uppercase mb-4">
            Testimonials
          </span>
          <h2 className="font-poppins font-bold text-4xl sm:text-5xl text-navy mb-4">
            What Our Clients Say
          </h2>
          <p className="font-inter text-gray-dark text-lg max-w-2xl mx-auto">
            Do not just take our word for it. Here is what homeowners and 
            businesses say about working with Elite Plumbing.
          </p>
        </div>

        {/* Carousel */}
        <div ref={carouselRef} className="relative max-w-4xl mx-auto">
          {/* Main Card */}
          <div className="relative bg-white rounded-3xl shadow-elevated overflow-hidden">
            {/* Quote Icon */}
            <div className="absolute top-6 right-6 w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center">
              <Quote className="w-8 h-8 text-gold" />
            </div>

            <div className="grid md:grid-cols-5 gap-0">
              {/* Image Side */}
              <div className="md:col-span-2 relative h-64 md:h-auto">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className={cn(
                      'absolute inset-0 transition-all duration-500',
                      index === activeIndex
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 scale-105'
                    )}
                  >
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-navy/20 md:bg-gradient-to-l" />
                  </div>
                ))}
              </div>

              {/* Content Side */}
              <div className="md:col-span-3 p-8 md:p-10">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className={cn(
                      'transition-all duration-500',
                      index === activeIndex
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-4 absolute inset-0 pointer-events-none'
                    )}
                  >
                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 fill-gold text-gold"
                        />
                      ))}
                    </div>

                    {/* Quote */}
                    <blockquote className="font-inter text-navy text-lg leading-relaxed mb-6">
                      "{testimonial.text}"
                    </blockquote>

                    {/* Author */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-poppins font-semibold text-navy">
                          {testimonial.name}
                        </div>
                        <div className="font-inter text-gray-dark text-sm">
                          {testimonial.role}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            {/* Prev Button */}
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={cn(
                    'w-3 h-3 rounded-full transition-all duration-300',
                    index === activeIndex
                      ? 'bg-gold w-8'
                      : 'bg-gray-medium hover:bg-navy-light'
                  )}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Next Button */}
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-8 mt-16">
          <div className="flex items-center gap-2 text-gray-dark">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-gold text-gold" />
              ))}
            </div>
            <span className="font-inter text-sm">4.9/5 Average Rating</span>
          </div>
          <div className="w-px h-6 bg-gray-medium hidden sm:block" />
          <div className="font-inter text-gray-dark text-sm">
            <span className="font-semibold text-navy">2,500+</span> Reviews
          </div>
          <div className="w-px h-6 bg-gray-medium hidden sm:block" />
          <div className="font-inter text-gray-dark text-sm">
            <span className="font-semibold text-navy">98%</span> Would Recommend
          </div>
        </div>
      </div>
    </section>
  );
};
