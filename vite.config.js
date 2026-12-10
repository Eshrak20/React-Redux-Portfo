import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path'; // <-- required for alias
import { mkdir, readFile, writeFile } from 'node:fs/promises';

import { projectMetadata } from './src/components/SEO/projectMetadata.js';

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

async function getProjects(apiUrl) {
  const projects = [];
  if (!apiUrl) return projects;
  try {
    for (let page = 1; ; page++) {
      const url = new URL(apiUrl.replace(/\/+$/, '') + '/projects');
      url.search = new URLSearchParams({ page, per_page: 100 });
      const response = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const { data, meta } = await response.json();
      projects.push(...data.filter(project => project.slug && !['.', '..'].includes(project.slug)));
      if (!data.length || page >= (meta?.last_page || 1)) break;
    }
  } catch (error) {
    console.warn('Project SEO entries could not all be loaded:', error.message);
  }
  return projects;
}

async function writeProjectPages(directory, projects) {
  const template = await readFile(path.join(directory, 'index.html'), 'utf8');
  for (const project of projects) {
    const slug = encodeURIComponent(project.slug);
    const canonical = SITE_URL + '/projects/' + slug;
    const [title, description] = projectMetadata(project).map(escapeXml);
    const page = template
      .replace(/<title>.*?<\/title>/, () => '<title>' + title + '</title>')
      .replace(/((?:name|property)="(?:og:title|twitter:title)" content=")[^"]*/g, (_, prefix) => prefix + title)
      .replace(/((?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/g, (_, prefix) => prefix + description)
      .replace(/(rel="canonical" href="|property="og:url" content=")[^"]*/g, (_, prefix) => prefix + escapeXml(canonical))
      .replace(/<link rel="amphtml"[^>]*>/, '');
    const folder = path.join(directory, 'projects', slug);
    await mkdir(folder, { recursive: true });
    await writeFile(path.join(folder, 'index.html'), page);
  }
}

function createSitemap(blogs, projects) {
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
    ...projects.map(project => SITE_URL + "/projects/" + encodeURIComponent(project.slug)),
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
    const [blogs, projects] = await Promise.all([getPublishedBlogs(apiUrl), getProjects(apiUrl)]);
    await mkdir(directory, { recursive: true });
    await Promise.all([
      writeFile(path.join(directory, 'feed.xml'), createRssFeed(blogs)),
      writeFile(path.join(directory, 'sitemap.xml'), createSitemap(blogs, projects)),
      writeProjectPages(directory, projects),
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
