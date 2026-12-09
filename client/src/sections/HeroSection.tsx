import { Bolt } from '../components/icons/Bolt';

export function HeroSection() {
  return (
    <section className="hero" id="home">
      <div className="hero-photo">
        <img
          src="/images/assembly.webp"
          width="1536"
          height="1024"
          alt="Демонстрационная сцена установки фурнитуры кухонного шкафа"
          fetchPriority="high"
        />
        <span className="photo-credit">ДЕМОНСТРАЦИОННОЕ ИЗОБРАЖЕНИЕ</span>
      </div>
      <div className="hero-copy">
        <Bolt className="hero-bolt" />
        <div>
          <p className="hero-kicker">
            <span>МАСТЕР МЕБЕЛИ</span>
            <b aria-hidden="true">—</b>
          </p>
          <h1>
            <span>СЕРВИС ПО СБОРКЕ</span>
            <span>КОРПУСНОЙ МЕБЕЛИ</span>
          </h1>
          <p className="hero-description">
            Кухни. Шкафы. Мебель для жизни.
            <br />
            Сборка по всей Абхазии.
          </p>
          <div className="hero-actions">
            <a className="button" href="#estimate">
              Собрать мебель
            </a>
            <a className="underlink" href="#services">
              Посмотреть услуги
            </a>
          </div>
        </div>
      </div>
      <a className="scroll-cue" href="#services">
        ВНИЗ
        <span />
      </a>
      <span className="hero-region">АБХАЗИЯ · ВАШ ДОМ · ВАША МЕБЕЛЬ</span>
    </section>
  );
}
