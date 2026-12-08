import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DemoBanner } from './components/DemoBanner';
import { BareLayout, Layout } from './components/Layout';
import { RouteGuard } from './components/RouteGuard';
import { ToastProvider } from './components/Toast';
import { AppProvider } from './context/AppContext';
import { useTheme } from './hooks/useTheme';
import { routes } from './navigation';
import Welcome from './pages/Welcome';
// Safety is never lazy: it must open instantly, even on a slow connection
import Safety from './pages/Safety';

// Each screen loads when it's first opened, so the first visit downloads far less
const CardDetail = lazy(() => import('./pages/CardDetail'));
const Cards = lazy(() => import('./pages/Cards'));
const CheckIn = lazy(() => import('./pages/CheckIn'));
const ChooseStory = lazy(() => import('./pages/ChooseStory'));
const GetHelp = lazy(() => import('./pages/GetHelp'));
const Home = lazy(() => import('./pages/Home'));
const Lock = lazy(() => import('./pages/Lock'));
const Memory = lazy(() => import('./pages/Memory'));
const MyJourney = lazy(() => import('./pages/MyJourney'));
const PrivacySetup = lazy(() => import('./pages/PrivacySetup'));
const Result = lazy(() => import('./pages/Result'));
const SayItForMe = lazy(() => import('./pages/SayItForMe'));
const Settings = lazy(() => import('./pages/Settings'));
const Talk = lazy(() => import('./pages/Talk'));

function ThemedRoutes() {
  const glowKey = useTheme();
  return (
    <>
      {glowKey > 0 && <div key={glowKey} className="theme-glow" aria-hidden />}
      <DemoBanner />
      <RouteGuard>
        <Suspense fallback={<div className="min-h-dvh" aria-busy="true" />}>
          <Routes>
            <Route element={<BareLayout />}>
              <Route path={routes.welcome} element={<Welcome />} />
              <Route path={routes.story} element={<ChooseStory />} />
              <Route path={routes.privacy} element={<PrivacySetup />} />
              <Route path={routes.lock} element={<Lock />} />
            </Route>
            {/* Safety has no shell and no floating help button: it shows help actions itself */}
            <Route path={routes.safety} element={<Safety />} />
            <Route element={<Layout />}>
              <Route path={routes.home} element={<Home />} />
              <Route path={routes.journey} element={<MyJourney />} />
              <Route path={routes.checkin} element={<CheckIn />} />
              <Route path={routes.result} element={<Result />} />
              <Route path={routes.cards} element={<Cards />} />
              <Route path={`${routes.cards}/:id`} element={<CardDetail />} />
              <Route path={routes.talk} element={<Talk />} />
              <Route path={routes.sayit} element={<SayItForMe />} />
              <Route path={routes.memory} element={<Memory />} />
              <Route path={routes.help} element={<GetHelp />} />
              <Route path={routes.settings} element={<Settings />} />
            </Route>
            <Route path="*" element={<Navigate to={routes.home} replace />} />
          </Routes>
        </Suspense>
      </RouteGuard>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <ToastProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ThemedRoutes />
        </BrowserRouter>
      </ToastProvider>
    </AppProvider>
  );
}
