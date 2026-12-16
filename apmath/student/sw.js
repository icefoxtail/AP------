// 학생 포털 배포 버전.
// index.html의 STUDENT_APP_VERSION, manifest.json version,
// student-version.json version과 반드시 같은 값으로 올린다.
// 함께 확인할 값: index.html 정적 리소스 ?v= query.
// 한 번에: node tools/bump-student-portal-version.mjs --write (기본 dry-run)
const STUDENT_SW_VERSION = '2026.12.16.3';
const CACHE_NAME = `apmath-student-portal-${STUDENT_SW_VERSION}`;
const CACHE_PREFIX = CACHE_NAME.slice(0, -STUDENT_SW_VERSION.length);

const APP_SHELL = [
  `./?v=${STUDENT_SW_VERSION}`,
  `./index.html?v=${STUDENT_SW_VERSION}`,
  `./manifest.json?v=${STUDENT_SW_VERSION}`,
  `./student-portal.css?v=${STUDENT_SW_VERSION}`,
  `../../archive/exam-grading.js?v=${STUDENT_SW_VERSION}`,
  `../css/student-navigation.css?v=${STUDENT_SW_VERSION}`,
  `../js/student-navigation.js?v=${STUDENT_SW_VERSION}`,
  `./question-quality.js?v=${STUDENT_SW_VERSION}`,
  `../css/question-quality.css?v=${STUDENT_SW_VERSION}`,
  `./icons/icon-192.png?v=${STUDENT_SW_VERSION}`,
  `./icons/icon-512.png?v=${STUDENT_SW_VERSION}`,
  `./icons/apple-touch-icon.png?v=${STUDENT_SW_VERSION}`
];

function cacheSuccessfulResponse(req, response) {
  if (!response || response.status !== 200 || response.type === 'opaque') return response;
  const copy = response.clone();
  caches.open(CACHE_NAME).then(cache => cache.put(req, copy));
  return response;
}

function networkFirst(req, fallbackReq) {
  return fetch(req, { cache: 'no-store' })
    .then(response => cacheSuccessfulResponse(req, response))
    .catch(() => caches.match(req).then(cached => cached || (fallbackReq ? caches.match(fallbackReq) : undefined)));
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);

  if (url.hostname.includes('workers.dev') || url.pathname.includes('/api/')) {
    event.respondWith(fetch(req));
    return;
  }

  if (req.method !== 'GET') {
    event.respondWith(fetch(req));
    return;
  }

  if (url.pathname.endsWith('/student-version.json') || url.pathname.endsWith('/archive/data-release-v1.json')) {
    event.respondWith(fetch(req, { cache: 'no-store' }));
    return;
  }

  if (url.origin === 'https://img.wangjiedu.com' && url.pathname.startsWith('/archive-public/v1/')) {
    event.respondWith(fetch(req));
    return;
  }

  if (req.mode === 'navigate' || req.destination === 'document') {
    event.respondWith(
      networkFirst(req, `./index.html?v=${STUDENT_SW_VERSION}`)
        .then(response => response || caches.match('./index.html'))
    );
    return;
  }

  // 시험지 문항 파일(archive/exams/*.js)은 고치면 학생 화면에 바로 보여야 한다(2026-11-24): 네트워크 먼저, 못 받으면(오프라인) 캐시.
  // 캐시 먼저 분기로 가면 한 번 받은 시험지가 포털 버전을 올릴 때까지 계속 옛 사본으로 나간다. 그림 등 다른 정적 파일은 아래 그대로다.
  // 빌드가 만드는 자료(archive/data/*.json: 같은 유형 색인·조각, 유사 시험지 지도, 그림 갱신 색인)도 같은 부류라 같은 규칙이다(2026-11-29).
  if (/\/archive\/(exams\/.+\.js|data\/.+\.json)$/i.test(url.pathname)) {
    event.respondWith(networkFirst(req));
    return;
  }

  const hasCacheBustQuery =
    url.searchParams.has('v') ||
    url.searchParams.has('t') ||
    url.searchParams.has('ts');

  if (hasCacheBustQuery) {
    event.respondWith(networkFirst(req));
    return;
  }

  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(response => cacheSuccessfulResponse(req, response));
    })
  );
});
