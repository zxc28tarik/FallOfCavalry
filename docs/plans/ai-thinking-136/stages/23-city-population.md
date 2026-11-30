# 23 — Şehir nüfusu
2026-11-30 · IN_PROGRESS · başlangıç fc4201eeac2a28e413bfccd2dd874f4b554336fb. 21/22 exact Web ve Chromium PASS. Kaynak: MASTER, docs/city-overhaul/05-city-gameplay-mechanics.md konut/organik ilişki tasarımı, js/world/world-generator.js _makeSettlement, city-state, city-services, CityManager ve DiplomacyManager. Kök web mevcut kapsam; Unity, 3D ve nihai dünya değişmez.

## İlk geçiş 01–16
01 kayıtlı nüfusun anlamı ile tasarlanan sosyal dağılım ayrımı; 02 0/eksik/geçersiz/tam sayı ve bağımsız garnizon; 03 mevcut veri sözleşmesi; 04 mevcut city-info-model; 05 yeni tahmin yerine kayıt sunumu; 06 generator population/garrison bağımsız random aralıklar; 07 kullanıcı ayrıntı isteği ile sahte bilgi riski; 08 gerçek oyuncu ölçümü yok; 09 bilgiye dayanma; 10 kayıtlı ibaresi; 11 bilinmeyen —; 12 sosyal sınıf/mahalle/göç simülasyonu yok; 13 küçük pure helper; 14 safe integer/0; 15 unit test; 16 sayılar tarihsel nüfus değildir. İkinci geçiş exact CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 23.01 | Toplam nüfus | world-generator._makeSettlement mevcut population sayısı; kaynak anlamı toplam/sivil ayrımını belirlemiyor, kayıtlı nüfus gösterilir. |
| 23.02 | Sivil nüfus | Ayrı sivil sayı yok, garnizon çıkarılarak türetilmez. |
| 23.03 | Askerî nüfus | Mevcut garrison bağımsız kayıt; tüm askerî nüfus olarak yorumlanmaz. |
| 23.04 | Tüccarlar | Tüccar world party ve trade alanı var; şehirdeki meslek nüfusu yok. |
| 23.05 | Zanaatkârlar | Katalog zanaat binaları var; çalışan sayısı yok. |
| 23.06 | İşçiler | İşgücü GDD tasarım; sayısal kayıt doğrulanmadı. |
| 23.07 | Şehir ileri gelenleri | İleri gelenler gerçek şehir nüfus kaydı doğrulanmadı; 34–47. |
| 23.08 | Dinî topluluklar | Dinî topluluk nüfusu doğrulanmadı; 49. |
| 23.09 | Aileler | Aile nüfusu 40–41, şu an doğrulanmadı. |
| 23.10 | Mahalle nüfusları | Dört konut havuzu gerçek mahalle nüfusu değildir. |
| 23.11 | Nüfusun ihtiyaçları | GDD gıda/sağlık/altyapı ilişkileri; mevcut altyapı başlangıç needScore kalite değildir. |
| 23.12 | Nüfus hareketleri | Gerçek kişi nüfus hareketi doğrulanmadı. |
| 23.13 | Göç | Göç organik tasarım, gerçek akış doğrulanmadı. |
| 23.14 | Nüfus artışı ve azalması | Günlük nüfus artışı/azalışı doğrulanmadı; yeni katsayı yok. |
| 23.15 | Şehir içindeki insanların günlük hareketleri | Şehir içinde dolaşma yok; mevcut sahne kararı korunur. |
| 23.16 | Şehir kalabalığının görsel temsili | Şehir kalabalığı gerçek görsel asset ve animasyon 90/98; bu tur yok. |

## 23A
3eaa11f037b6300402a53b07f73e1df7dad1fee6: getCityPopulationInfo population/garrison ayrı safe nonnegative integer veya null. CityServicesUI header ve Defterhane mevcut kayıt etiketleri; sivil/meslek/mahalle ayrımı hesaplanmadığı açık. Görsel format, mevcut generator ve save schema korunur. Garrison > population fixture bağımsızlığı test eder; iki sayının gerçek ilişkisi hakkında karar verilmedi. Yeni demografi, kapasite, nüfus hareketi ve ekonomik katsayı yok. GDD'deki organik bağlantılar tasarım olarak korunur.

## İkinci geçiş / kabul
Exact 0028bbc11d1225f790df8524bdb53e8e803e74f6: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46390780748) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46390780591) completed/success. Reflection ve 01–16 tekrar: mevcut kayıt sunumu, yetki ve reddedilen state mutation kapsamı testle kabul; gerçek demografi, makamlar, doğal inşa akışı ve organik şehir metrikleri açık. DONE yalnız mevcut teknik kapsam.
