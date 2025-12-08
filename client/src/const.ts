export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

// SSR-safe environment variable access
const getEnv = (key: string, fallback: string = "") => {
  // In browser with Vite
  if (typeof import.meta.env !== 'undefined') {
    return import.meta.env[key] || fallback;
  }
  // In Node.js during SSR
  if (typeof process !== 'undefined' && process.env) {
    return process.env[key] || fallback;
  }
  return fallback;
};

export const APP_TITLE = getEnv('VITE_APP_TITLE', 'Anaxa');

export const APP_LOGO = "/anaxa-logo-light-1800w.png";
export const APP_LOGO_DARK = "/anaxa-logo-ondark-1800w.png";

// Generate login URL at runtime so redirect URI reflects the current origin.
export const getLoginUrl = () => {
  const oauthPortalUrl = getEnv('VITE_OAUTH_PORTAL_URL');
  const appId = getEnv('VITE_APP_ID');
  const redirectUri = typeof window !== 'undefined' 
    ? `${window.location.origin}/api/oauth/callback`
    : '/api/oauth/callback';
  const state = btoa(redirectUri);

  const url = new URL(`${oauthPortalUrl}/app-auth`);
  url.searchParams.set("appId", appId);
  url.searchParams.set("redirectUri", redirectUri);
  url.searchParams.set("state", state);
  url.searchParams.set("type", "signIn");

  return url.toString();
};
