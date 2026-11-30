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
