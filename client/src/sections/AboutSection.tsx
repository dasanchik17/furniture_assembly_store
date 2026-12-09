import type { CSSProperties } from 'react';
import { aboutService } from '../config';

export function AboutSection() {
  return (
    <section className="about-section section" id="about">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <div>
            <span className="eyebrow">О СЕРВИСЕ</span>
            <h2>
              МЕБЕЛЬ СОБРАНА.
              <br />
              <span>ДЕЛА В ПОРЯДКЕ.</span>
            </h2>
          </div>
          <p>
            Сборка мебели —<br />
            ещё одна задача, которую можно делегировать.
          </p>
        </div>
        <div className="about-story">
          <div className="about-photo" data-reveal="image">
            <img
              src="/images/assembly.webp"
              width="1536"
              height="1024"
              alt="Сгенерированная сцена сборки: установка петель кухонного шкафа"
              loading="lazy"
              decoding="async"
            />
            <span>ДЕТАЛИ ИМЕЮТ ЗНАЧЕНИЕ.</span>
          </div>
          <div className="about-story-copy" data-reveal>
            <span className="about-cross" aria-hidden="true">
              +
            </span>
            <h3>
              Для вашего дома.
              <br />
              Под вашу задачу.
            </h3>
            <p>{aboutService.description}</p>
            <p>{aboutService.detail}</p>
            <a className="underlink" href="#estimate">
              Рассказать о мебели
            </a>
          </div>
        </div>
        <div className="benefits">
          {[
            [
              '✳',
              'Начните с фото',
              'Фотография, инструкция или ссылка на модель помогут объяснить задачу.',
            ],
            ['≋', 'Обсудите детали', 'Объём работ и стоимость согласуются до начала сборки.'],
            ['◷', 'Выберите время', 'Место, дату и условия выезда уточните напрямую с мастером.'],
          ].map(([icon, title, text], i) => (
            <article
              key={title}
              data-reveal
              style={{ '--reveal-delay': `${i * 100}ms` } as CSSProperties}
            >
              <span className="benefit-icon" aria-hidden="true">
                {icon}
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
