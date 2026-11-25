/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import type { Language } from './data/landingContent';
import LandingPage from './pages/LandingPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import { initGA4, trackPageView } from './utils/analytics';

type AppRoute = '/' | '/privacy';

function normalizePath(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return cleaned === '/privacy' ? '/privacy' : '/';
}

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps = {}) {
  const [route, setRoute] = useState<AppRoute>(() =>
    normalizePath(
      initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/')
    )
  );
  const [lang, setLang] = useState<Language>('bn');

  useEffect(() => {
    initGA4();
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const next = normalizePath(window.location.pathname);
      setRoute(next);
      trackPageView(next);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextRoute: AppRoute) => {
    if (typeof window !== 'undefined' && normalizePath(window.location.pathname) !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    setRoute(nextRoute);
    trackPageView(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (route === '/privacy') {
    return (
      <PrivacyPolicyPage
        lang={lang}
        onChangeLang={setLang}
        onNavigateHome={() => navigate('/')}
      />
    );
  }

  return (
    <LandingPage
      lang={lang}
      onChangeLang={setLang}
      onNavigatePrivacy={() => navigate('/privacy')}
    />
  );
}
