import { useEffect, useState } from 'react';

export function useActiveSection() {
  const [current, setCurrent] = useState('home');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        });
      },
      { rootMargin: '-15% 0px -55% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return current;
}
