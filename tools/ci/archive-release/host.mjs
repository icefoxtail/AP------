// Deployment-neutral adapters. Nothing in the current Pages shell, Worker or
// service worker imports this module. Mount only with the dedicated release DB.
import delivery from '../../../archive/archive-data-delivery.js';
import { openReader } from './reader.mjs';

export const CURRENT = '/api/archive-release/v1/current';

export async function currentResponse(request, binding) {
  const url = new URL(request.url);
  const headers = { 'Cache-Control': 'no-store', 'Content-Type': 'application/json' };
  if (request.method !== 'GET' || url.pathname !== CURRENT || url.search)
    return new Response(null, { status: 404, headers });
  const db = binding.withSession ? binding.withSession('first-primary') : binding;
  const row = await db.prepare('SELECT envelope FROM release_head WHERE singleton=1').first();
  return new Response(row?.envelope ?? null, { status:row?.envelope ? 200 : 503, headers });
}

// Accept browser and Worker archive URLs, never another origin, user-controlled
// destination, arbitrary request headers or legacy path fallback.
export async function openArchive({ archiveBase, ...options }) {
  const base = new URL(archiveBase);
  if (!base.pathname.endsWith('/archive/')) throw Error('ARCHIVE_BASE_REQUIRED');
  const reader = await openReader({ ...options, delivery });
  const logical = input => {
    const url = new URL(input?.url ?? input, base);
    if (url.username || url.password || url.origin !== base.origin || !url.pathname.startsWith(base.pathname))
      throw Error('OUTSIDE_ARCHIVE');
    const parts = url.pathname.slice(base.pathname.length).split('/').map(decodeURIComponent);
    if (parts.some(p => !p || p.includes('/') || p.includes('\\') || p === '.' || p === '..')) throw Error('INVALID_PATH');
    return 'archive/' + parts.join('/');
  };
  const source = path => reader.bytes(logical(path));
  return Object.freeze({
    release: reader.release,
    fetch(input, init = {}) {
      return reader.fetch(logical(input), { method:init.method ?? input?.method, signal:init.signal ?? input?.signal });
    },
    async image(input) {
      const path = logical(input);
      if (!path.startsWith('archive/assets/images/')) throw Error('INVALID_IMAGE_PATH');
      return new Blob([await reader.bytes(path)], {type:delivery.contentType(path)});
    },
    async loadScript(input) {
      const path = logical(input);
      if (!path.endsWith('.js') || !delivery.isPublicDataPath(path)) throw Error('INVALID_SCRIPT_PATH');
      const blob = new Blob([await source(input)], {type:delivery.contentType(path)});
      const url = URL.createObjectURL(blob);
      try {
        await new Promise((resolve,reject) => {
          const script = document.createElement('script');
          script.onload = () => { script.remove(); resolve(); };
          script.onerror = () => { script.remove(); reject(Error('ARCHIVE_SCRIPT_FAILED')); };
          script.src = url;
          document.head.appendChild(script);
        });
      } finally { URL.revokeObjectURL(url); }
    },
  });
}
