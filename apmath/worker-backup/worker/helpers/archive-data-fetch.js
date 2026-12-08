import delivery from '../../../../archive/archive-data-delivery.js';

export function archiveDataFetcher(env) {
  if (env.ARCHIVE2_ASSETS) return (url, init) => env.ARCHIVE2_ASSETS.fetch(url, init);
  const base = String(env.ARCHIVE_PUBLIC_BASE_URL || 'https://icefoxtail.github.io/AP------/archive').replace(/\/+$/, '') + '/';
  return delivery.createReader({
    archiveBase: base,
    async fetcher(url, init = {}) {
      // Send the options supported by the deployed Workers compatibility date.
      const { cache, redirect, integrity, ...rest } = init;
      const response = await fetch(url, {
        ...rest,
        ...(cache === 'no-store' || cache === 'no-cache' ? { cache } : {}),
        ...(redirect ? { redirect: redirect === 'error' ? 'manual' : redirect } : {}),
      });
      if (redirect === 'error' && response.status >= 300 && response.status < 400)
        throw new Error('ARCHIVE_DATA_REDIRECT');
      return response;
    },
  }).fetch;
}
