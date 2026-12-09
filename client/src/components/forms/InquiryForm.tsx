import { useRef, useState } from 'react';
import { services } from '../../config';
import { demoGateway } from '../../services/inquiry.service';
import type { Inquiry } from '../../types/inquiry';
export function InquiryForm({
  category,
  onCategory,
}: {
  category: string;
  onCategory: (value: string) => void;
}) {
  const [data, setData] = useState({
    city: '',
    description: '',
    name: '',
    phone: '',
    quantity: '',
    date: '',
  });
  const [preview, setPreview] = useState(''),
    [copied, setCopied] = useState(false),
    [error, setError] = useState('');
  const previewRef = useRef<HTMLDivElement>(null);
  const previewCategory = useRef(category);
  function field(key: keyof typeof data) {
    return {
      name: key,
      value: data[key],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        e.target.setCustomValidity('');
        setData({ ...data, [key]: e.target.value });
        setPreview('');
        setCopied(false);
      },
    };
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const city = form.elements.namedItem('city') as HTMLInputElement;
    city.setCustomValidity(data.city.trim() ? '' : 'Укажите город или посёлок.');
    if (!form.reportValidity()) return;
    const payload: Inquiry = { ...data, city: data.city.trim(), category };
    const result = await demoGateway.prepare(payload);
    previewCategory.current = category;
    setPreview(result.text);
    setCopied(false);
    setError('');
    requestAnimationFrame(() => previewRef.current?.focus());
  }
  return (
    <form
      onSubmit={submit}
      onInvalidCapture={(e) => {
        const details = (e.target as HTMLElement).closest('details');
        if (details) details.open = true;
      }}
    >
      <p className="form-intro">Только самое нужное для начала</p>
      <div className="form-grid">
        <label className="wide">
          Что нужно собрать? *
          <select
            required
            value={category}
            onChange={(e) => {
              onCategory(e.target.value);
              setPreview('');
            }}
          >
            <option value="">Выберите мебель</option>
            {services.map((s) => (
              <option key={s.id}>{s.title}</option>
            ))}
            <option>Несколько видов мебели</option>
          </select>
        </label>
        <label className="wide">
          Где нужна сборка? *
          <input
            required
            maxLength={100}
            placeholder="Город или посёлок"
            autoComplete="address-level2"
            {...field('city')}
          />
        </label>
        <label className="wide">
          Несколько слов о задаче <span className="optional">необязательно</span>
          <textarea
            rows={3}
            maxLength={2500}
            placeholder="Например: шкаф из трёх секций, есть инструкция"
            {...field('description')}
          />
        </label>
      </div>
      <details className="extra-fields">
        <summary>
          Добавить контакт и удобную дату <span>+</span>
        </summary>
        <p>Можно заполнить сейчас или сообщить мастеру в переписке.</p>
        <div className="form-grid">
          <label>
            Ваше имя
            <input
              maxLength={80}
              autoComplete="given-name"
              placeholder="Как к вам обращаться"
              {...field('name')}
            />
          </label>
          <label>
            Телефон
            <input
              type="tel"
              pattern="[+0-9 ()-]{7,22}"
              title="Телефон: 7–22 символа, цифры, +, скобки и дефисы"
              autoComplete="tel"
              placeholder="+7 …"
              {...field('phone')}
            />
          </label>
          <label>
            Количество предметов
            <input type="number" min="1" placeholder="Например, 2" {...field('quantity')} />
          </label>
          <label>
            Желаемая дата
            <input type="date" {...field('date')} />
          </label>
        </div>
      </details>
      <button className="button" type="submit">
        Посмотреть текст обращения
      </button>
      <p className="form-hint">Ничего не отправляем. Сначала вы проверите текст.</p>
      {preview && previewCategory.current === category && (
        <div className="preview" ref={previewRef} tabIndex={-1}>
          <div className="preview-heading">
            <h3>Обращение готово</h3>
            <span aria-hidden="true">✓</span>
          </div>
          <p>Заявка не отправлена. Это демонстрация формы.</p>
          <pre>{preview}</pre>
          <button
            type="button"
            className="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(preview);
                setCopied(true);
                setError('');
              } catch {
                setError('Выделите текст выше и скопируйте вручную.');
              }
            }}
          >
            {copied ? 'Скопировано ✓' : 'Скопировать обращение'}
          </button>
          <p className="copy-feedback" role="status">
            {error ||
              (copied
                ? 'Теперь текст можно вставить в переписку с мастером.'
                : 'Проверьте текст и скопируйте его, когда всё верно.')}
          </p>
        </div>
      )}
    </form>
  );
}
