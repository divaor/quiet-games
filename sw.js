// The build fills in the version and the file list (see vite.config.ts).
const CACHE = 'quiet-games-040aad47e6ba'
const FILES = ["./","icon-192.png","icon-512.png","icon.svg","manifest.webmanifest","assets/index-DxGnFFbU.js","assets/classic-beginner-DP2Fg2Nm.js","assets/classic-easy-JqJkU6ij.js","assets/classic-expert-CC_Im2Zk.js","assets/classic-hard-CwiSXkn7.js","assets/classic-medium-CfWil_Jv.js","assets/colour-easy-ruIIex4f.js","assets/colour-expert-CBkZhXry.js","assets/colour-hard-RPNX0Imo.js","assets/colour-medium-3_log74N.js","assets/mosaic-easy-cyQ6LGLU.js","assets/mosaic-expert-CibAQ1hj.js","assets/mosaic-hard-CogUbabZ.js","assets/mosaic-medium-DJ_4lf5x.js","assets/pictures-CvNoPmb8.js","assets/figtree-latin-ext-wght-normal-Bvw4GXKz.woff2","assets/figtree-latin-wght-normal-BotCrtXF.woff2","assets/gabarito-extra-wght-normal-CnmPR7Oh.woff2","assets/gabarito-latin-ext-wght-normal-M0s4hi9V.woff2","assets/gabarito-latin-wght-normal-CvFBG7FT.woff2","assets/index-yLZE_pMF.css","assets/worker-Dzqc1LW_.js","assets/classic-easy-CnjSUAfl.js","assets/classic-expert-C0uRx2Rc.js","assets/classic-hard-uKFnabX7.js","assets/classic-medium-D4x_J-0E.js","assets/colour-easy-CZ7seNuY.js","assets/colour-expert-D7d9lwKn.js","assets/colour-hard-BbdEw1zv.js","assets/colour-medium-CnHvdj0E.js","assets/en-Xof8N2Uf.js","assets/es-DcHEaX_m.js","assets/generate-BCpAoHl2.js","assets/generate-BEWC-akd.js","assets/generate-BJViNvK7.js","assets/generate-BPgIIfHq.js","assets/generate-DGs92pAi.js","assets/generate-DKM9Zrbb.js","assets/generate-DMTVTeVV.js","assets/generate-DUI6MWdQ.js","assets/generate-DZGGWd8C.js","assets/generate-eG6Ya9uJ.js","assets/generate-q-07rlIi.js","assets/lexicon-BhDaz43c.js","assets/library-CUICZrLD.js","assets/mosaic-easy-BbM95Q3c.js","assets/mosaic-expert-C4xRqV7x.js","assets/mosaic-hard-BwVOSmby.js","assets/mosaic-medium-6iwJTYEX.js","assets/pictures-CRJPx8OB.js","assets/pictures-DtDU3jvm.js","assets/rng-yzqHPyYZ.js","assets/scene-DmFt7A5I.js"]

// A new version waits until every open page of the old one is closed, so a page
// never loses the files it was built with. "reload" skips the browser's own
// cache, which could otherwise pair an old page with new files.
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(file => new Request(file, { cache: 'reload' })))))
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches
      .keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('quiet-games-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', event => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  // Some servers send "Vary: Origin", which would hide stored files from script tags.
  const stored = key => caches.match(key, { ignoreVary: true })
  // The page itself comes from the network when there is one, so updates arrive.
  event.respondWith(
    request.mode === 'navigate'
      ? fetch(request, { cache: 'no-cache' }).catch(() => stored('./'))
      : stored(request).then(hit => hit ?? fetch(request)),
  )
})
