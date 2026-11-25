/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import type { Language } from './data/landingContent';
import LandingPage from './pages/LandingPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';

type AppRoute = '/' | '/privacy';

function normalizePath(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return cleaned === '/privacy' ? '/privacy' : '/';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [lang, setLang] = useState<Language>('bn');

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (nextRoute: AppRoute) => {
    if (typeof window !== 'undefined' && normalizePath(window.location.pathname) !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    setRoute(nextRoute);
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
