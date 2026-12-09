import type { CSSProperties } from 'react';
import { services } from '../config';
import { FurniturePhoto } from '../components/media/FurniturePhoto';

export function ServicesSection({
  category,
  onChoose,
}: {
  category: string;
  onChoose: (category: string) => void;
}) {
  return (
    <section className="services-section section" id="services">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <h2>
            ДОВЕРЬТЕ СБОРКУ
            <br />
            <span>МАСТЕРУ.</span>
          </h2>
          <p>
            От небольшой тумбы до целой кухни.
            <br />
            Выберите, с чем нужна помощь.
          </p>
        </div>
        <div className="service-grid">
          {services.map((s, i) => (
            <button
              className={`service-card ${category === s.title ? 'selected' : ''}`}
              key={s.id}
              onClick={() => onChoose(s.title)}
              data-reveal
              style={{ '--reveal-delay': `${(i % 3) * 90}ms` } as CSSProperties}
            >
              <div className="service-art">
                <FurniturePhoto service={s} />
                <span className="service-plus">{category === s.title ? '✓' : '+'}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <span className="card-action">
                {category === s.title ? 'Выбрано · продолжить' : 'Обсудить сборку'}
              </span>
            </button>
          ))}
        </div>
        <div className="services-footnote" data-reveal>
          <p className="price-note">
            Стоимость согласуем после уточнения мебели, объёма работ и места сборки.
          </p>
          <small>Фотографии сгенерированы для демонстрации.</small>
        </div>
      </div>
    </section>
  );
}
