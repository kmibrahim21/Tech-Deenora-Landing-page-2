import { renderToString } from 'react-dom/server';
import App from './App';
import { BLOG_INDEX_META, BLOG_POSTS, BLOG_POST_ROUTES } from './data/blogPosts';
import { SEO_LANDING_PAGES, SEO_LANDING_ROUTES } from './data/seoPages';

export {
  BLOG_INDEX_META,
  BLOG_POSTS,
  BLOG_POST_ROUTES,
  SEO_LANDING_PAGES,
  SEO_LANDING_ROUTES,
};

export function render(url: string): string {
  return renderToString(<App initialPath={url} />);
}
