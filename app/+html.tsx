import type { PropsWithChildren } from 'react';
import { ScrollViewStyleReset, useServerDocumentContext } from 'expo-router/html';

const GLOBAL_WEB_STYLES = `
  html {
    scroll-behavior: smooth;
    background-color: #160E09;
  }
  body {
    margin: 0;
    background-color: #F4EBE2;
    color: #1A110B;
    font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }
  ::selection {
    background-color: rgba(228, 123, 40, 0.24);
    color: #160E09;
  }
  [id] {
    scroll-margin-top: 96px;
  }
  [data-waf-header="true"] {
    position: sticky;
    top: 0;
    background-color: rgba(22, 14, 9, 0.94);
    -webkit-backdrop-filter: blur(14px);
    backdrop-filter: blur(14px);
    box-shadow: 0 8px 28px rgba(10, 5, 2, 0.24);
  }
  [data-waf-modal-backdrop="true"] {
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
  }
  [data-waf-card="true"] {
    transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease, border-color 220ms ease, background-color 220ms ease;
    will-change: transform;
  }
  [data-waf-card="true"]:hover {
    transform: translateY(-3px);
    border-color: #E47B28;
    box-shadow: 0 14px 30px rgba(22, 14, 9, 0.11);
  }
  [data-waf-media="true"] {
    transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), border-color 220ms ease, box-shadow 220ms ease;
  }
  [data-waf-media="true"]:hover {
    transform: translateY(-3px);
    border-color: rgba(228, 173, 67, 0.65);
    box-shadow: 0 14px 28px rgba(10, 5, 2, 0.32);
  }
  [data-waf-btn] {
    transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms ease, border-color 180ms ease, box-shadow 180ms ease, color 180ms ease;
    cursor: pointer;
  }
  [data-waf-btn="primary"]:hover {
    transform: translateY(-1px);
    background-color: #EE8836;
    box-shadow: 0 10px 24px rgba(228, 123, 40, 0.34);
  }
  [data-waf-btn="darkOutline"]:hover {
    transform: translateY(-1px);
    background-color: rgba(228, 173, 67, 0.14);
    border-color: #F0C468;
  }
  [data-waf-btn="creamOutline"]:hover {
    transform: translateY(-1px);
    background-color: #EFE3D5;
    border-color: #E47B28;
  }
  [data-waf-nav="true"] {
    transition: color 180ms ease, border-color 180ms ease, background-color 180ms ease;
  }
  [data-waf-nav="true"]:hover {
    color: #E4AD43;
    background-color: rgba(228, 173, 67, 0.08);
  }
  [data-waf-chip="true"] {
    transition: background-color 180ms ease, border-color 180ms ease, transform 180ms ease;
    cursor: pointer;
  }
  [data-waf-chip="true"]:hover {
    border-color: #E47B28;
  }
  [data-waf-link="true"] {
    transition: opacity 160ms ease, transform 160ms ease;
  }
  [data-waf-link="true"]:hover {
    opacity: 0.82;
  }
  a:focus-visible,
  button:focus-visible,
  [role="button"]:focus-visible,
  [role="link"]:focus-visible,
  [role="tab"]:focus-visible {
    outline: 3px solid #E47B28;
    outline-offset: 2px;
  }
  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export default function Root({ children }: PropsWithChildren) {
  const { bodyAttributes, bodyNodes, htmlAttributes, headNodes } = useServerDocumentContext();

  return (
    <html {...htmlAttributes} lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#160E09" />
        <link rel="stylesheet" href="/carte.css" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Kaushan+Script&family=Oswald:wght@500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&display=swap"
          rel="stylesheet"
        />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="fr_FR" />
        <meta property="og:site_name" content="WEST AFRICA Restaurant Dijon" />
        <meta property="og:image" content="/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <ScrollViewStyleReset />
        <style dangerouslySetInnerHTML={{ __html: GLOBAL_WEB_STYLES }} />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
