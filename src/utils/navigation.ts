const PRIVACY_PATHS = [
  '/privacy-policy',
  '/makecv-privacy-policy',
  '/makecv/privacy-policy',
];

export function isPrivacyPolicyRoute(pathname?: string, hash?: string): boolean {
  const path = (
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '/')
  )
    .toLowerCase()
    .replace(/\/+$/, '');

  const currentHash = (
    hash ?? (typeof window !== 'undefined' ? window.location.hash : '')
  ).toLowerCase();

  return (
    PRIVACY_PATHS.includes(path) ||
    currentHash === '#privacy-policy' ||
    currentHash === '#makecv-privacy-policy'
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
