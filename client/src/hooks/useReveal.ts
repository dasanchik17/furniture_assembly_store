import { useEffect } from 'react';

/** Once-per-section scroll entrances. Content stays visible if observers are unavailable. */
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const elements = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' },
    );
    elements.forEach((element) => {
      element.classList.add('will-reveal');
      observer.observe(element);
    });
    return () => {
      observer.disconnect();
      elements.forEach((element) => element.classList.remove('will-reveal', 'is-revealed'));
    };
  }, []);
}
