// Service worker: makes the site work offline.
// Strategy: network first (so a new push always shows up when online), saved copy only when the network fails.
// 3935a2909118 is replaced by tools/build_site_v2.py; a new version removes the old saved copy.
const CACHE = 'qbank-3935a2909118';
const CORE = ["./", "index.html", "app.js", "theme.js", "style.css", "manifest.webmanifest", "favicon.svg", "icon-180.png", "icon-192.png", "icon-512.png", "data/registry.json", "data/all.json", "data/images/l01_hemoglobin_structure_function_p29_15.jpg", "data/images/l01_hemoglobin_structure_function_p9_21.jpg", "data/images/l01_innate_immunity_p31_27.jpg", "data/images/l02_complement_system_p15_24.jpg", "data/images/l02_heme_metabolism_p35_28.jpg", "data/images/l02_heme_metabolism_p8_12.jpg", "data/images/l03_antigen_presentation_p40_28.jpg", "data/images/l05_vaccines_p23_14.jpg", "data/images/l07_rbc_membrane_enzyme_p11_35.jpg", "data/images/l07_rbc_membrane_enzyme_p6_02.jpg", "data/images/l08_thrombosis_thrombophilia_p15_02.jpg", "data/images/l09_overview_hemostasis_p10_05.jpg", "data/images/l09_overview_hemostasis_p13_08.jpg", "data/images/l10_disorders_hemostasis_p21_05.jpg", "data/images/l11_lab_bleeding_measures_p20_05.jpg", "data/images/l12_hemophilia_p22_59.jpg", "data/images/l12_hemophilia_p9_23.jpg", "data/images/l13_wbc_disorders_p51_011.jpg", "data/images/l13_wbc_disorders_p6_12.jpg", "data/images/l14_bone_marrow_failure_p49_26.jpg", "data/images/l14_bone_marrow_failure_p6_02.jpg", "data/images/l15_maternal_hematology_p37_26.jpg", "data/images/l15_maternal_hematology_p7_31.jpg", "data/images/l16_transfusion_iron_overload_p12_22.jpg", "data/images/l17_cell_therapies_p11_15.jpg", "data/images/l17_cell_therapies_p13_17.jpg", "data/images/q/ONC-PATH-L01-s05.jpg", "data/images/q/ONC-PATH-L01-s06.jpg", "data/images/q/ONC-PATH-L01-s17b.jpg", "data/images/q/ONC-PATH-L01-s18.jpg", "data/images/q/ONC-PATH-L01-s20.jpg", "data/images/q/ONC-PATH-L01-s22.jpg", "data/images/q/ONC-PATH-L01-s24.jpg", "data/images/q/ONC-PATH-L01-s25.jpg", "data/images/q/ONC-PATH-L01-s27.jpg", "data/images/q/ONC-PATH-L01-s31.jpg", "data/images/q/ONC-PATH-L01-s33.jpg", "data/images/q/ONC-PATH-L01-s35.jpg", "data/images/q/ONC-PATH-L01-s39.jpg", "data/images/q/ONC-PATH-L01-s43.jpg", "data/images/q/ONC-PATH-L01-s44.jpg", "data/images/q/ONC-PATH-L03-s03.jpg", "data/images/q/ONC-PATH-L03-s04.jpg", "data/images/q/ONC-PATH-L03-s05.jpg", "data/images/q/ONC-PATH-L03-s06.jpg", "data/images/q/ONC-PATH-L03-s13.jpg", "data/images/q/ONC-PATH-L03-s14.jpg", "data/images/q/ONC-PATH-L03-s15.jpg", "data/images/q/ONC-PATH-L03-s17.jpg", "data/images/q/ONC-PATH-L03-s19.jpg", "data/images/q/ONC-PATH-L03-s20.jpg", "data/images/q/ONC-PATH-L03-s21.jpg", "data/images/q/ONC-PATH-L03-s24.jpg", "data/images/q/ONC-PATH-L03-s25.jpg", "data/images/q/ONC-PATH-L03-s26.jpg", "data/images/q/ONC-PATH-L04-s05.jpg", "data/images/q/ONC-PATH-L04-s06.jpg", "data/images/q/ONC-PATH-L04-s12.jpg", "data/images/q/ONC-PATH-L04-s13.jpg", "data/images/q/ONC-PATH-L04-s14.jpg", "data/images/q/ONC-PATH-L04-s15.jpg", "data/images/q/ONC-PATH-L04-s16.jpg", "data/images/q/ONC-PATH-L04-s18.jpg", "data/images/q/ONC-PATH-L04-s19.jpg", "data/images/q/ONC-PATH-L04-s25.jpg", "data/images/q/ONC-PATH-L04-s32.jpg", "data/images/q/ONC-PATH-L04-s33.jpg", "data/images/q/ONC-PATH-L04-s38.jpg", "data/images/q/ONC-PATH-L04-s39.jpg", "data/images/q/ONC-PATH-L04-s40.jpg", "data/images/q/ONC-PATH-L06-s20.jpg", "data/images/q/ONC-PATH-L06-s21.jpg", "data/images/q/ONC-PATH-L06-s25.jpg", "data/images/q/ONC-PATH-L06-s33.jpg", "data/images/q/ONC-PATH-L06-s34.jpg", "data/images/q/ONC-PATH-L06-s38.jpg", "data/images/q/ONC-PATH-L06-s42.jpg", "data/images/q/ONC-PATH-L06-s45.jpg", "data/images/q/ONC-PATH-L06-s49.jpg", "data/images/q/ONC-PATH-L06-s50.jpg", "data/images/q/ONC-PATH-L06-s51.jpg", "data/images/q/ONC-PATH-L06-s52.jpg", "data/images/q/ONC-PATH-L06-s53.jpg", "data/images/q/ONC-PATH-L06-s56.jpg", "data/images/q/ONC-PATH-L06-s60.jpg", "data/images/q/ONC-PATH-L06-s61.jpg", "data/images/q/ONC-PATH-L06-s62.jpg", "data/images/q/ONC-PATH-L06-s63.jpg", "data/images/q/ONC-PATH-L07-s03.jpg", "data/images/q/ONC-PATH-L07-s06.jpg", "data/images/q/ONC-PATH-L07-s07.jpg", "data/images/q/ONC-PATH-L07-s08.jpg", "data/images/q/ONC-PATH-L07-s12.jpg", "data/images/q/ONC-PATH-L07-s16.jpg", "data/images/q/ONC-PATH-L07-s18.jpg", "data/images/q/ONC-PATH-L07-s20a.jpg", "data/images/q/ONC-PATH-L07-s20b.jpg", "data/images/q/ONC-PATH-L07-s21.jpg"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(CORE.map(u => c.add(new Request(u, {cache: 'reload'}))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('qbank-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req, {cache: 'no-cache'});
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      const hit = await cache.match(req, {ignoreSearch: true}) || (req.mode === 'navigate' ? await cache.match('./') : null);
      if (hit) return hit;
      throw err;
    }
  })());
});
