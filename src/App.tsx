import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DemoBanner } from './components/DemoBanner';
import { BareLayout, Layout } from './components/Layout';
import { RouteGuard } from './components/RouteGuard';
import { ToastProvider } from './components/Toast';
import { AppProvider } from './context/AppContext';
import { useTheme } from './hooks/useTheme';
import { routes } from './navigation';
import CardDetail from './pages/CardDetail';
import Cards from './pages/Cards';
import CheckIn from './pages/CheckIn';
import ChooseStory from './pages/ChooseStory';
import GetHelp from './pages/GetHelp';
import Home from './pages/Home';
import Lock from './pages/Lock';
import Memory from './pages/Memory';
import MyJourney from './pages/MyJourney';
import PrivacySetup from './pages/PrivacySetup';
import Result from './pages/Result';
import Safety from './pages/Safety';
import SayItForMe from './pages/SayItForMe';
import Settings from './pages/Settings';
import Talk from './pages/Talk';
import Welcome from './pages/Welcome';

function ThemedRoutes() {
  const glowKey = useTheme();
  return (
    <>
      {glowKey > 0 && <div key={glowKey} className="theme-glow" aria-hidden />}
      <DemoBanner />
      <RouteGuard>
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
      </RouteGuard>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <ToastProvider>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ThemedRoutes />
        </BrowserRouter>
      </ToastProvider>
    </AppProvider>
  );
}
