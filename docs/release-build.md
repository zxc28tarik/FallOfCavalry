# Release / Export Build — ana web kampanyası

Güncel kaynak sözleşmesi: [AGENTS.md](../AGENTS.md), [package.json](../package.json), [export-build.mjs](../tools/export-build.mjs). Ayrı WebGL RTS ve Unity bu üretim hattına dahil değildir.

## Yerel çalışma
- `npm ci`: kilitli bağımlılıkları kur.
- `npm run dev`: Vite geliştirme sunucusu.
- `npm run build`: standart Vite üretim çıktısı, `dist/` (izlenmeyen).
- `npm run build:export`: ana kampanya için gerçek Vite kaynağından `playable/` üretir. Windows PowerShell alternatifi `tools/export-build.ps1` aynı npm komutunu çağırır; Node ve npm yine gerekir. Export için harici font/CDN kaynaklarına ağ erişimi gerekir.

## Oynanabilir çıktı ve sürüm bütünlüğü
- Tek dosya: [playable/FallOfCavalry_PLAYABLE.html](../playable/FallOfCavalry_PLAYABLE.html), doğrudan tarayıcıda aç.
- Çok dosya: [playable/index.html](../playable/index.html), `npm run preview:playable` ile HTTP üzerinden çalıştır.
- [release.json](../playable/release.json): kaynak fingerprint ve sürüm bilgisi. Export kaynak girdilerinin SHA-256 parmak izini hesaplar, kaynak değişirse üretimi reddeder.
- Runtime kaynak değişikliğiyle eşleşen playable çıktıyı aynı commit içinde sakla; elle düzenleme veya eski HTML'den türetme yok. Yalnız belge değişikliği export gerektirmez.
- Ayrı RTS: [FOC-Visual-Sandbox/README_CURRENT.md](../FOC-Visual-Sandbox/README_CURRENT.md). Ana kampanya export'u bunun yerine geçmez.

## İzin verilirse doğrulama
`npm run validate:static` statik denetimler; `npm run test:unit` Vitest unit; `npm run test:smoke` Vitest smoke; `npm test` tüm Vitest; `npm run validate` statik, unit ve Vite build. Gerçek tarayıcı kabulü ayrı. Bu sayfa herhangi bir test veya çalıştırma kanıtı değildir; mevcut görev sınırları geçerlidir.

Eski manuel/raw dist export ve eski test komutları [tarihsel arşivde](archive/release-build-legacy.md); artık yetkili üretim yöntemi değildir.
