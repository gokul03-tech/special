import React, { useEffect, useState } from 'react';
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
      <Heart className="mx-auto h-10 w-10 text-rose fill-rose/40" />
      <h1 className="mt-4 font-serif text-4xl font-semibold text-plum">
        This Little Star Was Not Found
      </h1>
      <p className="mt-3 text-sm text-plum/75">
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
      <div className="min-h-screen bg-cream bg-romantic-mesh text-plum">
        <AgreementPage onAccepted={acceptAgreement} />
      </div>
    );
  }

  if (!hasPassedHeartChallenge) {
    return (
      <div className="min-h-screen bg-blush text-plum">
        <FunnyHeartChallenge onComplete={completeHeartChallenge} onBack={backToAgreement} />
      </div>
    );
  }

  if (!hasMetTeddy) {
    return (
      <div className="min-h-screen bg-blush text-plum">
        <TeddyWelcome onComplete={completeTeddyWelcome} />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative bg-cream bg-romantic-mesh text-plum">
      <ScrollToTop />

      <AnimatePresence>
        {!hasOpenedIntro && (
          <OpeningExperience onComplete={() => setHasOpenedIntro(true)} />
        )}
      </AnimatePresence>

      <FloatingAtmosphere density="sparse" />

      <Navbar onReplayIntro={replayIntro} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onReplayIntro={replayIntro} />} />
          <Route path="/our-story" element={<OurStoryPage onReplayIntro={replayIntro} />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/secret-messages" element={<SecretMessagesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <footer className="relative z-10 border-t py-6 px-4 text-center text-xs border-white/60 text-plum/65 bg-cream/60">
        <p className="font-serif text-base">
          A World For Azghai ❤️ — From a Java Lab to a Lifetime
        </p>
        <button
          type="button"
          onClick={replayFromAgreement}
          className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-rosegold/30 bg-white/75 px-3.5 py-1 text-[11px] font-medium text-plum/80 hover:bg-blush/60 transition-colors"
        >
          <RotateCcw className="h-3 w-3 text-rosegold" />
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
