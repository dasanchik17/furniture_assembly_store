export function MobileCallToAction({ current, category }: { current: string; category: string }) {
  return (
    <a
      className={`mobile-cta button ${current === 'estimate' ? 'is-hidden' : ''}`}
      href="#estimate"
    >
      {category ? 'Продолжить обращение' : 'Собрать мебель'}
    </a>
  );
}
