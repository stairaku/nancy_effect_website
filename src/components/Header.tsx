import { Link, NavLink } from 'react-router-dom';
import './Header.css';

export function Header() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-logo" to="/">The Nancy Effect™</Link>
        {/* REACT_LEARNING: Replace static links with accessible desktop and mobile navigation. */}
        <nav className="site-nav" aria-label="Main navigation">
          <NavLink to="/the-nancy-effect">The Nancy Effect</NavLink>
          <NavLink to="/treatments">Treatments</NavLink>
          <NavLink to="/results">Results</NavLink>
          <NavLink to="/about">About Nancy</NavLink>
          <NavLink to="/faq">FAQ</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink className="button-link" to="/book">Book an appointment</NavLink>
        </nav>
      </div>
    </header>
  );
}
