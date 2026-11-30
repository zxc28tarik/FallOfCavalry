# 12 — Dünya haritasının görsel tasarımı
2026-11-30 · IN_PROGRESS, geçici teknik kapsam. Başlangıç f0036dac54fc95168f165e93e542d7219d78e6eb. [18 Kasım silme kararı](../../2026-11-18-requested-legacy-world-art-deletion.md), [V2 master](../../web-rebuild-v2/README.md), AGENTS.md ve AI THINKING CORE yetki sınırları korunur. D00/G02/G03 kapıları açık; resmi atlas/nihai sanat üretilmez. Unity ve 3D savaş dalına dokunulmaz.

## İlk geçiş 01–16
01 mevcut görünümün teknik kanıtı, final art değil; 02 zoom/placeholder/asset kaybı, 03 2D final ve mevcut dimetrik renderer; 04 mevcut Chromium capture altyapısı; 05 yeniden art üretmek yerine geçici görünüm referansı; 06 terrain scene/cache/path/overlay kaynakları ve silme belgesi; 07 teknik erişilebilirlik vs estetik kabul; 08 gerçek oyuncu deneyimi ölçülmedi; 09 görünüm seçenekleri G02; 10 açıkça temporary; 11 zoom seviyeleri; 12 asker/3D/asset restorasyonu yok; 13 mevcut browser testine iki capture; 14 zoom/restore ve gerçek canvas; 15 network/pageerrors ve artifact; 16 görüntü dosyası görsel kalite veya sanat onayı değildir. İkinci geçiş exact CI sonucu sonrası.

| ID | Özgün başlık | Kaynak ve karar |
|---|---|---|
| 12.01 | 3D arazi geometrisi | Yetkili V2 final 2D kararı; 3D terrain geometrisi uygulanmaz, MapData ve dimetrik sunum korunur. |
| 12.02 | Arazi renkleri | Geçici renk fallback, final palet G02 onayı. |
| 12.03 | Arazi dokuları | Eski bitmap silindi; final özgün 2D doku G04. |
| 12.04 | Dağ modelleri | Mevcut mountain glyph; final 2D G05/G02. |
| 12.05 | Kaya modelleri | Mevcut primitive/prop yolu; özgün kaya seti onaylı değil. |
| 12.06 | Ağaç modelleri | Altı eski PNG silindi; forest glyph; G05. |
| 12.07 | Bitki örtüsü | Nature-layer geçici; yeni toplu art yok. |
| 12.08 | Su yüzeyleri | Geçici water renk/primitive; final G04. |
| 12.09 | Kıyı geçişleri | Mevcut terrain-transitions; final kıyı sanatı açık. |
| 12.10 | Yol görünümleri | path-layer ve çizim yolu; final 2D art. |
| 12.11 | Köprü modelleri | Mevcut crossing marker; model/asset G06 açık. |
| 12.12 | Şehirlerin harita modelleri | Settlement primitive/footprint; final 2D G07, şehir içi ayrı. |
| 12.13 | Köylerin harita modelleri | Mevcut settlement footprint; final 2D G07. |
| 12.14 | Orduların harita modelleri | Mevcut unit-sprite/placeholder, final asker G14 en son. |
| 12.15 | Kervanların harita modelleri | Mevcut harita varlık sunumu, final kervan seti doğrulanmadı. |
| 12.16 | Devlet bayrakları | Mevcut faction sunumu; final görsel set açık. |
| 12.17 | Devlet sınırlarının görünümü | Geçici siyasi sunum; nihai veri D00/D01. |
| 12.18 | Bölge isimleri | Bölge adlarının final gösterimi D00 ve bilgi katmanı 16. |
| 12.19 | Şehir isimleri | Mevcut yerleşim adı sunumu korunur; final etiket profili açık. |
| 12.20 | Harita ışıklandırması | Geçici renderer efektleri; final ışık G02. |
| 12.21 | Harita gölgeleri | Mevcut gölge/primitive sunumu; final stil G02. |
| 12.22 | Atmosfer ve sis | Mevcut fog ve atmosphere; fog değerleri denetlenir, final atmosfer G02. |
| 12.23 | Uzaklığa göre görsel ayrıntılar | Mevcut LOD/cache korunur; near/far gerçek browser referans capture, görsel onay değil. |

## 12A uygulaması
tools/browser-world-smoke.mjs: normal referans mevcut, iki ek near/far zoom capture gerçek runtime; zoom ve follow state finally ile geri yüklenir, rapor actual zoom taşır. Tek viewport; üç viewport K01-06 henüz tamamlanmadı. Mevcut renderer/art/asset ve oyun verisi değiştirilmedi. G02/G03/D00 final sanat kapısı bloke; 12 teknik denetim kapsamı, görsel kabul yok.

## Test sonucu ve ek düzeltme
75a1ade5757e577c9fd58ace8cc2ccfbb646f22c [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46383703926) success; [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46383703958) failure: job 141728817308, full 937 passed/1 failed/1 skipped; camera.smoke.test.mjs rastlantısal anlık offset karşılaştırması. Audit unit 7 PASS; audit CLI adımı full test nedeniyle çalışmadı, yeni tam rapor yok. Kamera algoritması değiştirilmeden gerçek amplitude envelope, zaman ve sıfıra iniş test edilir. Random değerler her kare değişir, iki anlık offset monoton olmak zorunda değil. Yeni exact CI beklenir. 11/12 IN_PROGRESS, final D00/G02/G03 açık.

## İkinci geçiş ve kabul 30 Kasım
Exact 2952b49ee5b6fc8c4e02017ebf10dae315e2089f [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46384826603), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46384826580) completed/success. Unit 529 PASS, full 941 PASS, 1 skipped. Audit 762552 tiles, 881 settlements, 304 roads, 3 rivers, 4 crossings; 0 errors, 1 warning TILE_OWNERS_UNASSIGNED; invalid biome/flags/fog/politicalOwner all 0. Reflection/01–16 tekrar: gerçek sorun ve kapsam korunur, mevcut kaynak/test kanıtı, yeni sistem gerekmiyor, kullanıcı tasarım onayı yerine geçmez, önceki kararlar ve sınırlı uygulama korunur, ölçülmeyen kapsam açık. DONE yalnız mevcut teknik değerlendirme; gerçek final atlas/estetik/rota/varlık yaşam döngüsü değil. 
