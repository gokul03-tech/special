import React, { useEffect, useState, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';
import { useLocalStorage } from './utils/storage';
import AgreementPage from './components/AgreementPage';
import FunnyHeartChallenge from './components/FunnyHeartChallenge';
import TeddyWelcome from './components/TeddyWelcome';
import OpeningExperience from './components/OpeningExperience';
import Navbar from './components/Navbar';
import FloatingAtmosphere from './components/FloatingAtmosphere';

import HomePage from './pages/HomePage';
import OurStoryPage from './pages/OurStoryPage';
import GalleryPage from './pages/GalleryPage';
import SecretMessagesPage from './pages/SecretMessagesPage';

const NewYearPage = lazy(() => import('./pages/NewYearPage'));

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="relative z-10 mx-auto max-w-xl px-4 py-24 text-center">
      <Heart className="mx-auto h-10 w-10 text-roseRed fill-roseRed/40" />
      <h1 className="mt-4 font-serif text-4xl font-semibold text-crimson">
        This Little Star Was Not Found
      </h1>
      <p className="mt-3 text-sm text-crimson/75">
        Let us take you right back to the heart of Azghai’s universe.
      </p>
      <Link to="/" className="btn-romantic mt-6">
        Return Home
      </Link>
    </div>
  );
}

const AGREEMENT_SESSION_KEY = 'azghai_agreement_accepted_v1';
const HEART_CHALLENGE_SESSION_KEY = 'azghai_heart_challenge_v1';
const TEDDY_SESSION_KEY = 'azghai_teddy_welcomed_v1';

function AppShell() {
  const [hasAcceptedAgreement, setHasAcceptedAgreement] = useState(() => {
    try {
      return window.sessionStorage.getItem(AGREEMENT_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [hasPassedHeartChallenge, setHasPassedHeartChallenge] = useState(() => {
    try {
      return window.sessionStorage.getItem(HEART_CHALLENGE_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [hasMetTeddy, setHasMetTeddy] = useState(() => {
    try {
      return window.sessionStorage.getItem(TEDDY_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [hasOpenedIntro, setHasOpenedIntro] = useLocalStorage('azghai_intro_opened_v2', false);

  const acceptAgreement = () => {
    try {
      window.sessionStorage.setItem(AGREEMENT_SESSION_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
    setHasAcceptedAgreement(true);
  };

  const completeHeartChallenge = () => {
    try {
      window.sessionStorage.setItem(HEART_CHALLENGE_SESSION_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
    setHasPassedHeartChallenge(true);
  };

  const completeTeddyWelcome = () => {
    try {
      window.sessionStorage.setItem(TEDDY_SESSION_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
    setHasMetTeddy(true);
  };

  const backToAgreement = () => {
    try {
      window.sessionStorage.removeItem(AGREEMENT_SESSION_KEY);
      window.sessionStorage.removeItem(HEART_CHALLENGE_SESSION_KEY);
    } catch {
      // Ignore storage restrictions
    }
    setHasAcceptedAgreement(false);
    setHasPassedHeartChallenge(false);
  };

  const replayIntro = () => {
    try {
      window.sessionStorage.removeItem(HEART_CHALLENGE_SESSION_KEY);
      window.sessionStorage.removeItem(TEDDY_SESSION_KEY);
    } catch {
      // Ignore storage restrictions
    }
    setHasPassedHeartChallenge(false);
    setHasMetTeddy(false);
    setHasOpenedIntro(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const replayFromAgreement = () => {
    try {
      window.sessionStorage.removeItem(AGREEMENT_SESSION_KEY);
      window.sessionStorage.removeItem(HEART_CHALLENGE_SESSION_KEY);
      window.sessionStorage.removeItem(TEDDY_SESSION_KEY);
    } catch {
      // Ignore storage restrictions
    }
    setHasAcceptedAgreement(false);
    setHasPassedHeartChallenge(false);
    setHasMetTeddy(false);
    setHasOpenedIntro(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!hasAcceptedAgreement) {
    return (
      <div className="min-h-screen bg-crimson bg-cinematic-mesh text-ivory">
        <AgreementPage onAccepted={acceptAgreement} />
      </div>
    );
  }

  if (!hasPassedHeartChallenge) {
    return (
      <div className="min-h-screen bg-wine bg-cinematic-mesh text-ivory">
        <FunnyHeartChallenge onComplete={completeHeartChallenge} onBack={backToAgreement} />
      </div>
    );
  }

  if (!hasMetTeddy) {
    return (
      <div className="min-h-screen bg-burgundy bg-cinematic-mesh text-ivory">
        <TeddyWelcome onComplete={completeTeddyWelcome} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative bg-ivory bg-romantic-mesh text-crimson">
      <ScrollToTop />

      <AnimatePresence>
        {!hasOpenedIntro && (
          <OpeningExperience onComplete={() => setHasOpenedIntro(true)} />
        )}
      </AnimatePresence>

      <FloatingAtmosphere density="sparse" />

      <Navbar onReplayIntro={replayIntro} />

      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<HomePage onReplayIntro={replayIntro} />} />
            <Route path="/our-story" element={<OurStoryPage onReplayIntro={replayIntro} />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/secret-messages" element={<SecretMessagesPage />} />
            <Route path="/new-year" element={<NewYearPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>

      <footer className="relative z-10 border-t border-gold/25 py-6 px-4 text-center text-xs text-ivory/80 bg-wine">
        <p className="font-serif text-base text-ivory">
          A World For Azghai ❤️ — From a Java Lab to a Lifetime
        </p>
        <button
          type="button"
          onClick={replayFromAgreement}
          className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-crimson/80 px-3.5 py-1.5 text-[11px] font-medium text-gold hover:bg-gold hover:text-wine transition-colors"
        >
          <RotateCcw className="h-3 w-3" />
          Replay Agreement &amp; Welcome
        </button>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
