import { InquiryForm } from '../components/forms/InquiryForm';

export function EstimateSection({
  category,
  onCategory,
}: {
  category: string;
  onCategory: (category: string) => void;
}) {
  return (
    <section className="estimate-section section" id="estimate">
      <div className="wrap estimate-layout">
        <div data-reveal>
          <span className="eyebrow">НАЧНЁМ С ВАШЕЙ ЗАДАЧИ</span>
          <h2>
            СОБРАТЬ
            <br />
            <span>МЕБЕЛЬ?</span>
            <br />
            ЛЕГКО НАЧАТЬ.
          </h2>
          <p>
            Выберите мебель и укажите населённый пункт.
            <br />
            Подготовим текст для обсуждения с мастером.
          </p>
          <div className="estimate-note">
            <span aria-hidden="true">+</span>
            <p>
              Есть фотографии?<small>Их можно будет приложить в переписке.</small>
            </p>
          </div>
          <span className="demo-label">ДЕМО · ЗАЯВКИ НЕ ОТПРАВЛЯЮТСЯ</span>
        </div>
        <div data-reveal>
          <InquiryForm category={category} onCategory={onCategory} />
        </div>
      </div>
    </section>
  );
}
