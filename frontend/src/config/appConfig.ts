/**
 * Centralized application domain and API configuration.
 * Ensures consistent URL normalization across REST endpoints, OAuth popups, and SEO metadata.
 */

export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://greenmart.thephung.io.vn'
).replace(/\/+$/, '');

const rawApiUrl = (
  import.meta.env.VITE_API_URL || 'https://green-mart-api.onrender.com/api'
).replace(/\/+$/, '');

/** Normalized API root (always ends with `/api`, never `/api/api`) */
export const API_BASE_URL = rawApiUrl.endsWith('/api') ? rawApiUrl : `${rawApiUrl}/api`;

/** Origin of the backend server without `/api` suffix (used for postMessage origin validation) */
export const API_ORIGIN = API_BASE_URL.replace(/\/api$/, '');
