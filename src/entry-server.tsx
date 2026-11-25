import { renderToString } from 'react-dom/server';
import App from './App';
import { SEO_LANDING_PAGES, SEO_LANDING_ROUTES } from './data/seoPages';

export { SEO_LANDING_PAGES, SEO_LANDING_ROUTES };

export function render(url: string): string {
  return renderToString(<App initialPath={url} />);
}
