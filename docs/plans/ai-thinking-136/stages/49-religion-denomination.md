# 49 — Din ve mezhep
2026-11-30 · BLOCKED · başlangıç 07d22a0758c989ede14a90380893b8eda1310aab. MASTER ve PRIOR-STAGE-INDEX (47–50 için önceki eşleşme yok), 34–46 kayıtları, city-overhaul/01-city-system-gdd, region-state.js, events.js, diplomacy.js, DiplomacyManager, city-services ve mevcut smoke kaynakları. Kök web; Unity/3D/D00/D01 değişmez. Öneriler onaylı yeni karar değildir.

## İlk geçiş 01–16
01 din/mezhep/aidiyet ayrımı; 02 kişi/yer/devlet/kurum; 03 GDD ve D00; 04 mevcut shrine ve katalog ayrı; 05 gerçek veri gereksinimi; 06 runtime profil yok; 07 tarihsel çeşitlilik ve kişisel aidiyet; 08 deneyim açık; 09 gerçek politika; 10 tahmin yok; 11 sade kayıt; 12 yeni katalog veya kısıtlama yok; 13 ayrı kimlik; 14 eksik veri; 15 genelleme ve save riski; 16 bloke.

| ID | Özgün başlık | Durum / öneri |
|---|---|---|
| 49.01 | Din kimliği | Öneri: din kimliği ayrı kayıt, tarihsel kapsam D00. |
| 49.02 | Mezhep kimliği | Öneri: mezhep kimliği ayrı kayıt; tarihsel katalog onay bekler. |
| 49.03 | Din ve mezhep ilişkisi | Öneri: din-mezhep ilişkisi açık katalog referansı. |
| 49.04 | Karakterlerin dinî aidiyetleri | 34 kalıcı kişi sicili gerekli; aidiyet tahmin edilmez. |
| 49.05 | Karakterlerin mezhep aidiyetleri | 34 kişi sicili; mezhep aidiyeti tahmin edilmez. |
| 49.06 | Şehirlerin dinî profilleri | 23 gerçek şehir nüfusu/profil gerekli. |
| 49.07 | Bölgelerin dinî profilleri | D00/D01 bölge profili ve gerçek veri gerekli. |
| 49.08 | Devletlerin dinî profilleri | 45 ayrı devlet profili; devlet kimliği din ile eşitlenmez. |
| 49.09 | Dinî topluluklar | 47 gerçek topluluk ve üyelik kayıtları gerekli. |
| 49.10 | Dinî kurumlar | Cami/Medrese katalogda, shrine POI mevcut; dinî yönetim/üyelik sistemi değil. |
| 49.11 | Dinî politikalar | 46 gerçek politika sicili yok. |
| 49.12 | Tanınma durumları | Öneri: tanınma statüsü açık, kaynaklı ve zamanlı; onay bekler. |
| 49.13 | Hoşgörü ve kısıtlama durumları | Öneri: tarihsel tasarım ve politika kaydı; yeni otomatik puan veya kısıtlama yok. |
| 49.14 | Yerel uygulama farklılıkları | Öneri: yerel uygulama ayrı kayıt; din kimliğinden otomatik sonuç çıkmaz. |
| 49.15 | Dinî bağlamın olaylarla ilişkisi | Mevcut shrine pilgrimage bölge etkisi var; 48 zaman guard bunu da kapsar; din profili simülasyonu değil. |

## Uygulama ve kabul
Tasarım değerlendirmesi. Mevcut Cami/Medrese ve shrine mekanikleri korunur. Yeni din/mezhep listesi, tarihsel demografi, aidiyet tahmini, politika veya kısıtlama üretilmedi. Gerçek veri, 34/23/45 ve tarihsel kapsam onayı gerekli; mevcut regional modifier testi din sistemi kabulü değildir.

Gerçek uygulama yok; ikinci geçiş ve kabul açık.
