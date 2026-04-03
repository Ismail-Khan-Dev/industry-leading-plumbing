import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { cn } from '@/lib/utils';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  href?: string;
  strength?: number;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  onClick,
  href,
  strength = 0.4,
}) => {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const contentRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    const content = contentRef.current;
    if (!button || !content) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;
      
      gsap.to(button, {
        x: deltaX,
        y: deltaY,
        duration: 0.3,
        ease: 'power2.out',
      });
      
      gsap.to(content, {
        x: deltaX * 0.3,
        y: deltaY * 0.3,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(button, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.5)',
      });
      
      gsap.to(content, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.5)',
      });
    };

    button.addEventListener('mousemove', handleMouseMove as EventListener);
    button.addEventListener('mouseleave', handleMouseLeave as EventListener);

    return () => {
      button.removeEventListener('mousemove', handleMouseMove as EventListener);
      button.removeEventListener('mouseleave', handleMouseLeave as EventListener);
    };
  }, [strength]);

  const baseStyles = 'relative inline-flex items-center justify-center font-poppins font-semibold rounded-lg overflow-hidden transition-all duration-300 btn-magnetic';
  
  const variants = {
    primary: 'bg-navy text-white hover:bg-navy-dark hover:shadow-elevated',
    secondary: 'bg-white text-navy border-2 border-navy hover:bg-navy hover:text-white',
    outline: 'bg-transparent text-navy border-2 border-navy hover:bg-navy hover:text-white',
    gold: 'bg-gold text-navy-dark hover:bg-gold-light hover:shadow-elevated',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const Component = href ? 'a' : 'button';

  return (
    <Component
      ref={buttonRef as React.RefObject<HTMLButtonElement & HTMLAnchorElement>}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      onClick={onClick}
      href={href}
    >
      <span ref={contentRef} className="relative z-10 flex items-center gap-2">
        {children}
      </span>
      <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
    </Component>
  );
};
