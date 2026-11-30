# 19 — Şehirlerin dokuz işlevsel alanı
2026-11-30 · IN_PROGRESS · başlangıç 563a570baa3a8ccedf88570e538cf0d1fff7d083. Önceki city-overhaul 01,02,03,05 ve city-state/scene/catalog kaynakları esas. MASTER korunur. Dokuz işlevsel alan + pasif port = 10 şablon alanı; altyapı ayrı görünmez, diplomasi iç çekirdekte. Askerî ve liman kararları korunur.

## İlk geçiş 01–16
01 görsel doluluk ve havuz ayrımı; 02 alan açma, bina listesi, ekleme ve izin; 03 önceki GDD ve kaynak kapasite; 04 mevcut inferFillFromAreaBuildings; 05 yeni inşa sınırı yerine doğru görsel hesap; 06 full=5, pool=10; 07 gerçek inşa sınırı ile görünüm ayrı; 08 panel okunurluğu; 09 uygun ve uygun olmayan katalog seçenekleri; 10 amaçlanan faydalar/olası bedeller; 11 gerçek mevcut sayı; 12 ekonomi/nüfus etkileri ve askeri/liman aktivasyonu yok; 13 küçük helper; 14 invalid altın ve locked guard; 15 unit fixture; 16 önceki kayıtlara toplu migration yapılmadı. Reflection actual CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 19.01 | İç kale | Sabit 8 yapı ve tam dolu çekirdek korunur; doğrudan savunma/prestij bonusu değil. |
| 19.02 | Ticaret | Pazar ve mevcut ticaret havuzu; ilk başlangıç dağılımı ayrı tasarım kontrolü. |
| 19.03 | Han ve kervan | Han ve kervan havuzu korunur. |
| 19.04 | Konut | Dört konut sınıfı, nüfus simülasyonu 23. |
| 19.05 | Askerî | Beklemede, kışla aktivasyonu yok. |
| 19.06 | Sağlık | Üç sağlık yapısı mevcut; sağlık simülasyonu ayrı. |
| 19.07 | Üretim ve zanaat | 10 bina havuzu, 5 tam görünüm, İstanbul özel beş yapı korunur. |
| 19.08 | Gıda tedariki | Mevcut beş gıda yapısı korunur. |
| 19.09 | Meydan ve kültür | At Meydanı, panayır, anıtsal yapı korunur. |
| 19.10 | Alan kapasitesi | Görsel kapasite ile gerçek inşa sınırı ayrıldı; yeni hard cap yok. |
| 19.11 | Alan gelişmişlik seviyesi | Doluluk hesaplaması tam görsel varyanta bağlı. |
| 19.12 | Alan boşlukları | Mevcut yapı ve tam görünüm sayısı gösterilir; gerçek boş inşa kapasitesi iddiası yok. |
| 19.13 | Kullanılabilir bina havuzu | Sabit havuz ve mevcut uygunluk kontrolü; listelerde kaynak koruması. |
| 19.14 | Aktif binalar | Mevcut bina listesi ve servisler korunur. |
| 19.15 | Kilitli binalar | Şu anda eklenemeyen katalog yapıları ayrı listelenir; kilit nedenleri ayrıntısı açık. |
| 19.16 | Alan ile şehir ekonomisinin ilişkisi | Organik ekonomi ilişkileri GDD tasarım; yeni katsayı yok; 23–33. |
| 19.17 | Alan ile şehir nüfusunun ilişkisi | Organik nüfus ilişkisi GDD tasarım; 23. |

## 19A
city-state: inferFillFromAreaBuildings mevcut full görsel kapasitesini esas alır; mevcut inşa izinleri korunur. listBuildOptions locked guard, construct finite altın kontrolü; normalizeSavedParcel kilitli dolu alanı occupied yapabilen eski davranış ayrıca açık. UI mevcut yapı/tam görünüm sayısı ve şu anda eklenemeyen katalog yapıları; kilit sebepleri ayrıntısı açık. İstanbul beş başlangıç yapı listesi korunur. GDD'deki başlangıç Pazar/Han tek yapı ifadesi ile mevcut generator'ın doluluk bazlı starter+aday dağılımı arasında olası fark var; yeni şehir başlangıç dağılımı bu tur değiştirilmedi. 

## İkinci geçiş / kabul
Exact 401b42bddd2cfc46ef5e3bd1659d1725b04c5fb3: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46389436193) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46389436043) completed/success. Reflection + 01–16 tekrar: mevcut görsel doluluk ve kaynak veri problemleri kapsamındaki küçük düzeltme ve test başarılı; önceki GDD korunur, yeni mekanik veya final art kabulü yok. DONE mevcut teknik kapsamla sınırlı; gerçek inşa sınırı, başlangıç dağılımı, kilitli dolu legacy kayıt ve görseller açık.
