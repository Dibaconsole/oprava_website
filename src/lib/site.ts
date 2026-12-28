/**
 * Staging mode: shows the planned routes in the menu and footer,
 * and asks search engines not to index the site.
 * Set to false once the content and capability claims are approved for publication.
 */
export const STAGING = true;

/** Production sign-in URL to be confirmed. */
export const LOGIN_URL = '#client-login';

/** Receives the demo requests. */
export const FORM_ENDPOINT = 'https://formspree.io/f/mpqeonvj';

/** Public address, used for absolute links in share previews. Follows the custom domain once Vercel has one. */
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'https://oprava-website.vercel.app';
