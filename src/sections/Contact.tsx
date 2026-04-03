import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '(555) 123-4567',
    href: 'tel:+15551234567',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@eliteplumbing.com',
    href: 'mailto:info@eliteplumbing.com',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: '123 Main Street, Suite 100',
    subValue: 'Your City, ST 12345',
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon-Fri: 7am - 7pm',
    subValue: '24/7 Emergency Service',
  },
];

export const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const form = formRef.current;
    const info = infoRef.current;
    if (!section || !title || !form || !info) return;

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

      // Form animation
      gsap.fromTo(
        form,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: form,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Info cards animation
      gsap.fromTo(
        info.children,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: info,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset after showing success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding bg-gray-50 relative overflow-hidden"
    >
      <div className="container-custom">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <span className="inline-block text-gold font-oswald text-sm tracking-widest uppercase mb-4">
            Get In Touch
          </span>
          <h2 className="font-poppins font-bold text-4xl sm:text-5xl text-navy mb-4">
            Request a Free Quote
          </h2>
          <p className="font-inter text-gray-dark text-lg max-w-2xl mx-auto">
            Fill out the form below and we will get back to you within 24 hours 
            with a detailed estimate for your plumbing needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <div className="lg:col-span-3">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl shadow-lg p-8"
            >
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div className="relative">
                  <label
                    className={cn(
                      'absolute left-4 transition-all duration-300 pointer-events-none font-inter text-sm',
                      focusedField === 'name' || formState.name
                        ? '-top-2 text-xs text-gold bg-white px-1'
                        : 'top-3.5 text-gray-dark'
                    )}
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full px-4 py-3 border-2 border-gray-light rounded-lg focus:border-gold focus:outline-none transition-colors font-inter"
                    required
                  />
                </div>

                {/* Email */}
                <div className="relative">
                  <label
                    className={cn(
                      'absolute left-4 transition-all duration-300 pointer-events-none font-inter text-sm',
                      focusedField === 'email' || formState.email
                        ? '-top-2 text-xs text-gold bg-white px-1'
                        : 'top-3.5 text-gray-dark'
                    )}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full px-4 py-3 border-2 border-gray-light rounded-lg focus:border-gold focus:outline-none transition-colors font-inter"
                    required
                  />
                </div>

                {/* Phone */}
                <div className="relative">
                  <label
                    className={cn(
                      'absolute left-4 transition-all duration-300 pointer-events-none font-inter text-sm',
                      focusedField === 'phone' || formState.phone
                        ? '-top-2 text-xs text-gold bg-white px-1'
                        : 'top-3.5 text-gray-dark'
                    )}
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formState.phone}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full px-4 py-3 border-2 border-gray-light rounded-lg focus:border-gold focus:outline-none transition-colors font-inter"
                    required
                  />
                </div>

                {/* Service */}
                <div className="relative">
                  <label
                    className={cn(
                      'absolute left-4 transition-all duration-300 pointer-events-none font-inter text-sm z-10',
                      focusedField === 'service' || formState.service
                        ? '-top-2 text-xs text-gold bg-white px-1'
                        : 'top-3.5 text-gray-dark'
                    )}
                  >
                    Service Needed
                  </label>
                  <select
                    name="service"
                    value={formState.service}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('service')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full px-4 py-3 border-2 border-gray-light rounded-lg focus:border-gold focus:outline-none transition-colors font-inter appearance-none bg-white"
                    required
                  >
                    <option value=""></option>
                    <option value="emergency">Emergency Repair</option>
                    <option value="drain">Drain Cleaning</option>
                    <option value="heater">Water Heater</option>
                    <option value="pipe">Pipe Installation</option>
                    <option value="leak">Leak Detection</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="relative mb-6">
                <label
                  className={cn(
                    'absolute left-4 transition-all duration-300 pointer-events-none font-inter text-sm',
                    focusedField === 'message' || formState.message
                      ? '-top-2 text-xs text-gold bg-white px-1'
                      : 'top-3.5 text-gray-dark'
                  )}
                >
                  Tell us about your project
                </label>
                <textarea
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-gray-light rounded-lg focus:border-gold focus:outline-none transition-colors font-inter resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className={cn(
                  'w-full py-4 rounded-lg font-poppins font-semibold text-lg flex items-center justify-center gap-2 transition-all duration-300',
                  isSubmitted
                    ? 'bg-green-500 text-white'
                    : 'bg-navy text-white hover:bg-navy-dark'
                )}
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : isSubmitted ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div ref={infoRef} className="lg:col-span-2 space-y-4">
            {contactInfo.map((item, index) => {
              const Icon = item.icon;
              const Content = (
                <div className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-lg bg-navy/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-navy" />
                  </div>
                  <div>
                    <div className="font-oswald text-gray-dark text-xs uppercase tracking-wider mb-1">
                      {item.label}
                    </div>
                    <div className="font-inter text-navy font-medium">
                      {item.value}
                    </div>
                    {item.subValue && (
                      <div className="font-inter text-gray-dark text-sm">
                        {item.subValue}
                      </div>
                    )}
                  </div>
                </div>
              );

              return item.href ? (
                <a key={index} href={item.href} className="block">
                  {Content}
                </a>
              ) : (
                <div key={index}>{Content}</div>
              );
            })}

            {/* Map Placeholder */}
            <div className="bg-navy rounded-xl p-6 text-white">
              <h4 className="font-poppins font-semibold mb-2">Service Area</h4>
              <p className="font-inter text-white/70 text-sm mb-4">
                We proudly serve the greater metropolitan area and surrounding 
                communities within a 50-mile radius.
              </p>
              <div className="flex items-center gap-2 text-gold text-sm">
                <MapPin className="w-4 h-4" />
                <span className="font-inter">50+ Mile Service Radius</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
