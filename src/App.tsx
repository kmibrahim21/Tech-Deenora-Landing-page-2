/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import type { Language } from './data/landingContent';
import {
  BLOG_INDEX_ROUTE,
  isBlogPostRoute,
  type BlogRoute,
} from './data/blogPosts';
import { isSeoLandingRoute, type SeoLandingRoute } from './data/seoPages';
import BlogIndexPage from './pages/BlogIndexPage';
import BlogPostPage from './pages/BlogPostPage';
import LandingPage from './pages/LandingPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import SeoLandingPage from './pages/SeoLandingPage';
import { initGA4, trackPageView } from './utils/analytics';

type AppRoute = '/' | '/privacy' | typeof BLOG_INDEX_ROUTE | BlogRoute | SeoLandingRoute;

function normalizePath(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/privacy') return '/privacy';
  if (cleaned === BLOG_INDEX_ROUTE) return BLOG_INDEX_ROUTE;
  if (isBlogPostRoute(cleaned)) return cleaned;
  if (isSeoLandingRoute(cleaned)) return cleaned;
  return '/';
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

  const navigate = (nextPath: string) => {
    const nextRoute = normalizePath(nextPath);
    if (typeof window !== 'undefined' && normalizePath(window.location.pathname) !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    setRoute(nextRoute);
    trackPageView(nextRoute);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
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

  if (route === BLOG_INDEX_ROUTE) {
    return (
      <BlogIndexPage
        lang={lang}
        onChangeLang={setLang}
        onNavigate={navigate}
      />
    );
  }

  if (isBlogPostRoute(route)) {
    return (
      <BlogPostPage
        route={route}
        lang={lang}
        onChangeLang={setLang}
        onNavigate={navigate}
      />
    );
  }

  if (isSeoLandingRoute(route)) {
    return (
      <SeoLandingPage
        route={route}
        lang={lang}
        onChangeLang={setLang}
        onNavigate={navigate}
      />
    );
  }

  return (
    <LandingPage
      lang={lang}
      onChangeLang={setLang}
      onNavigate={navigate}
      onNavigatePrivacy={() => navigate('/privacy')}
    />
  );
}
