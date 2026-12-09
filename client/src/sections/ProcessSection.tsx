import type { CSSProperties } from 'react';
import { steps, stepDetails } from '../config';

export function ProcessSection() {
  return (
    <section className="process-section section" id="process">
      <div className="wrap">
        <h2 data-reveal>
          КАК ВСЁ
          <br />
          <span>ПРОИСХОДИТ</span>
        </h2>
        <div className="steps">
          {steps.map((title, i) => (
            <article
              key={title}
              data-reveal
              style={{ '--reveal-delay': `${i * 90}ms` } as CSSProperties}
            >
              <span className="step-number">
                {i + 1}
                <small>ШАГ</small>
              </span>
              <h3>{title}</h3>
              <p>{stepDetails[i]}</p>
            </article>
          ))}
        </div>
        <p className="section-note">
          Предлагаемый порядок работы. Детали уточним при согласовании.
        </p>
      </div>
    </section>
  );
}
