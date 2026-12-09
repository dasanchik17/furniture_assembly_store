import { useEffect, useState } from 'react';
import { site, nav as navigation } from '../../config';

export function Header({ current }: { current: string }) {
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (!menu) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false);
        document.querySelector<HTMLButtonElement>('.menu-button')?.focus();
      }
    };
    document.addEventListener('keydown', close);
    return () => document.removeEventListener('keydown', close);
  }, [menu]);
  return (
    <>
      <header className="site-header">
        <a className="logo" href="#home" aria-label={`${site.brand} — на главную`}>
          <span className="logo-symbol">
            м<span>+</span>
          </span>
          <span>
            мастер<small>мебели.</small>
          </span>
        </a>
        <span className="header-caption">
          Сборка корпусной мебели
          <br />
          <b>Вся Абхазия</b>
        </span>
        <a className="header-order" href="#estimate">
          Обсудить сборку
        </a>
        <button
          className={`menu-button ${menu ? 'is-open' : ''}`}
          aria-label={menu ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menu}
          aria-controls="mobile-menu"
          onClick={() => setMenu(!menu)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>
      <nav className="side-nav" aria-label="Основная навигация">
        {navigation.map(([title, id]) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? 'location' : undefined}>
            {title}
          </a>
        ))}
      </nav>
      {menu && (
        <nav id="mobile-menu" className="mobile-nav" aria-label="Мобильная навигация">
          {navigation.map(([title, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
              {title}
            </a>
          ))}
          <a className="button" href="#estimate" onClick={() => setMenu(false)}>
            Собрать мебель
          </a>
        </nav>
      )}
    </>
  );
}
