import { useState, useEffect, useRef, useCallback } from 'react';

interface ScrollProgress {
  progress: number;
  scrollY: number;
  scrollDirection: 'up' | 'down' | null;
  scrollVelocity: number;
}

export function useScrollProgress() {
  const [scrollData, setScrollData] = useState<ScrollProgress>({
    progress: 0,
    scrollY: 0,
    scrollDirection: null,
    scrollVelocity: 0,
  });

  const lastScrollY = useRef(0);
  const lastTime = useRef(performance.now());
  const rafRef = useRef<number | null>(null);

  const updateScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    const currentTime = performance.now();
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    
    const timeDelta = currentTime - lastTime.current;
    const scrollDelta = currentScrollY - lastScrollY.current;
    const velocity = timeDelta > 0 ? Math.abs(scrollDelta / timeDelta) * 100 : 0;

    const direction = scrollDelta > 0 ? 'down' : scrollDelta < 0 ? 'up' : null;

    setScrollData({
      progress: maxScroll > 0 ? currentScrollY / maxScroll : 0,
      scrollY: currentScrollY,
      scrollDirection: direction,
      scrollVelocity: velocity,
    });

    lastScrollY.current = currentScrollY;
    lastTime.current = currentTime;
    rafRef.current = null;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [updateScroll]);

  return scrollData;
}

export function useInView(
  ref: React.RefObject<HTMLElement | null>,
  options: IntersectionObserverInit = { threshold: 0.2, rootMargin: '0px' }
) {
  const [isInView, setIsInView] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        setHasAnimated(true);
      } else if (!entry.isIntersecting && !hasAnimated) {
        setIsInView(false);
      }
    }, options);

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [ref, options, hasAnimated]);

  return { isInView, hasAnimated };
}

export function useParallax(speed: number = 0.5) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = windowHeight / 2;
      const distance = elementCenter - viewportCenter;
      setOffset(distance * speed);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [speed]);

  return { ref, offset };
}
