import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const ssrDir = path.resolve(rootDir, 'dist-ssr');

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildSeoJsonLd(page) {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: page.metaTitle,
        description: page.metaDescription,
        url: page.canonical,
        inLanguage: 'bn',
        isPartOf: {
          '@type': 'WebSite',
          name: 'Deenora (দিনোরা)',
          url: 'https://tech.deenora.app/',
        },
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Deenora',
        alternateName: 'দিনোরা / দ্বীনোরা',
        url: page.canonical,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Android, Web',
        description: page.metaDescription,
        offers: {
          '@type': 'AggregateOffer',
          lowPrice: '50',
          highPrice: '400',
          priceCurrency: 'BDT',
          offerCount: '10',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.questionBn,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answerBn,
          },
        })),
      },
    ],
  };

  return JSON.stringify(graph, null, 2).replace(/<\//g, '<\\/');
}

function buildBlogIndexJsonLd(blogMeta, posts) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: blogMeta.title,
    description: blogMeta.description,
    url: blogMeta.canonical,
    inLanguage: 'bn',
    publisher: {
      '@type': 'Organization',
      name: 'Deenora (দিনোরা)',
      url: 'https://tech.deenora.app',
      logo: {
        '@type': 'ImageObject',
        url: 'https://tech.deenora.app/assets/aistudio/DEENORA_7fc97d6b.png',
      },
    },
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.h1Bn,
      description: post.metaDescription,
      url: post.canonical,
      datePublished: post.publishedDate,
      image: `https://tech.deenora.app${post.coverImage}`,
    })),
  };

  return JSON.stringify(schema, null, 2).replace(/<\//g, '<\\/');
}

function buildBlogPostJsonLd(post) {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.h1Bn,
        alternativeHeadline: post.metaTitle,
        description: post.metaDescription,
        image: `https://tech.deenora.app${post.coverImage}`,
        datePublished: post.publishedDate,
        dateModified: post.publishedDate,
        inLanguage: 'bn',
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': post.canonical,
        },
        author: {
          '@type': 'Organization',
          name: post.authorBn,
          url: 'https://tech.deenora.app',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Deenora (দিনোরা)',
          url: 'https://tech.deenora.app',
          logo: {
            '@type': 'ImageObject',
            url: 'https://tech.deenora.app/assets/aistudio/DEENORA_7fc97d6b.png',
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'হোম',
            item: 'https://tech.deenora.app/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'ব্লগ ও গাইড',
            item: 'https://tech.deenora.app/blog',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.h1Bn,
            item: post.canonical,
          },
        ],
      },
    ],
  };

  return JSON.stringify(graph, null, 2).replace(/<\//g, '<\\/');
}

function applyRouteMeta(html, meta) {
  if (!meta) return html;
  if (!meta.title || !meta.description || !meta.canonical) {
    throw new Error(`Invalid route meta: ${JSON.stringify(meta)}`);
  }

  const titleText = escapeHtmlText(meta.title);
  const titleAttr = escapeAttr(meta.title);
  const descAttr = escapeAttr(meta.description);
  const canonicalAttr = escapeAttr(meta.canonical);

  let next = html;
  next = next.replace(/<title>[\s\S]*?<\/title>/, `<title>${titleText}</title>`);
  next = next.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${descAttr}" />`
  );
  if (meta.keywords) {
    next = next.replace(
      /<meta\s+name="keywords"[\s\S]*?\/>/,
      `<meta name="keywords" content="${escapeAttr(meta.keywords)}" />`
    );
  }
  if (meta.ogType) {
    next = next.replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:type" content="${escapeAttr(meta.ogType)}" />`
    );
  }
  next = next.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonicalAttr}" />`
  );
  next = next.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonicalAttr}" />`
  );
  next = next.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${titleAttr}" />`
  );
  next = next.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${descAttr}" />`
  );
  next = next.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${titleAttr}" />`
  );
  next = next.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${descAttr}" />`
  );
  if (meta.jsonLd) {
    next = next.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">\n${meta.jsonLd}\n    </script>`
    );
  }
  return next;
}

async function run() {
  const templatePath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing client build template at ${templatePath}`);
  }

  const ssrEntryCandidates = ['entry-server.js', 'entry-server.mjs', 'entry-server.cjs']
    .map((f) => path.resolve(ssrDir, f))
    .filter((p) => fs.existsSync(p));

  if (ssrEntryCandidates.length === 0) {
    throw new Error(`Missing SSR bundle in ${ssrDir}`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const {
    render,
    SEO_LANDING_ROUTES,
    SEO_LANDING_PAGES,
    BLOG_INDEX_META,
    BLOG_POST_ROUTES,
    BLOG_POSTS,
  } = await import(pathToFileURL(ssrEntryCandidates[0]).href);

  const allBlogPosts = BLOG_POST_ROUTES.map((r) => BLOG_POSTS[r]);

  const routes = [
    {
      url: '/',
      outFile: path.resolve(distDir, 'index.html'),
      meta: null,
    },
    {
      url: '/privacy',
      outFile: path.resolve(distDir, 'privacy', 'index.html'),
      meta: {
        title: 'প্রাইভেসী পলিসি — Deenora (দিনোরা / দ্বীনোরা)',
        description:
          'Deenora (দিনোরা / দ্বীনোরা) প্রাইভেসী পলিসি। জানুন কীভাবে আমরা সর্বোচ্চ সতর্কতায় আপনার শিক্ষাপ্রতিষ্ঠানের তথ্য সংরক্ষণ, সুরক্ষা ও পরিচালনা করি।',
        canonical: 'https://tech.deenora.app/privacy',
      },
    },
    ...SEO_LANDING_ROUTES.map((route) => {
      const page = SEO_LANDING_PAGES[route];
      const slug = route.replace(/^\/+/, '');
      return {
        url: route,
        outFile: path.resolve(distDir, slug, 'index.html'),
        meta: {
          title: page.metaTitle,
          description: page.metaDescription,
          keywords: page.keywords,
          canonical: page.canonical,
          jsonLd: buildSeoJsonLd(page),
        },
      };
    }),
    {
      url: '/blog',
      outFile: path.resolve(distDir, 'blog', 'index.html'),
      meta: {
        title: BLOG_INDEX_META.title,
        description: BLOG_INDEX_META.description,
        keywords: BLOG_INDEX_META.keywords,
        canonical: BLOG_INDEX_META.canonical,
        ogType: 'website',
        jsonLd: buildBlogIndexJsonLd(BLOG_INDEX_META, allBlogPosts),
      },
    },
    ...BLOG_POST_ROUTES.map((route) => {
      const post = BLOG_POSTS[route];
      return {
        url: route,
        outFile: path.resolve(distDir, 'blog', post.slug, 'index.html'),
        meta: {
          title: post.metaTitle,
          description: post.metaDescription,
          keywords: post.keywords,
          canonical: post.canonical,
          ogType: 'article',
          jsonLd: buildBlogPostJsonLd(post),
        },
      };
    }),
  ];

  const rootPlaceholder = '<div id="root"></div>';
  if (!template.includes(rootPlaceholder)) {
    throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html');
  }

  for (const route of routes) {
    const appHtml = render(route.url);
    const pageHtml = applyRouteMeta(
      template.replace(rootPlaceholder, `<div id="root">${appHtml}</div>`),
      route.meta
    );

    fs.mkdirSync(path.dirname(route.outFile), { recursive: true });
    fs.writeFileSync(route.outFile, pageHtml, 'utf-8');
    console.log(
      `[prerender] Generated ${path.relative(rootDir, route.outFile)} (${pageHtml.length} bytes)`
    );
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
