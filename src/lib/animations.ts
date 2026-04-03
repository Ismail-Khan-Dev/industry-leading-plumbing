import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Easing functions
export const easings = {
  precisionOut: 'power3.out',
  fluidMotion: 'back.out(1.7)',
  smooth: 'power2.inOut',
  bounce: 'elastic.out(1, 0.5)',
};

// Reveal animation from bottom
export function revealFromBottom(
  element: string | Element | Element[],
  options: { delay?: number; duration?: number; y?: number } = {}
) {
  const { delay = 0, duration = 0.8, y = 40 } = options;
  
  return gsap.fromTo(
    element,
    { y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration,
      delay,
      ease: easings.precisionOut,
    }
  );
}

// Reveal animation with stagger
export function revealStagger(
  elements: string | Element[],
  options: { stagger?: number; duration?: number; y?: number; delay?: number } = {}
) {
  const { stagger = 0.1, duration = 0.6, y = 30, delay = 0 } = options;
  
  return gsap.fromTo(
    elements,
    { y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration,
      stagger,
      delay,
      ease: easings.precisionOut,
    }
  );
}

// Scale reveal animation
export function scaleReveal(
  element: string | Element | Element[],
  options: { delay?: number; duration?: number; scale?: number } = {}
) {
  const { delay = 0, duration = 0.6, scale = 0.9 } = options;
  
  return gsap.fromTo(
    element,
    { scale, opacity: 0 },
    {
      scale: 1,
      opacity: 1,
      duration,
      delay,
      ease: easings.fluidMotion,
    }
  );
}

// Text split animation (character by character)
export function splitTextReveal(
  element: string | Element,
  options: { stagger?: number; duration?: number; y?: number } = {}
) {
  const { stagger = 0.03, duration = 0.8, y = 50 } = options;
  
  const el = typeof element === 'string' ? document.querySelector(element) : element;
  if (!el) return;
  
  const text = el.textContent || '';
  el.innerHTML = text
    .split('')
    .map((char) => `<span class="inline-block">${char === ' ' ? '&nbsp;' : char}</span>`)
    .join('');
  
  const chars = el.querySelectorAll('span');
  
  return gsap.fromTo(
    chars,
    { y, opacity: 0, rotateX: -90 },
    {
      y: 0,
      opacity: 1,
      rotateX: 0,
      duration,
      stagger,
      ease: easings.precisionOut,
    }
  );
}

// Scroll-triggered reveal
export function scrollReveal(
  element: string | Element | Element[],
  options: {
    trigger?: string | Element;
    start?: string;
    end?: string;
    scrub?: boolean | number;
    markers?: boolean;
    y?: number;
    duration?: number;
    stagger?: number;
  } = {}
) {
  const {
    trigger,
    start = 'top 80%',
    end = 'bottom 20%',
    scrub = false,
    markers = false,
    y = 50,
    duration = 0.8,
    stagger = 0.1,
  } = options;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: trigger || element,
      start,
      end,
      scrub,
      markers,
      toggleActions: 'play none none reverse',
    },
  });

  tl.fromTo(
    element,
    { y, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration,
      stagger,
      ease: easings.precisionOut,
    }
  );

  return tl;
}

// Parallax effect
export function parallax(
  element: string | Element | Element[],
  options: {
    trigger?: string | Element;
    start?: string;
    end?: string;
    yPercent?: number;
    scrub?: boolean | number;
  } = {}
) {
  const {
    trigger,
    start = 'top bottom',
    end = 'bottom top',
    yPercent = 20,
    scrub = true,
  } = options;

  return gsap.to(element, {
    yPercent,
    ease: 'none',
    scrollTrigger: {
      trigger: trigger || element,
      start,
      end,
      scrub,
    },
  });
}

// Counter animation
export function animateCounter(
  element: string | Element,
  options: {
    target: number;
    duration?: number;
    suffix?: string;
    prefix?: string;
  }
) {
  const { target, duration = 2, suffix = '', prefix = '' } = options;
  const el = typeof element === 'string' ? document.querySelector(element) : element;
  if (!el) return;

  const obj = { value: 0 };
  
  return gsap.to(obj, {
    value: target,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = `${prefix}${Math.round(obj.value)}${suffix}`;
    },
  });
}

// Magnetic button effect
export function magneticButton(
  button: HTMLElement,
  options: { strength?: number; ease?: number } = {}
) {
  const { strength = 0.3, ease = 0.1 } = options;
  
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let rafId: number | null = null;
  let isActive = false;

  const animate = () => {
    if (!isActive) return;
    
    currentX += (targetX - currentX) * ease;
    currentY += (targetY - currentY) * ease;
    
    button.style.transform = `translate(${currentX}px, ${currentY}px)`;
    
    if (Math.abs(targetX - currentX) > 0.01 || Math.abs(targetY - currentY) > 0.01) {
      rafId = requestAnimationFrame(animate);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    targetX = (e.clientX - centerX) * strength;
    targetY = (e.clientY - centerY) * strength;
    
    if (!isActive) {
      isActive = true;
      animate();
    }
  };

  const handleMouseLeave = () => {
    targetX = 0;
    targetY = 0;
    setTimeout(() => {
      if (Math.abs(targetX) < 0.1 && Math.abs(targetY) < 0.1) {
        isActive = false;
        if (rafId) cancelAnimationFrame(rafId);
        button.style.transform = 'translate(0, 0)';
      }
    }, 100);
  };

  button.addEventListener('mousemove', handleMouseMove);
  button.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    button.removeEventListener('mousemove', handleMouseMove);
    button.removeEventListener('mouseleave', handleMouseLeave);
    if (rafId) cancelAnimationFrame(rafId);
  };
}

// 3D card tilt effect
export function cardTilt(
  card: HTMLElement,
  options: { maxRotation?: number; perspective?: number } = {}
) {
  const { maxRotation = 10, perspective = 1000 } = options;
  
  card.style.transformStyle = 'preserve-3d';
  card.style.perspective = `${perspective}px`;

  const handleMouseMove = (e: MouseEvent) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -maxRotation;
    const rotateY = ((x - centerX) / centerX) * maxRotation;
    
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    card.style.transform = 'rotateX(0) rotateY(0)';
    card.style.transition = 'transform 0.5s ease';
  };

  const handleMouseEnter = () => {
    card.style.transition = 'none';
  };

  card.addEventListener('mousemove', handleMouseMove);
  card.addEventListener('mouseleave', handleMouseLeave);
  card.addEventListener('mouseenter', handleMouseEnter);

  return () => {
    card.removeEventListener('mousemove', handleMouseMove);
    card.removeEventListener('mouseleave', handleMouseLeave);
    card.removeEventListener('mouseenter', handleMouseEnter);
  };
}

// Kill all ScrollTriggers
export function killAllScrollTriggers() {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

// Refresh ScrollTrigger
export function refreshScrollTrigger() {
  ScrollTrigger.refresh();
}
