import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export function SiteLayout() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault();
        mainRef.current?.focus();
      }}>Skip to content</a>
      <Header />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        {__STAKEHOLDER_PREVIEW__ && (
          <p className="stakeholder-notice">Development preview · Migrated content is unapproved and shown for stakeholder review.</p>
        )}
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
