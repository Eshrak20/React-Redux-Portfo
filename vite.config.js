import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path'; // <-- required for alias
import { mkdir, writeFile } from 'node:fs/promises';

const SITE_URL = 'https://e.veringroup.com';

function escapeXml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function stripHtml(value = '') {
  return String(value)
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

async function getPublishedBlogs(apiUrl) {
  if (!apiUrl) {
    console.warn('RSS/sitemap blog entries omitted: set VITE_API_URL to the public API base URL.');
    return [];
  }

  try {
    const response = await fetch(
      `${apiUrl.replace(/\/+$/, '')}/blogs?page=1&per_page=100&sort=latest&status=published`,
      { headers: { Accept: 'application/json' } },
    );

    if (!response.ok) {
      throw new Error(`Blog API returned HTTP ${response.status}`);
    }

    const payload = await response.json();
    return Array.isArray(payload?.data) ? payload.data : [];
  } catch (error) {
    console.warn(`RSS/sitemap blog entries could not be loaded: ${error.message}`);
    return [];
  }
}

function createRssFeed(blogs) {
  const items = blogs
    .filter((blog) => blog?.slug)
    .map((blog) => {
      const link = `${SITE_URL}/blogs/${encodeURIComponent(blog.slug)}`;
      const title = stripHtml(blog.title || blog.title_bng || 'Untitled article');
      const description = stripHtml(blog.summary || blog.summary_bng || '');
      const date = blog.published_at || blog.updated_at || blog.created_at;
      const pubDate = date && !Number.isNaN(Date.parse(date))
        ? `<pubDate>${new Date(date).toUTCString()}</pubDate>`
        : '';

      return `<item><title>${escapeXml(title)}</title><link>${escapeXml(link)}</link><guid isPermaLink="true">${escapeXml(link)}</guid>${pubDate}<description>${escapeXml(description)}</description></item>`;
    })
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Eshrak G | Web Development Blog</title>
    <link>${SITE_URL}/blogs</link>
    <description>Articles and development notes from Eshrak G.</description>
    <language>en</language>
    ${items}
  </channel>
</rss>
`;
}

function createSitemap(blogs) {
  const routes = [
    '/',
    '/about',
    '/projects',
    '/testimonial',
    '/contact',
    '/privacy-policy',
    '/terms-conditions',
    '/blogs',
    '/courses',
    '/certifications',
  ];
  const urls = [
    ...routes.map((route) => `${SITE_URL}${route}`),
    ...blogs
      .filter((blog) => blog?.slug)
      .map((blog) => `${SITE_URL}/blogs/${encodeURIComponent(blog.slug)}`),
  ];

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n')}
</urlset>
`;
}

function seoAssetsPlugin(apiUrl) {
  async function writeSeoAssets(directory) {
    const blogs = await getPublishedBlogs(apiUrl);
    await mkdir(directory, { recursive: true });
    await Promise.all([
      writeFile(path.join(directory, 'feed.xml'), createRssFeed(blogs)),
      writeFile(path.join(directory, 'sitemap.xml'), createSitemap(blogs)),
    ]);
  }

  return {
    name: 'seo-assets',
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        if (request.url?.split('?')[0] !== '/feed.xml') {
          next();
          return;
        }

        try {
          const blogs = await getPublishedBlogs(apiUrl);
          response.statusCode = 200;
          response.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
          response.end(createRssFeed(blogs));
        } catch (error) {
          next(error);
        }
      });
    },
    async closeBundle() {
      await writeSeoAssets(path.resolve('dist'));
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiUrl = env.VITE_API_URL || env.VITE_API_BASE_URL || '';

  return {
    plugins: [react(), tailwindcss(), seoAssetsPlugin(apiUrl)],
    resolve: {
      alias: {
        // eslint-disable-next-line no-undef
        '@': path.resolve(__dirname, 'src'), // <-- add this line
      },
    },
  };
});
