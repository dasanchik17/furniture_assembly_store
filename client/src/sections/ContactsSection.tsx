import { site } from '../config';

export function ContactsSection() {
  return (
    <section className="contacts-section section" id="contacts">
      <div className="wrap contact-layout">
        <div data-reveal>
          <span className="eyebrow">МАСТЕР МЕБЕЛИ · АБХАЗИЯ</span>
          <h2>
            ДАВАЙТЕ
            <br />
            СОБЕРЁМ.
          </h2>
          <a className="button" href="#estimate">
            Обсудить задачу
          </a>
        </div>
        <div className="contact-details" data-reveal>
          <h3>Вся Абхазия</h3>
          <p>
            Возможность и условия выезда
            <br />
            уточняются по вашему населённому пункту.
          </p>
          {site.phone ? (
            <a href={`tel:${site.phone}`}>{site.phone}</a>
          ) : (
            <p>
              Контакты мастера добавим
              <br />
              после согласования.
            </p>
          )}
          <span className="contact-stamp">
            МЕБЕЛЬ.
            <br />
            ДЕТАЛИ.
            <br />
            ПОРЯДОК.
          </span>
        </div>
      </div>
    </section>
  );
}
