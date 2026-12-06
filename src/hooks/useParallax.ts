import { useEffect } from 'react';

/**
 * Applies subtle vertical parallax to elements with `[data-parallax]`.
 * Disabled automatically when `prefers-reduced-motion: reduce` is active.
 */
export function useParallax() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
    if (elements.length === 0) return;

    let rafId = 0;

    const update = () => {
      const vh = window.innerHeight || 1;
      for (const el of elements) {
        const speed = Number(el.dataset.parallax ?? '0.08');
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const shift = Math.max(-28, Math.min(28, -centerOffset * speed));
        el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0) scale(1.06)`;
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);
}
