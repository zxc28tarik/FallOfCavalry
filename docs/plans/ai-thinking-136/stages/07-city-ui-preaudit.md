# 07 — Şehir arayüzü: önceki çalışmanın devri (hazırlık, 2026-11-30)

Statü: PLANNED / kaynak ön incelemesi. 06 halen BLOCKED; 07 uygulaması başlamadı. Kaynak ana web 3228cd50484f584e04dbe6ffb2d44e385c61d186. Bu kayıt önceki işi tekrar üretmemek için hazırlanmıştır; tam AI THINKING CORE iki geçiş, doğal tarayıcı kabulü veya yeni kod değişikliği değildir. MASTER 22 başlık aynen korunur.

## Eski kararların korunması
- docs/city-overhaul/01-city-system-gdd.md: şehir içinde dolaşma yok; tek alan tabanlı şehir sahnesi, alan → sağ panel → bina/hizmet. İç Kale daima tam dolu; diğer alanlar boş/az/yarı/tam. Ticaret, kervan, konut, sağlık, üretim, gıda, kültür aktif; askeri alan beklemede, liman pasif. Ayrı diplomasi alanı kaldırılmış, Reisülküttab İç Kale. Altyapı büyük bina değil, Şehir Kethüdası üzerinden görünmez grup. İstanbul özel başlangıç üretim listesi kayıtta korunur; geçici dünya verisinden tarihsel doğruluk iddiası yok.
- docs/city-overhaul/04-implementation-master-plan.md: Faz 1–3 doküman, veri modeli, alan tıklama, sağ panel, servis başlığı, altyapı özeti önceki tamamlanan iş olarak kayıtlı. Ayrı Kethüda paneli, organik etkiler, nüfus baskısı, idari kurumların gerçek etkileri, üretim önkoşulları açık. Aktif askeri/liman kararı ayrı kullanıcı kapısı.
- docs/city-overhaul/05-city-gameplay-mechanics.md: alanların organik bağlantıları ve idari kurumların işlevleri tasarım; etkilerin kodda fiilen çalıştığı kanıtı değil. İç Kale doğrudan savunma/prestij bonusu değildir. Bina içi gezinti veya eski mikro parsel geri getirilmez.
- js/ui/city-services.js: renderHeader/Scene/Panel/Overview/AreaMenu/BuildingInfo/BuildPanel/Trade/Contracts/Diplomacy/Healing/TaxPanel/Recruit. js/systems/city-state.js: ensureSettlementCityState, canUseCityService, canPlayerManageSettlement, listBuildOptionsForParcel, constructBuildingOnParcel, serialize/apply. js/managers/CityManager.js: entry/exit ve servis callback. Kaynakta var olması doğal oyuncu akışı PASS demek değildir.

## MASTER 22 alt başlık — mevcut durumun ön taraması
| ID | Başlık | Ön durum | Kaynak/gerekçe ve sınır |
|---|---|---|---|
| 07.01 | Şehir ana ekranı | KORU / QA AÇIK | city-services.js renderScene/renderPanel; alan → bina → servis mevcut; yeniden ana ekran kurma. |
| 07.02 | Şehir genel bilgileri | KISMİ | renderHeader/renderOverview: rol, seviye, sahiplik, dolu alan, servisler; teknik art uyarıları oyuncu bilgisi değildir. |
| 07.03 | Nüfus bilgileri | KISMİ | renderTaxPanel settlement.population; eksik veriyi 0 gibi sunmama adayı. Nüfus simülasyonu 23. |
| 07.04 | Ekonomi ekranı | KISMİ | renderTaxPanel vergi bilgisi, renderTrade gerçek pazar; kapsamlı ekonomi ekranı yok; 26–33 bağımlılığı. |
| 07.05 | Üretim ekranı | TASARIM / KISMİ | Üretim alanı ve bina havuzu mevcut, üretim döngüsü ve stok kanıtı ayrı aranmalı; 27. |
| 07.06 | Ticaret ekranı | KORU / QA AÇIK | renderTrade, CityManager onBuy/onSell gerçek tradeSystem; arayüz ve işlem ayrı denetlenmeli. |
| 07.07 | Pazar ekranı | KORU / QA AÇIK | renderTrade stock ve getPrice, envanter qty; fiyat gösterimi/gerçek işlem tutarlılığı test adayı. |
| 07.08 | Depo ekranı | KISMİ | Pazar ve oyuncu envanteri mevcut; şehir depo arayüzü doğrulanmadı; 28. |
| 07.09 | Mahalle ekranları | KORU / QA AÇIK | Alan hotspot ve renderAreaMenu; eski mikro parsel/rezerv yaklaşımına dönme. |
| 07.10 | Şehir yönetimi ekranı | KISMİ | canPlayerManageSettlement ve bina seçenekleri, Defterhane salt bilgi, altyapı özeti; tam yönetim yok; 24. |
| 07.11 | Şehir karakterleri ekranı | AÇIK | Şehir karakter listesi bu UI'da doğrulanmadı; 34–44. |
| 07.12 | Yerel hizip ekranları | AÇIK | Yerel hizip arayüzü doğrulanmadı; 47. |
| 07.13 | Bina bilgileri | KORU / QA AÇIK | renderBuildingInfo, bina havuzu, servis erişimi; katalog bonus/bedellerinin fiili simülasyon etkisi olduğu varsayılmaz. |
| 07.14 | Asker toplama ekranı | KISMİ / KISITLI | renderRecruit ve callback var; kışla servis şartı. Askeri alan beklemede, yetkisiz aktivasyon yok. |
| 07.15 | Garnizon ekranı | KISMİ | renderTaxPanel garrison sayısı; detaylı garnizon yönetimi doğrulanmadı; 54. |
| 07.16 | Görev ekranı | KISMİ | renderContracts teklif/kabul/teslim; tam görev sistemi 107–109. |
| 07.17 | Şehir ilişkileri | KORU / QA AÇIK | renderHeader getFactionContext, renderDiplomacy; şehir ve devlet ilişkisi aynı şey sayılmaz. |
| 07.18 | Şehir sorunları | TASARIM / AÇIK | Şehir sorunları 05-city-gameplay-mechanics.md organik bağlantılarda planlı; gerçek sorun raporu doğrulanmadı. |
| 07.19 | Yönetici atama arayüzü | TASARIM / AÇIK | Kethüda özeti mevcut; yönetici karakter ataması doğrulanmadı; 24/44. |
| 07.20 | Üretim sorumlusu atama arayüzü | AÇIK | Üretim sorumlusu atama UI doğrulanmadı; 27/44. |
| 07.21 | Şehir raporları | KISMİ | Defterhane salt bilgi; gelişmiş rapor kalitesi ve öneriler 05-city-gameplay-mechanics.md tasarım; 52. |
| 07.22 | Şehre giriş ve çıkış | KORU / QA AÇIK | CityManager enterCity/exitCity ve onClose callback; doğal giriş/çıkış testi gerekli. |

## Sonraki uygulama öncesi doğrulama
- Gerçek şehir giriş/çıkış, alan/bina geri dönüşü, servis şartları, mevcut pazar değerleri/işlem tutarlılığı, sahibi olmayan oyuncuya yönetim kilidi; mevcut testleri aç ve gerçek tarayıcı kanıtını ara. Teknik art uyarılarının oyuncuya gösterilmesi ve eksik verilerin gerçek sıfır gibi sunulması inceleme adayları. Tasarımda planlanan nüfus/üretim/idari simülasyonlar uydurulmaz. Oyun sistemlerini yeniden yazma, eski onayları geçersiz kılma, şehir çizimi/askeri/liman aktivasyonu yok.
- 06 3D kabul kapısı tamamlanmadan 07 uygulaması açılmaz. Bu belge ön inceleme, sonraki aşama ilk/ikinci felsefi geçişlerinin yerine geçmez. 22 başlığın hepsi DONE değil.

## Uygulama 07A — 2026-11-30
06 kabul edildi; 07 IN_PROGRESS. AI THINKING CORE ilk geçiş 01–16: 01 sorun oyuncu bilgisi ile teknik/girdi varsayımları karışıyor; 02 giriş/alan/bina/servis/geri dönüş ve eksik veri; 03 eski alan temelli tasarım korunur; 04 tek fiyat bağlamı mevcut transaction kaynağından; 05 yeni ekranlar yerine mevcut panel düzeltmesi; 06 gerçek CityManager seçenekleri ve UI farkı bulundu; 07 fiyat iletişimi vs ekonomik kural, işlem korunur; 08 doğru görünüm deneyimi, oyuncu testi açık; 09 fiyat ve mevcut veriye göre karar, yeni seçenek yok; 10 bilinmeyen —, katalog amaçlanan etki; 11 art teşhisi yalnız dev; 12 yeni nüfus, üretim, karakter, garnizon, liman/askeri mekanik yok; 13 küçük saf formatter, tek callback; 14 sıfır ayrımı, parcel membership, overview; 15 ortak fiyat kaynağı ve gerçek şehir akışı test; 16 kaynak ve test sınırı dürüst. 
- CityServicesUI: oyuncudan art uyarısı/tema/art set gizle, nüfus ve vergi/garnizon eksik değerlerini —, katalog fayda/bedelleri amaçlanan/olası olarak etiketle, gerçek alanda bulunmayan bina ayrıntısına gitme. Önceki katalog değerleri ve şehir modelinin tamamı korunur. 07.02,03,04,10,13,15,21 etkilenir. 
- CityManager.getTradePriceOptions: iki mevcut aynı işlem bağlamını tek metoda çıkar; UI aynı callback'i kullanır; mevcut işlem hesaplaması aynen korunur (playerFactionId ve event kapsamı dahil). 07.06/07.07. UI önceden worldEvents ve farklı diplomacy config verir, region modifiers vermiyordu. İşlem fiyatları değişmedi; ayrı event/faction ekonomisi sorusu 29/31'e devredilir. 
- tests/unit/city-info-model.test.js: gerçek 0 ile eksik/invalid farkı. tools/browser-world-smoke.mjs: gerçek runtime şehir giriş callback'i, gerçek DOM tıklaması alan/bina/genel bakış/çıkış; haritadan doğal yürüyüş ve gerçek ticaret işlemi değildir. Görsel screenshot alınacak, insan görsel incelemesi henüz yok. Yeni exact SHA CI sonucu bekleniyor. Geri alma 07A revert; 06 kabul kaydı korunur. İkinci geçiş gerçek test sonrası. Unity/3D/şehir simülasyonu değişmedi.

## İkinci geçiş ve kabul — 30 Kasım
Exact SHA 1e3bff07698b40f6813b2aac513b4b73e86b185c [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46380536585), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46380536667) completed/success. Gerçek şehir runtime API giriş/alan/bina/genel bakış/çıkış testi geçti; doğal yolculuk, işlem ve görsel insan incelemesi açık. Reflection: 01 mevcut alan tasarımı korunur, 02 gerçek DOM akışı geçti, 03 eski tasarım korunur, 04 tek fiyat bağlamı, 05 küçük düzeltme yeterli, 06 eksik veri ayrımı, 07 gerçek işlem kuralları korunur, 08 kullanıcı deneyimi ölçülmedi, 09 doğru bilgi, 10 katalog etkileri ayrı, 11 teknik uyarılar gizli, 12 yeni simülasyon yok, 13 az kod, 14 formatter ve navigasyon geçti, 15 gerçek ticaret testi 31, 16 exact kanıt sınırı. DONE yalnız 07 mevcut arayüz kapsamı, diğer mekanikler ertelenmiş. 08 başlatıldı.
