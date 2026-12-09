import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

/** Fecha de la revisión editorial de las páginas que no viven en una colección. */
const STATIC_LASTMOD = "2026-12-08";

type SitemapEntry = {
  path: string;
  lastmod: string;
  changefreq: string;
  priority: string;
};

function siteOrigin(site: URL | undefined): string {
  const raw = site?.href ?? "https://devint.cl/";
  return raw.replace(/\/$/, "");
}

function formatLastmod(date: Date): string {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const GET: APIRoute = async ({ site }) => {
  const origin = siteOrigin(site);

  const [services, posts] = await Promise.all([
    getCollection("services"),
    getCollection("blog"),
  ]);

  const entries: SitemapEntry[] = [
    { path: "/", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "1.0" },
    {
      path: "/servicios",
      lastmod: STATIC_LASTMOD,
      changefreq: "monthly",
      priority: "0.9",
    },
    {
      path: "/servicios/consultoria-tecnologica",
      lastmod: STATIC_LASTMOD,
      changefreq: "monthly",
      priority: "0.9",
    },
    {
      path: "/nosotros",
      lastmod: STATIC_LASTMOD,
      changefreq: "monthly",
      priority: "0.6",
    },
    { path: "/blog", lastmod: STATIC_LASTMOD, changefreq: "weekly", priority: "0.8" },
    {
      path: "/contacto",
      lastmod: STATIC_LASTMOD,
      changefreq: "monthly",
      priority: "0.7",
    },
    {
      path: "/privacidad",
      lastmod: STATIC_LASTMOD,
      changefreq: "yearly",
      priority: "0.3",
    },
  ];

  for (const service of services) {
    const slug = service.id.replace(/\.md$/, "");
    entries.push({
      path: `/servicios/${slug}`,
      lastmod: formatLastmod(service.data.updatedDate ?? service.data.publishDate),
      changefreq: "monthly",
      priority: "0.8",
    });
  }

  for (const post of posts) {
    const slug = post.id.replace(/\.md$/, "");
    entries.push({
      path: `/blog/${slug}`,
      lastmod: formatLastmod(post.data.updatedDate ?? post.data.publishDate),
      changefreq: "monthly",
      priority: "0.7",
    });
  }

  const urls = entries
    .map((entry) => {
      const loc = entry.path === "/" ? `${origin}/` : `${origin}${entry.path}`;
      return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
