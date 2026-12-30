import { useEffect, type RefObject } from 'react';

/**
 * Marks the element with data-onscreen while it's in view and calls `onChange`.
 * Endless animations and videos use it so they never run where nobody sees them.
 */
export function useOnScreen(ref: RefObject<HTMLElement | null>, onChange?: (visible: boolean) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      el.toggleAttribute('data-onscreen', entry.isIntersecting);
      onChange?.(entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
