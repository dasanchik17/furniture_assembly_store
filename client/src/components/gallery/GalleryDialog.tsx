import type { RefObject } from 'react';
import type { Service } from '../../types/service';
import { FurniturePhoto } from '../media/FurniturePhoto';

export function GalleryDialog({
  dialogRef,
  selected,
  active,
  count,
  onMove,
  onChoose,
}: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  selected: Service;
  active: number;
  count: number;
  onMove: (delta: number) => void;
  onChoose: (category: string) => void;
}) {
  return (
    <dialog
      ref={dialogRef}
      aria-label="Просмотр примеров мебели"
      onClick={(e) => {
        if (e.target === e.currentTarget) dialogRef.current?.close();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') onMove(1);
        if (e.key === 'ArrowLeft') onMove(-1);
      }}
    >
      <div className="dialog-inner">
        <button
          autoFocus
          className="close"
          aria-label="Закрыть просмотр"
          onClick={() => dialogRef.current?.close()}
        >
          ×
        </button>
        <FurniturePhoto service={selected} large />
        <h3>{selected.title}</h3>
        <p>Сгенерированное изображение, не работа мастера.</p>
        <button className="button" onClick={() => onChoose(selected.title)}>
          Выбрать эту мебель
        </button>
        {count > 1 && (
          <div className="dialog-controls">
            <button onClick={() => onMove(-1)}>Предыдущая</button>
            <span>
              {active + 1} / {count}
            </span>
            <button onClick={() => onMove(1)}>Следующая</button>
          </div>
        )}
      </div>
    </dialog>
  );
}
