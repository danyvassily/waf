import { describe, expect, it } from 'vitest';
import { SEO_METADATA, serializeJsonLd } from '@/data/seo';

describe('SEO metadata contract', () => {
  it('keeps distinct titles and descriptions for the three commercial pages', () => {
    const commercial = [SEO_METADATA.home, SEO_METADATA.menu, SEO_METADATA.about];

    expect(new Set(commercial.map((metadata) => metadata.title)).size).toBe(3);
    expect(new Set(commercial.map((metadata) => metadata.description)).size).toBe(3);
    expect(new Set(commercial.map((metadata) => metadata.ogTitle)).size).toBe(3);
    expect(new Set(commercial.map((metadata) => metadata.ogDescription)).size).toBe(3);
  });

  it('provides valid JSON-LD for every page and noindex/nofollow for notFound', () => {
    for (const metadata of Object.values(SEO_METADATA)) {
      const parsed = JSON.parse(serializeJsonLd(metadata.jsonLd)) as Record<string, unknown>;
      expect(parsed['@context']).toBe('https://schema.org');
      expect(typeof parsed['@type']).toBe('string');
    }

    expect(SEO_METADATA.notFound.robots).toBe('noindex, nofollow');
  });

  it('escapes less-than characters in serialized JSON-LD', () => {
    const serialized = serializeJsonLd({ value: '</script><script>alert(1)</script>' });

    expect(serialized).toBe('{"value":"\\u003c/script>\\u003cscript>alert(1)\\u003c/script>"}');
    expect(serialized).not.toContain('<');
  });
});
