import { useEffect, useState } from 'react';
import { nav } from '../content';
import Logo from './Logo';
import './Header.css';

const menu = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Our Works', href: '#portfolio' },
  { label: 'About Us', href: '#about' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('no-scroll');
    };
  }, [open]);

  return (
    <header className={`header${open ? ' is-open' : ''}`} id="top">
      <div className="header__inner">
        <Logo />
        <nav className="header__nav" aria-label="Main">
          {nav.map((item, i) => (
            <a key={item.href} href={item.href} className={i === 0 ? 'is-active' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header__cta" href="#contact">
          Request An Appointment
        </a>
        <button
          className="burger"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
      <div className="menu" id="mobile-menu">
        <nav aria-label="Mobile">
          {menu.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="menu__cta" href="#contact" onClick={() => setOpen(false)}>
          Request An Appointment
        </a>
      </div>
    </header>
  );
}
