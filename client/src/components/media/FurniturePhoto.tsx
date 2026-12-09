import type { Service } from '../../types/service';

export function FurniturePhoto({ service, large = false }: { service: Service; large?: boolean }) {
  const base = service.image.replace('.webp', '');
  return (
    <img
      src={`${base}${large ? '-large' : ''}.webp`}
      srcSet={large ? undefined : `${base}-small.webp 480w, ${base}.webp 960w`}
      sizes={
        large
          ? undefined
          : '(max-width: 560px) calc((100vw - 56px) / 2), (max-width: 800px) 45vw, 32vw'
      }
      alt={service.imageAlt}
      width={large ? 1440 : 960}
      height={large ? 960 : 640}
      loading={large ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
