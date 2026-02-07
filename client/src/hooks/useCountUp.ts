import { useEffect, useState, useRef, useCallback } from 'react';

interface UseCountUpOptions {
  start?: number;
  end: number;
  duration?: number;
  delay?: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
  separator?: string;
  startOnMount?: boolean;
  easingFn?: (t: number) => number;
}

// Easing functions
export const easings = {
  linear: (t: number) => t,
  easeOut: (t: number) => 1 - Math.pow(1 - t, 3),
  easeIn: (t: number) => Math.pow(t, 3),
  easeInOut: (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  bounce: (t: number) => {
    const n1 = 7.5625;
    const d1 = 2.75;
    if (t < 1 / d1) {
      return n1 * t * t;
    } else if (t < 2 / d1) {
      return n1 * (t -= 1.5 / d1) * t + 0.75;
    } else if (t < 2.5 / d1) {
      return n1 * (t -= 2.25 / d1) * t + 0.9375;
    } else {
      return n1 * (t -= 2.625 / d1) * t + 0.984375;
    }
  },
};

export function useCountUp(options: UseCountUpOptions) {
  const {
    start = 0,
    end,
    duration = 2000,
    delay = 0,
    decimals = 0,
    suffix = '',
    prefix = '',
    separator = ',',
    startOnMount = false,
    easingFn = easings.easeOut,
  } = options;

  const [count, setCount] = useState(start);
  const [isComplete, setIsComplete] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const frameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  const formatNumber = useCallback((num: number) => {
    const fixed = num.toFixed(decimals);
    const [integer, decimal] = fixed.split('.');
    const formatted = integer.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
    return `${prefix}${decimal ? `${formatted}.${decimal}` : formatted}${suffix}`;
  }, [decimals, prefix, suffix, separator]);

  const startAnimation = useCallback(() => {
    if (hasStarted) return;

    setHasStarted(true);
    setIsComplete(false);

    const animate = (timestamp: number) => {
      if (startTimeRef.current === null) {
        startTimeRef.current = timestamp;
      }

      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easingFn(progress);
      const currentValue = start + (end - start) * easedProgress;

      setCount(currentValue);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setCount(end);
        setIsComplete(true);
      }
    };

    // Apply delay before starting
    setTimeout(() => {
      frameRef.current = requestAnimationFrame(animate);
    }, delay);
  }, [start, end, duration, delay, easingFn, hasStarted]);

  const reset = useCallback(() => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
    }
    startTimeRef.current = null;
    setCount(start);
    setIsComplete(false);
    setHasStarted(false);
  }, [start]);

  // Auto-start on mount if specified
  useEffect(() => {
    if (startOnMount) {
      startAnimation();
    }

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, [startOnMount, startAnimation]);

  return {
    count,
    formattedCount: formatNumber(count),
    isComplete,
    hasStarted,
    start: startAnimation,
    reset,
  };
}

// Hook that combines scroll trigger with count up
export function useCountUpOnScroll(options: UseCountUpOptions) {
  const countUp = useCountUp(options);
  const ref = useRef<HTMLDivElement>(null);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || hasTriggered) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggered) {
          setHasTriggered(true);
          countUp.start();
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.5,
        rootMargin: '0px',
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [hasTriggered, countUp]);

  return {
    ...countUp,
    ref,
  };
}

export default useCountUp;
