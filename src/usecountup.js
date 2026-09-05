import { useEffect, useRef, useState } from "react";

/**
 * Animates from 0 up to `end` once the returned ref scrolls into view.
 * `value` is a display-ready string (e.g. "12+", "4+").
 * Pass the numeric target and an optional suffix separately.
 */
export default function useCountUp(end, { duration = 1400, suffix = "" } = {}) {
  const ref = useRef(null);
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();

          const tick = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            // ease-out-cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * end));
            if (progress < 1) requestAnimationFrame(tick);
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [end, duration]);

  return { ref, display: `${count}${suffix}` };
}