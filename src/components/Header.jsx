
import { useState } from 'react';
import Logo from './Logo';

export default function Header() {
  const [open, setOpen] = useState(false);

  // Close mobile navigation
  const close = () => {
    setOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container nav-wrap">

        {/* Website Logo */}
        <Logo />

        {/* Mobile Menu Button */}
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          ☰
        </button>

        {/* Navigation Links */}
        <nav className={open ? 'nav-open' : ''}>

          <a href="#home" onClick={close}>
            Home
          </a>

          <a href="#about" onClick={close}>
            About
          </a>

          <a href="#practice" onClick={close}>
            Legal Services
          </a>

          <a
            href="#contact"
            className="nav-cta"
            onClick={close}
          >
            Request a Call
          </a>

        </nav>

      </div>
    </header>
  );
}
