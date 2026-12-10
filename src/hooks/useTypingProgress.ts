import { useEffect, useState, type RefObject } from 'react';

// Starts typing when the element's top reaches 90% of the viewport
// and finishes when it reaches 40%.
const START = 0.9;
const SPAN = 0.5;

export function useTypingProgress(ref: RefObject<HTMLElement | null>, disabled: boolean): number {
  const [progress, setProgress] = useState(disabled ? 1 : 0);

  useEffect(() => {
    if (disabled) {
      setProgress(1);
      return;
    }
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const next = Math.min(1, Math.max(0, (vh * START - top) / (vh * SPAN)));
      setProgress((prev) => (Math.abs(prev - next) < 0.002 ? prev : next));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ref, disabled]);

  return progress;
}
