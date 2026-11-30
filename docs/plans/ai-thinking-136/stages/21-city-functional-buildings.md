# 21 — Şehirdeki işlevsel yapılar
2026-11-30 · IN_PROGRESS · başlangıç 401b42bddd2cfc46ef5e3bd1659d1725b04c5fb3. city-overhaul 01/02/05, city-state ve city-building-catalog gerçek kaynakları esas. Önceki 19/20 testleri PASS. Kök web, mevcut şehir alanı; nihai görsel, Unity ve 3D savaş değişmez.

## İlk geçiş 01–16
01 katalog vaadi ile kayıtlı hizmet ayrımı; 02 bina mevcut mu, hangi alan, hizmet kaynağı ve kilit; 03 önceki GDD; 04 gerçek cityState.services; 05 yeni mekanik yerine mevcut bilgi sunumu; 06 detay paneli katalog servis düğmelerini koşulsuz çiziyordu; 07 şehir hizmeti ile bina kaynağı ayrı; 08 kullanıcı deneyimi ölçülmedi; 09 açık hizmete erişim; 10 kaynak bina adı; 11 anlaşılır kilit; 12 yeni üretim/askerî aktivasyon yok; 13 küçük read-only helper; 14 kaynak parcel/building/available kontrolü; 15 unit fixture ve mevcut Chromium; 16 kapsam sunum, servis hesapları değişmedi. Reflection actual CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 21.01 | Yönetim yapıları | İç Kale sekiz mevcut yapı, tax/diplomacy gerçek servis kaynakları; geniş idare 24/52. |
| 21.02 | Asker toplama yapıları | Kışla/recruit katalogda, alan beklemede; aktivasyon yok. |
| 21.03 | Kışlalar | barracks pasif karar korunur. |
| 21.04 | Talim alanları | Ayrı talim alanı doğrulanmadı; 60. |
| 21.05 | Cephanelikler | Bağımsız cephanelik doğrulanmadı; 28/71. |
| 21.06 | Pazarlar | bazaar_market mevcut trade servisi. |
| 21.07 | Ticarethaneler | bedesten/guild_hall/customs_office mevcut katalog; gerçek ticaret ayrı 31. |
| 21.08 | Hanlar | han/merchant_han/caravanserai, contracts mevcut. |
| 21.09 | Depolar | granary_store mevcut; stok ve depo kapasitesi 28. |
| 21.10 | Demirci atölyeleri | blacksmith mevcut katalog; gerçek üretim 27. |
| 21.11 | Silah üretim atölyeleri | Bağımsız silah üretim döngüsü doğrulanmadı; 27/64. |
| 21.12 | Zırh üretim atölyeleri | Bağımsız zırh üretimi doğrulanmadı; 27/67. |
| 21.13 | Dokuma atölyeleri | weaving_house katalogda; gerçek üretim ayrı. |
| 21.14 | Deri işleme atölyeleri | tannery katalogda; gerçek üretim ayrı. |
| 21.15 | Marangoz atölyeleri | carpenter katalogda; gerçek üretim ayrı. |
| 21.16 | Fırınlar | bakery katalogda; üretim 27. |
| 21.17 | Değirmenler | mill katalogda; üretim 27. |
| 21.18 | Kasaplar | butcher_shop food_area; üretim ayrı. |
| 21.19 | Balıkçılık yapıları | fish_market food_area; aktif liman/balıkçılık yok. |
| 21.20 | Sağlık yapıları | darussifa/great_hammam/pharmacy, healing servis kaynakları mevcut. |
| 21.21 | Dinî yapılar | imperial_mosque/medrese iç çekirdek; din 49. |
| 21.22 | Konutlar | Dört konut sınıfı mevcut; nüfus 23. |

## 21A
js/ui/city-service-info.js getRecordedBuildingServices gerçek mevcut bina ve service.available/sourceParcelIds/sourceBuildingIds kontrolü. Area/detail düğmeleri aynı helper; genel görünüm açık servis kaynak isimleri. Mevcut CityManager işlemleri, ekonomi, katalog ve servis kilitleri değiştirilmedi. Kaynak kayıtlarının çift ilişkisi bağımsız listelerden türetilir, birebir source pair modeli değil; legacy hatalı kayıt ve kapsamlı gerçek hizmet işlemleri açık. Askerî/liman aktivasyonu yok. Unit ve Chromium bekleniyor.

## İkinci geçiş / kabul
Exact fc4201eeac2a28e413bfccd2dd874f4b554336fb: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46390044837) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46390044767) completed/success. Reflection ve 01–16 tekrar: mevcut hizmet kaynağı/altyapı bilgi sunumu, korunmuş kaynak veri, gerçek test ve kapsam sınırları incelendi. Yeni organik simülasyon veya estetik onay gerektiren kapsam değişmedi; DONE yalnız mevcut teknik değerlendirme. Gerçek hizmet kalite/kapasitesi, yatırımlar ve ekonomik etkiler açık.
