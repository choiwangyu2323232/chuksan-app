// 오프라인에서도 열리도록 앱 파일을 저장해 둔다.
// 앱을 고칠 때마다 CACHE 번호를 올리면 폰에 새 판이 반영된다.
const CACHE = 'chuksan-v37';
const ASSETS = ['./', 'index.html', 'data.js', 'pixelFarm.js', 'manifest.webmanifest', 'icon.svg', 'apple-touch-icon.png', 'pwa-192.png', 'pwa-512.png', 'pwa-maskable.png', 'fonts/PretendardVariable.woff2'];
self.addEventListener('install', e => {
  // no-cache: 서버의 새 파일을 확인하고 담는다. 옛 파일이 새 판에 섞이지 않게 한다.
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, {cache: 'no-cache'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // 같은 주소를 쓰는 다른 앱(ielts-routine)의 저장본은 건드리지 않고, 이 앱의 옛 판만 지운다.
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('chuksan-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const mine = () => caches.open(CACHE);
  if (e.request.mode === 'navigate') {
    // 화면은 인터넷이 되면 새 판을 확인해 받고, 안 되면 저장해 둔 것을 쓴다.
    e.respondWith(fetch(e.request.url, {cache: 'no-cache'}).catch(() => mine().then(c => c.match('./'))));
    return;
  }
  e.respondWith(mine().then(c => c.match(e.request, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
