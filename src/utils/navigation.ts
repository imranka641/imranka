const PRIVACY_PATHS = [
  '/privacy-policy',
  '/makecv-privacy-policy',
  '/makecv/privacy-policy',
];

const TERMS_PATHS = [
  '/terms-of-service',
  '/terms',
  '/makecv-terms-of-service',
  '/makecv/terms-of-service',
];

function getNormalizedPath(pathname?: string): string {
  return (pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/'))
    .toLowerCase()
    .replace(/\/+$/, '');
}

function getNormalizedHash(hash?: string): string {
  return (hash ?? (typeof window !== 'undefined' ? window.location.hash : '')).toLowerCase();
}

export function isPrivacyPolicyRoute(pathname?: string, hash?: string): boolean {
  const path = getNormalizedPath(pathname);
  const currentHash = getNormalizedHash(hash);

  return (
    PRIVACY_PATHS.includes(path) ||
    currentHash === '#privacy-policy' ||
    currentHash === '#makecv-privacy-policy'
  );
}

export function isTermsOfServiceRoute(pathname?: string, hash?: string): boolean {
  const path = getNormalizedPath(pathname);
  const currentHash = getNormalizedHash(hash);

  return (
    TERMS_PATHS.includes(path) ||
    currentHash === '#terms-of-service' ||
    currentHash === '#makecv-terms-of-service'
  );
}

export function navigateToRoute(path: string): void {
  if (typeof window === 'undefined') return;
  if (window.location.pathname !== path || window.location.hash) {
    window.history.pushState({}, '', path);
  }
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'auto' });
}
