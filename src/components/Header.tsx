import { useCallback, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { treatments, treatmentCategoryLabels, type TreatmentCategory } from '../data/treatments';
import { useDismissNavigation } from '../hooks/useDismissNavigation';
import './Header.css';

export function Header() {
  const location = useLocation();
  return <HeaderNavigation key={location.key} />;
}

function HeaderNavigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);
  const treatmentsButton = useRef<HTMLButtonElement>(null);
  const dismiss = useCallback((restoreFocus: boolean) => {
    if (treatmentsOpen) {
      setTreatmentsOpen(false);
      if (restoreFocus) treatmentsButton.current?.focus();
      if (restoreFocus) return;
    }
    setMobileOpen(false);
    if (restoreFocus && mobileOpen) mobileButton.current?.focus();
  }, [mobileOpen, treatmentsOpen]);
  useDismissNavigation(root, mobileOpen || treatmentsOpen, dismiss);

  return (
    <header className="site-header" ref={root}>
      <div className="site-header__inner">
        <Link className="site-logo" to="/">The Nancy Effect™</Link>
        <button className="site-nav-toggle" type="button" ref={mobileButton}
          aria-expanded={mobileOpen} aria-controls="main-navigation"
          onClick={() => { setMobileOpen(!mobileOpen); setTreatmentsOpen(false); }}>
          {mobileOpen ? 'Close Menu' : 'Menu'}
        </button>
        <nav id="main-navigation" className="site-nav" aria-label="Main navigation" data-open={mobileOpen}>
          <NavLink to="/the-nancy-effect">The Nancy Effect</NavLink>
          <div className="site-nav__treatments">
            <button type="button" ref={treatmentsButton} aria-expanded={treatmentsOpen}
              aria-controls="treatment-navigation" onClick={() => setTreatmentsOpen(!treatmentsOpen)}>
              Treatments <span aria-hidden="true">{treatmentsOpen ? '−' : '+'}</span>
            </button>
            <div id="treatment-navigation" className="site-nav__panel" hidden={!treatmentsOpen}>
              <NavLink to="/treatments" end>View all treatments</NavLink>
              <div className="site-nav__categories">
                {(Object.entries(treatmentCategoryLabels) as [TreatmentCategory, string][]).map(([category, label]) => (
                  <div key={category}>
                    <p className="site-nav__category">{label}</p>
                    {treatments.filter(treatment => treatment.category === category).map(treatment => (
                      <NavLink key={treatment.slug} to={'/treatments/' + treatment.slug}>{treatment.title}</NavLink>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <NavLink to="/financing">Financing</NavLink>
          <NavLink to="/results">Results</NavLink>
          <NavLink to="/about">About Nancy</NavLink>
          <NavLink to="/faq">FAQ</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink className="button-link" to="/book">Book an Appointment</NavLink>
        </nav>
      </div>
    </header>
  );
}
