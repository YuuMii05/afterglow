import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { routes } from '../navigation';

// Help and Safety stay reachable in every state, including when locked
const ALWAYS_OPEN: string[] = [routes.help, routes.safety];
const ONBOARDING: string[] = [routes.welcome, routes.story, routes.privacy];

export function RouteGuard({ children }: { children: ReactNode }) {
  const { profile, locked } = useApp();
  const { pathname } = useLocation();

  if (ALWAYS_OPEN.includes(pathname)) return <>{children}</>;

  if (locked) return pathname === routes.lock ? <>{children}</> : <Navigate to={routes.lock} replace />;

  if (!profile.onboarded) return ONBOARDING.includes(pathname) ? <>{children}</> : <Navigate to={routes.welcome} replace />;

  if (ONBOARDING.includes(pathname) || pathname === routes.lock) return <Navigate to={routes.home} replace />;

  return <>{children}</>;
}
