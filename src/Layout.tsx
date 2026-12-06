import { Suspense, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { DockNav } from './components/DockNav';

/** Scroll to the top whenever the page (pathname) changes. */
function useScrollTopOnRouteChange() {
  const { pathname } = useLocation();
  const last = useRef(pathname);
  useLayoutEffect(() => {
    if (last.current !== pathname) {
      window.scrollTo(0, 0);
      last.current = pathname;
    }
  }, [pathname]);
}

export function Layout() {
  useScrollTopOnRouteChange();
  return (
    <>
      <DockNav />
      <main className="desk">
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      </main>
    </>
  );
}
