'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "6b716e69a6a9453932fa8b6ab70d70c7",
"assets/AssetManifest.bin.json": "d35958a581fea617552ea785cd674b7e",
"assets/AssetManifest.json": "7a3f7929d9ed58ae8f0c4234669d3803",
"assets/assets/images/2.0x/welcome_background.png": "ce4c203a683f39db290ad8772ebf359f",
"assets/assets/images/3.0x/welcome_background.png": "eab828e2407473ad751f0a12f11023fe",
"assets/assets/images/86.png": "810d9b5633a90707ca16a732afc132c8",
"assets/assets/images/aot_manga.jpg": "93a9601450b6343692a8513a34bc0eb5",
"assets/assets/images/berserk_manga.jpg": "f4a6c145ee02ea1b99e49272134c197e",
"assets/assets/images/chainsaw_man_manga.jpg": "c62307827e62b98ca106a83cfaacdb77",
"assets/assets/images/demon_slayer.jpg": "0bd591e2c1b6608e476b36f68fe2cb3e",
"assets/assets/images/demon_slayer_manga.jpg": "d1312c78041fdaf1f7aa8f19295178da",
"assets/assets/images/dr_stone_manga.jpg": "2043b5f262214e30bd2b01d8d0a35f17",
"assets/assets/images/fullmetal.jpeg": "fd1cf2d264a87546dc190b2774debcfd",
"assets/assets/images/fullmetal_alchemist.jpg": "d315c76db082480c5bec1bb22c4dadc3",
"assets/assets/images/gintama.jpg": "1fbd9f87696133837623d35d74cadddf",
"assets/assets/images/jujutsu_kaisen.jpg": "149812a4691f868c40007f9bb0daec38",
"assets/assets/images/logo.jpg": "ab771d2f46a6c85745d7832108788e46",
"assets/assets/images/mha_manga.jpg": "088815c5fa150e91883f0280930c8ea7",
"assets/assets/images/monster.jpeg": "4d6171cd84f56f63350a522f727dc4de",
"assets/assets/images/naruto_manga.jpg": "43d67b0ac2bed4de021646eb3ead2028",
"assets/assets/images/one_piece.jpg": "8d66e37714e391afb4b1177c57a73988",
"assets/assets/images/one_piece_manga.jpg": "f277c393450ed37a9c8bca4503574506",
"assets/assets/images/reze.png": "45bf05adb8f6aa4e704ebf1b608a7ad6",
"assets/assets/images/stains_gate.jpg": "d53637877c42d740e359131ad5e13c84",
"assets/assets/images/tokyo_revengers_manga.jpg": "9bdf50f579f231270876f70a20882c67",
"assets/assets/images/umamusume.jpeg": "9a8b235e609cb18a582bdb4071cf26d0",
"assets/assets/images/welcome_background.png": "367206ae63b53f7ec85ae9a5e611b581",
"assets/FontManifest.json": "7b225425785cc750c75565e0da498d09",
"assets/fonts/MaterialIcons-Regular.otf": "83fc0bcd81323a12fd555f964e3f14b1",
"assets/fonts/Orbitron-Bold.ttf": "e0d0468317d267bdcd43f1df80807eaa",
"assets/fonts/Orbitron-Regular.ttf": "f51de0b72e236467e71439339a673e3c",
"assets/NOTICES": "7f673730900047942f728fe9f06d3f75",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "0534e1f4b7964428070cae98367831b5",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "4cefec8c549f24dfef091f026ccc2221",
"/": "4cefec8c549f24dfef091f026ccc2221",
"main.dart.js": "a6f371a1dc6d348e3fef4308da01777e",
"manifest.json": "076f3cf23dbd4a98483c0dd250aa63ea",
"version.json": "e0c1ced2f33096dd5c067993c6530911"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
