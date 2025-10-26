export default async function sitemap(){
  const base = 'https://agentic-0d251850.vercel.app';
  return [
    { url: `${base}/`, changefreq: 'weekly', priority: 1.0 },
    { url: `${base}/cakes`, changefreq: 'weekly', priority: 0.9 },
    { url: `${base}/cart`, changefreq: 'monthly', priority: 0.6 },
    { url: `${base}/checkout`, changefreq: 'monthly', priority: 0.6 },
    { url: `${base}/admin`, changefreq: 'monthly', priority: 0.4 },
  ];
}
