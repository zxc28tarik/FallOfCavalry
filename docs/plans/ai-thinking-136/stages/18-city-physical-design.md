# 18 — Şehirlerin fiziksel tasarımı
2026-11-30 · IN_PROGRESS · 17+18 ikili paket. Başlangıç 2b7ed6947b593db216ad0b18c468a726569c35b3. AI THINKING CORE kaynak belgesi, MASTER ve mevcut şehir GDD 01, faction art bible 03, city-scene-defs, city-state, settlement-picking kaynakları yeniden incelendi. 07'deki arayüz kararları korunur. Ana web kapsamı; Unity/3D savaş dalı değişmez. Nihai D00/G02/G03/G09 sanat ve coğrafya kapıları açık.

## İlk geçiş 01–16
01 mevcut fiziksel şablon ve hotspot kullanılabilirliği; 02 invalid/missing/duplicate rect, template fallback, kaynak kaydını koru; 03 GDD alan modeli, 2D original art, sabit iç kale; 04 mevcut validateCityParcels ve renderScene; 05 yeni layout veya art yerine read-only geometry validator; 06 normalizeSavedParcel finite fakat negatif/out-of-bounds değer kabul ediyor; 07 mevcut authored yerleşim ve bozuk geometry arasında ayrım; 08 oyuncu sahne üzerindeki alanı bulabilsin; 09 hizmet ve inşa seçimi değişmez; 10 teknik uyarılar dev-only; 11 var olan hotspot label; 12 şehir çizimi/gezinti/liman/askerî aktivasyon yok; 13 ortak helper; 14 bounds/duplicate/ID ve beş template fixture; 15 invalid fallback ve state preservation; 16 overlap veya estetik kabul yapılmadı. İkinci geçiş actual CI sonrası.

| ID | Özgün başlık | Kaynak ve karar |
|---|---|---|
| 18.01 | Şehir yerleşim planı | COMMON_AREA_LAYOUT ve beş faction scene korunur; rectangle validation ve view fallback. |
| 18.02 | Şehir büyüklüğü | tier 1–4 ve occupancyRatio mevcut; art boyutu değişmez. |
| 18.03 | Şehir silüeti | 2D base scene/overlay teslim modeli, placeholder; final görsel onayı yok. |
| 18.04 | Surlar | İç Kale surları katalogda; şehir dış surları final çizim ve mekanik ayrı. |
| 18.05 | Şehir kapıları | Kapı yerleşimi final sanat/kuşatma kapıları açık. |
| 18.06 | Kuleler | Kule çizimi faction art bible; yeni görsel yok. |
| 18.07 | İç kale | Sabit tam dolu inner_citadel_core, sekiz fixed building; template testi. |
| 18.08 | Ana caddeler | Kethüda altyapı ana yolları, büyük bina çizimi yok; fiziksel cadde çizimi final art. |
| 18.09 | Ara sokaklar | Aynı altyapı; şehir içi gezinti geri gelmez. |
| 18.10 | Meydanlar | culture_area At Meydanı/Panayır; final çizim açık. |
| 18.11 | Mahalleler | housing_area ve alan hotspot; mevcut ölçüler korunur. |
| 18.12 | Konut alanları | housing_area dört sınıf bina havuzu; final art açık. |
| 18.13 | Ticaret alanları | trade_area, Pazar başlangıç kararı korunur. |
| 18.14 | Üretim alanları | production_area ve İstanbul özel profili korunur. |
| 18.15 | Askerî alanlar | military_area buildDisabled; pasif karar korunur. |
| 18.16 | Dinî yapılar | İç Kale Cami/Medrese; kültür ve din sistemi ayrı. |
| 18.17 | Bahçeler | Bağımsız bahçe sahne verisi doğrulanmadı. |
| 18.18 | Şehir çevresi | MapData settlement footprint ve çevre art ayrı. |
| 18.19 | Tarım alanları | food_area tarım arazisi değildir; bağımsız tarım çizimi açık. |
| 18.20 | Şehrin coğrafyaya uyumu | Nihai coğrafya D00, şehir uyumu art onayı; geçici scene düzeni korunur. |
| 18.21 | Bölgesel mimari farklılıkları | Beş faction ayrı theme/assetRoot, aynı area geometry; özgün final görsel açık. |
| 18.22 | Şehir büyüdükçe fiziksel değişim | Doluluk varyantları ve bina havuzu mevcut; gerçek büyüme animasyonu/art açık. |

## Uygulama 18A
39656baa0c9fe5e8d631601f9f3cf88b05d24610: js/systems/city-layout-validation.js rectangle finite/positive ve [0,100] sınırı, missing/duplicate area ID diagnostics. city-state validation mevcut teknik warnings'e eklenir. CityServicesUI renderScene geçerli parcel rectangle'ı kullanır; bozuk rectangle varsa mevcut canonical template rectangle yalnız görüntüde kullanılır, ikisi de geçersizse hotspot çizilmez; saved buildings/geometry yeniden yazılmaz. Mevcut geçerli alan koordinatları, sıralama ve model korunur. Beş scene × 10 template alan (8 temel+military+port), tek iç çekirdek ve 8 fixed building, military/port buildDisabled unit fixture. Görsel overlap, duplicate ID runtime seçim semantiği ve gerçek asset/şehir büyümesi açık; duplicate tespit edilir ama birleştirilmez. Kayıt migrasyonu yok. 18 teknik kapsam, yeni art kabulü değil.

## İkinci geçiş / kabul
Exact 563a570baa3a8ccedf88570e538cf0d1fff7d083: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46388524500) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46388524583) completed/success. Overview hidden 447541, leaked 0, visible 70, full runtime completed PASS_BOOT_WORLD_SAVELOAD. Önceki HUD timeout tekrarlanmadı, kesin nedeni belirlenmedi. Reflection ve 01–16: önceki problem ve kaynak kapsamı, mevcut küçük düzeltmeler, gerçek test, korunmuş değerler ve açık doğal/nihai görsel kapsam yeniden değerlendirildi. DONE mevcut teknik kapsamla sınırlı; tarihsel takvim, gerçek bilgi snapshot, final şehir art ve yeni türler açık.
