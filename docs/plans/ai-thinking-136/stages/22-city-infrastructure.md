# 22 — Şehir altyapısı
2026-11-30 · IN_PROGRESS · başlangıç 401b42bddd2cfc46ef5e3bd1659d1725b04c5fb3. city-overhaul 01/02/05, city-state ve city-building-catalog gerçek kaynakları esas. Önceki 19/20 testleri PASS. Kök web, mevcut şehir alanı; nihai görsel, Unity ve 3D savaş değişmez.

## İlk geçiş 01–16
01 mevcut kayıt görünmez, oyuncu işlevsel durum sanmasın; 02 kurulu/kurulum kaydı yok/bilinmiyor; 03 Kethüda görünmez sistem kararı; 04 mevcut installedBuildingIds ve dokuz katalog ID; 05 yeni ekran/hotspot yerine mevcut genel bakış; 06 mevcut başlangıç needScore ve installed listesi var, canlı hizmet kalitesi yok; 07 kayıt ile fiziksel verim ayrı; 08 kullanıcı ölçümü yok; 09 bilgilendirme, yeni yatırım kararı yok; 10 durumların açık ifadesi; 11 kısa satırlar; 12 yeni nüfus/sağlık/üretim maliyeti yok; 13 salt okunur helper; 14 bilinmeyen kayıt ve kaynak mutation; 15 save roundtrip ve DOM smoke; 16 eski state normalizasyonu eksik array'i boş yapabilir, kapsam sınırı. Reflection actual CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 22.01 | Su kuyuları | well; kurulum kaydı |
| 22.02 | Çeşmeler | fountain; kurulum kaydı |
| 22.03 | Sarnıçlar | cistern; kurulum kaydı |
| 22.04 | Su kanalları | aqueduct_channel; kurulum kaydı |
| 22.05 | Yol altyapısı | paved_main_road ve side_road; kurulum kaydı |
| 22.06 | Geçiş altyapısı | bridge_crossing; kurulum kaydı |
| 22.07 | Drenaj | drainage_line; kurulum kaydı |
| 22.08 | Atık kanalları | sewer_canal; kurulum kaydı |
| 22.09 | Altyapı hizmet durumları | Mevcut dokuz tür için kayıtlı/kayıt yok/bilinmiyor ayrımı; kalite/kapasite ölçümü değil. |
| 22.10 | Altyapının şehirle işlevsel ilişkileri | GDD nüfus, sağlık, ticaret, üretim ve memnuniyet etkileri tasarım; mevcut needScore başlangıç hesabı korunur; yeni katsayı/işlem yok. |

## 22A
getInfrastructureStatusRows mevcut dokuz tanım ve installedBuildingIds üzerinden salt okunur durumlar. UI Şehir Kethüdası genel bakışında dokuz kayıt satırı, açık kalite ölçümü değildir notu. Bilinmeyen eski ID silinmez; ayrı gösterilmez. Normalized cityState eksik altyapıyı mevcut generator/clone ile doldurabildiğinden unknown tüm legacy kayıtlar için garanti değil; helper raw unknown ayrımı test edilir. Yeni inşa, maliyet, kapasite, su, sağlık, nüfus veya üretim simülasyonu yok. Mevcut save schema ve seed davranışı korunur. Unit roundtrip, gerçek şehir DOM kontrolü eklenir. Nihai G09-11 ve gerçek organik simülasyon açık.

## İkinci geçiş / kabul
Exact fc4201eeac2a28e413bfccd2dd874f4b554336fb: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46390044837) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46390044767) completed/success. Reflection ve 01–16 tekrar: mevcut hizmet kaynağı/altyapı bilgi sunumu, korunmuş kaynak veri, gerçek test ve kapsam sınırları incelendi. Yeni organik simülasyon veya estetik onay gerektiren kapsam değişmedi; DONE yalnız mevcut teknik değerlendirme. Gerçek hizmet kalite/kapasitesi, yatırımlar ve ekonomik etkiler açık.
