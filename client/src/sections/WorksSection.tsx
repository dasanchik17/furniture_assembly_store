import { useRef, useState } from 'react';
import { services } from '../config';
import { FurniturePhoto } from '../components/media/FurniturePhoto';
import { GalleryDialog } from '../components/gallery/GalleryDialog';

export function WorksSection({ onChoose }: { onChoose: (category: string) => void }) {
  const [filter, setFilter] = useState('all');
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const shown = filter === 'all' ? services : services.filter((service) => service.id === filter);
  const selected = shown[active] || shown[0];
  function move(delta: number) {
    setActive((index) => (index + delta + shown.length) % shown.length);
  }
  function choose(category: string) {
    dialog.current?.close();
    onChoose(category);
  }
  return (
    <>
      <section className="gallery-section section" id="work">
        <div className="wrap">
          <div className="section-heading" data-reveal>
            <div>
              <span className="eyebrow">РАБОТЫ И РЕШЕНИЯ</span>
              <h2>
                СОБРАТЬ.
                <br />
                <span>УСТАНОВИТЬ. ЖИТЬ.</span>
              </h2>
            </div>
            <p>
              Пока здесь — сгенерированные примеры мебели.
              <br />
              Реальные работы мастера добавим после согласования.
            </p>
          </div>
          <div className="filters" aria-label="Фильтры примеров">
            <button
              aria-pressed={filter === 'all'}
              onClick={() => {
                setFilter('all');
                setActive(0);
              }}
            >
              Вся мебель
            </button>
            {services.map((s) => (
              <button
                key={s.id}
                aria-pressed={filter === s.id}
                onClick={() => {
                  setFilter(s.id);
                  setActive(0);
                }}
              >
                {s.title}
              </button>
            ))}
          </div>
          <div className="gallery-grid" key={filter} data-reveal="image">
            {shown.map((s, i) => (
              <button
                className="gallery-item"
                key={s.id}
                onClick={() => {
                  setActive(i);
                  dialog.current?.showModal();
                }}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <FurniturePhoto service={s} />
                <span>
                  {s.title}
                  <b aria-hidden="true">+</b>
                </span>
              </button>
            ))}
          </div>
          <p className="gallery-disclaimer">
            Демонстрационные изображения. Не портфолио выполненных заказов.
          </p>
        </div>
      </section>
      <GalleryDialog
        dialogRef={dialog}
        selected={selected}
        active={active}
        count={shown.length}
        onMove={move}
        onChoose={choose}
      />
    </>
  );
}
