import { faq } from '../config';

export function FaqSection() {
  return (
    <section className="faq-section section" id="faq">
      <div className="wrap faq-layout">
        <h2 data-reveal>
          ЕСТЬ
          <br />
          <span>ВОПРОСЫ?</span>
        </h2>
        <div data-reveal>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
