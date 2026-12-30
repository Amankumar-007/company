import { useEffect, useState } from 'react';

/**
 * True once the page has scrolled more than `px`. Watches an invisible marker
 * instead of reading scrollY, which makes the browser lay the page out again on
 * every scroll step.
 */
export function useScrolledPast(px: number) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const marker = document.createElement('div');
    marker.setAttribute('aria-hidden', 'true');
    marker.style.cssText = `position:absolute;top:0;left:0;width:1px;height:${px}px;pointer-events:none`;
    document.body.appendChild(marker);
    const observer = new IntersectionObserver(([entry]) => setPast(!entry.isIntersecting));
    observer.observe(marker);
    return () => {
      observer.disconnect();
      marker.remove();
    };
  }, [px]);
  return past;
}
