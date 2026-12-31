/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ResumePage } from './pages/ResumePage';
import { BioDataPage } from './pages/BioDataPage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { FrameSelectionPage } from './pages/FrameSelectionPage';
import {
  clearActiveSession,
  createEmptyGuestPortfolio,
  loadActiveSession,
  loadUserPortfolioData,
  resetUserPortfolioData,
  saveUserPortfolioData,
} from './lib/storage';
import { ActiveSession, PageRoute, PortfolioData } from './types/portfolio';

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (
    hash === 'resume' ||
    hash === 'biodata' ||
    hash === 'contact' ||
    hash === 'login' ||
    hash === 'register' ||
    hash === 'frames'
  ) {
    return hash;
  }
  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromHash());
  const previousRouteRef = useRef<PageRoute>('home');
  const [session, setSession] = useState<ActiveSession | null>(() => loadActiveSession());
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(() => {
    const active = loadActiveSession();
    return active ? loadUserPortfolioData(active) : createEmptyGuestPortfolio();
  });

  const handleNavigate = useCallback(
    (next: PageRoute) => {
      if (next === 'frames' && route !== 'frames') {
        previousRouteRef.current = route;
      }
      const targetHash = next === 'home' ? '#/' : `#/${next}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [route]
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const brandName = session
    ? portfolioData.displayName || `${session.firstName} ${session.lastName}`.trim() || 'My Portfolio'
    : 'Portfolio Portal';

  useEffect(() => {
    const labels: Record<PageRoute, string> = {
      home: `Home — ${brandName} | Portfolio & Resume`,
      resume: `Resume — ${brandName} | Curriculum Vitae`,
      biodata: `Bio-data — ${brandName} | Formal Personal Record`,
      contact: `Contact — ${brandName} | Get in Touch`,
      login: 'Login — Sign In | Portfolio Portal',
      register: 'Register — Sign Up | Portfolio Portal',
      frames: `Frame Selection — ${brandName} | Choose a Frame`,
    };
    document.title = labels[route];
  }, [route, brandName]);

  const handleSignedIn = useCallback((nextSession: ActiveSession) => {
    setSession(nextSession);
    setPortfolioData(loadUserPortfolioData(nextSession));
  }, []);

  const handleUpdatePortfolio = useCallback(
    (next: PortfolioData) => {
      if (!session) return;
      setPortfolioData(next);
      saveUserPortfolioData(session.userId, next);
    },
    [session]
  );

  const handleResetPortfolio = useCallback(() => {
    if (session) {
      setPortfolioData(resetUserPortfolioData(session));
    } else {
      setPortfolioData(createEmptyGuestPortfolio());
    }
  }, [session]);

  const handleSignOut = useCallback(() => {
    clearActiveSession();
    setSession(null);
    setPortfolioData(createEmptyGuestPortfolio());
    handleNavigate('login');
  }, [handleNavigate]);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-light-surface text-light-on-surface font-body">
      <Navbar
        currentRoute={route}
        onNavigate={handleNavigate}
        displayName={brandName}
        session={session}
        onSignOut={handleSignOut}
      />

      <main key={route} className="flex-1 flex flex-col page-transition">
        {route === 'home' && (
          <HomePage data={portfolioData} session={session} onNavigate={handleNavigate} />
        )}
        {route === 'resume' && (
          <ResumePage
            data={portfolioData}
            session={session}
            onUpdateData={handleUpdatePortfolio}
            onResetData={handleResetPortfolio}
          />
        )}
        {route === 'biodata' && (
          <BioDataPage
            data={portfolioData}
            session={session}
            onUpdateData={handleUpdatePortfolio}
          />
        )}
        {route === 'contact' && <ContactPage data={portfolioData} session={session} />}
        {route === 'login' && (
          <LoginPage
            data={portfolioData}
            onNavigate={handleNavigate}
            onSignedIn={handleSignedIn}
          />
        )}
        {route === 'register' && <RegisterPage data={portfolioData} onNavigate={handleNavigate} />}
        {route === 'frames' && (
          <FrameSelectionPage
            data={portfolioData}
            onBack={() => handleNavigate(previousRouteRef.current)}
          />
        )}
      </main>

      <Footer displayName={brandName} onNavigate={handleNavigate} />
    </div>
  );
}
