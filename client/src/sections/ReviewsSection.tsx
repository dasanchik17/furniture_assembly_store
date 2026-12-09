import { reviews } from '../config';

export function ReviewsSection() {
  return (
    <section className="reviews-section section" id="reviews">
      <div className="wrap">
        <div className="section-heading" data-reveal>
          <div>
            <span className="eyebrow">ОБРАТНАЯ СВЯЗЬ</span>
            <h2>
              ВАЖНО,
              <br />
              <span>ЧТО ДУМАЕТЕ ВЫ.</span>
            </h2>
          </div>
          <p>
            О мебели, деталях и результате.
            <br />
            Здесь — место для отзывов клиентов.
          </p>
        </div>
        {reviews.length ? (
          <div className="reviews-grid">
            {reviews.map((review) => (
              <article className="review-card" key={review.id}>
                <span className="quote-symbol" aria-hidden="true">
                  “
                </span>
                <blockquote>{review.text}</blockquote>
                <div className="review-author">
                  <span>{review.author}</span>
                  <small>
                    {review.service} · {review.date}
                  </small>
                </div>
                {review.sourceUrl && (
                  <a className="underlink" href={review.sourceUrl} target="_blank" rel="noreferrer">
                    Посмотреть источник
                  </a>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="reviews-placeholder" data-reveal>
            <div className="quote-art" aria-hidden="true">
              “
            </div>
            <div className="review-placeholder-copy">
              <span className="review-status">ПРЕЗЕНТАЦИОННАЯ ВЕРСИЯ</span>
              <h3>
                Хорошая работа
                <br />
                говорит сама за себя.
              </h3>
              <p>
                Подтверждённые отзывы клиентов появятся здесь после согласования. В этой версии нет
                вымышленных оценок и историй заказов.
              </p>
              <a className="underlink" href="#estimate">
                Обсудить вашу задачу
              </a>
            </div>
            <div className="review-graphic" aria-hidden="true">
              <span>ДЕТАЛИ</span>
              <span>ЗАБОТА</span>
              <span>РЕЗУЛЬТАТ</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
