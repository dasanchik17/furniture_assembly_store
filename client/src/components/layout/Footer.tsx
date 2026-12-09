import { site } from '../../config';

export function Footer() {
  return (
    <footer className="wrap">
      <span>
        © {new Date().getFullYear()} {site.brand}
      </span>
      <span>Презентационная frontend-версия</span>
      <a href="#home">К началу</a>
    </footer>
  );
}
