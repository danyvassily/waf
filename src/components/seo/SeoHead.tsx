import { usePathname } from 'expo-router';
import Head from 'expo-router/head';
import { SEO_METADATA, serializeJsonLd, type SeoPage } from '@/data/seo';

function pageForPathname(pathname: string): SeoPage {
  if (pathname === '/') return 'home';
  if (pathname === '/carte') return 'menu';
  if (pathname === '/a-propos') return 'about';
  return 'notFound';
}

export function SeoHead() {
  const page = pageForPathname(usePathname());
  const metadata = SEO_METADATA[page];

  return (
    <Head>
      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <meta property="og:title" content={metadata.ogTitle} />
      <meta property="og:description" content={metadata.ogDescription} />
      <meta name="robots" content={metadata.robots} />
      <script type="application/ld+json">{serializeJsonLd(metadata.jsonLd)}</script>
    </Head>
  );
}
