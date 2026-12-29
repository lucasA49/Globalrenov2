// Pages du blog envoyées en HTML complet : les robots de ChatGPT, Claude ou
// Perplexity n'exécutent pas le JavaScript et ne verraient sinon qu'une page vide.
// Le navigateur affiche ensuite la version React (voir src/main.jsx), qui
// réutilise les données du bloc #blog-data au lieu de rappeler l'API.
const SITE = 'https://globalreno-renovation.fr';
const BUSINESS_ID = `${SITE}/#entreprise`;

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ESCAPES[c]);
// Dans une balise <script>, « </script> » ne doit jamais apparaître tel quel.
const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c');
// SQLite enregistre « 2026-12-28 16:40:00 » en UTC.
const iso = (date) => (date ? `${date.replace(' ', 'T').replace(/Z$/, '')}Z` : undefined);
const frDate = (date) =>
  new Date(iso(date)).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' });
// Même numéro que IMG_VERSION dans src/lib/image.js : l'image n'est alors téléchargée qu'une fois.
const versioned = (url) => (url.startsWith('/img/') ? `${url}?v=2` : url);
const absolute = (url) => (url ? new URL(url, SITE).href : `${SITE}/globalreno.png`);

function page(template, { title, description, path, type, image, schemas, body, data }) {
  const head = [
    `<title data-prerender>${esc(title)}</title>`,
    `<meta data-prerender name="description" content="${esc(description)}">`,
    '<meta data-prerender name="robots" content="index, follow">',
    `<link data-prerender rel="canonical" href="${esc(SITE + path)}">`,
    `<meta data-prerender property="og:title" content="${esc(title)}">`,
    `<meta data-prerender property="og:description" content="${esc(description)}">`,
    `<meta data-prerender property="og:type" content="${type}">`,
    `<meta data-prerender property="og:url" content="${esc(SITE + path)}">`,
    `<meta data-prerender property="og:image" content="${esc(image)}">`,
    '<meta data-prerender property="og:site_name" content="Global Réno">',
    ...schemas.map((s) => `<script data-prerender type="application/ld+json">${json(s)}</script>`),
  ].join('\n    ');

  // Remplacements par fonction : un « $ » dans un article n'est pas interprété.
  return template
    .replace(/<meta data-prerender name="description"[^>]*>\s*/, '')
    .replace(/<title[^>]*>[\s\S]*?<\/title>/, () => head)
    .replace(
      '<div id="root"></div>',
      () => `<div id="root" data-blog>${body}</div>\n    <script type="application/json" id="blog-data">${json(data)}</script>`
    );
}

const NAV = `<nav class="text-sm"><a href="/">Accueil</a> › <a href="/blog">Blog</a></nav>`;
const CONTACT = `<p><a href="/contact">Demander un devis gratuit</a> ou appeler le <a href="tel:+33682312459">06 82 31 24 59</a>. Agences : <a href="/">Cholet (49)</a> et <a href="/agence-plabennec">Plabennec (29)</a>.</p>`;
const wrap = (html) => `<main class="max-w-4xl mx-auto px-6 pt-28 pb-12 space-y-6">${html}</main>`;
const links = (articles) =>
  articles.map((a) => `<li><a href="/blog/${esc(a.slug)}">${esc(a.title)}</a>${a.excerpt ? ` : ${esc(a.excerpt)}` : ''}</li>`).join('');

function renderArticle(template, { article, related }) {
  const path = `/blog/${article.slug}`;
  const title = article.metaTitle || `${article.title} | Global Réno`;
  const description = article.metaDescription || article.excerpt || article.title;
  const image = absolute(article.image);
  const content = article.content.replace(/<script[\s\S]*?<\/script>/gi, '');

  return page(template, {
    title,
    description,
    path,
    type: 'article',
    image,
    schemas: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article.title,
        description,
        image,
        datePublished: iso(article.createdAt),
        dateModified: iso(article.updatedAt),
        inLanguage: 'fr-FR',
        author: { '@id': BUSINESS_ID },
        publisher: { '@id': BUSINESS_ID },
        mainEntityOfPage: `${SITE}${path}`,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
          { '@type': 'ListItem', position: 3, name: article.title, item: `${SITE}${path}` },
        ],
      },
    ],
    body: wrap(`${NAV}
      <article>
        <h1 class="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">${esc(article.title)}</h1>
        <p class="text-sm text-gray-500">Publié le ${frDate(article.createdAt)}, mis à jour le ${frDate(article.updatedAt)}</p>
        ${article.excerpt ? `<p class="text-xl text-gray-500 my-6">${esc(article.excerpt)}</p>` : ''}
        ${article.image ? `<img src="${esc(versioned(article.image))}" alt="${esc(article.imageAlt || article.title)}" class="w-full h-64 md:h-96 object-cover rounded-2xl mb-10">` : ''}
        <div class="prose prose-lg max-w-none">${content}</div>
      </article>
      ${related.length ? `<h2>Articles liés</h2><ul>${links(related)}</ul>` : ''}
      ${CONTACT}`),
    data: { article, related },
  });
}

function renderList(template, list) {
  return page(template, {
    title: 'Blog rénovation : conseils façade, isolation, toiture | Global Réno',
    description:
      'Conseils et guides de Global Réno pour vos travaux de façade, isolation, toiture et peinture, à Cholet (49) et Plabennec (29).',
    path: '/blog',
    type: 'website',
    image: `${SITE}/globalreno.png`,
    schemas: [],
    body: wrap(`<h1 class="text-4xl font-extrabold">Blog rénovation</h1>
      <p>Conseils sur la façade, l'isolation, la toiture et la peinture.</p>
      <ul>${links(list.articles)}</ul>
      ${CONTACT}`),
    data: list,
  });
}

module.exports = { renderArticle, renderList };
