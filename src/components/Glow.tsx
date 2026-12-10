import { useEffect, useRef } from 'react';

// Two circular glows that drift with the scroll and the mouse.
// They update CSS variables directly so React does not re-render.
export function Glow({ still }: { still: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let mx = 0;
    let my = 0;
    let frame = 0;
    const paint = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const sp = still || max <= 0 ? 0 : window.scrollY / max;
      el.style.setProperty('--g1', `${80 + mx * 15}% ${10 + sp * 80}%`);
      el.style.setProperty('--g2', `${10 - mx * 15}% ${60 - sp * 40 + my * 10}%`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onMove = (e: MouseEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
      schedule();
    };
    paint();
    if (still) return;
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('mousemove', onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('mousemove', onMove);
    };
  }, [still]);

  return <div ref={ref} className="glow" aria-hidden="true" />;
}
