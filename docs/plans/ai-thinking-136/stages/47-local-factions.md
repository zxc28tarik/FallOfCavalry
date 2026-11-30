# 47 — Hizipler ve yerel güç çevreleri
2026-11-30 · BLOCKED · başlangıç 07d22a0758c989ede14a90380893b8eda1310aab. MASTER ve PRIOR-STAGE-INDEX (47–50 için önceki eşleşme yok), 34–46 kayıtları, city-overhaul/01-city-system-gdd, region-state.js, events.js, diplomacy.js, DiplomacyManager, city-services ve mevcut smoke kaynakları. Kök web; Unity/3D/D00/D01 değişmez. Öneriler onaylı yeni karar değildir.

## İlk geçiş 01–16
01 yerel hizip vs devlet; 02 üyelik/etki/kaynak; 03 34/43/44; 04 gerçek referans; 05 ortak kayıt; 06 runtime yok; 07 çoklu üyelik vs tutarlılık; 08 deneyim açık; 09 gerçek çıkar; 10 kayıtlı neden; 11 sade veri; 12 yeni mekanik yok; 13 ayrı kimlik; 14 çevrim/çift sayım; 15 save/ölüm; 16 bloke.

| ID | Özgün başlık | Durum / öneri |
|---|---|---|
| 47.01 | Tüccar güç çevreleri | Tüccar party mevcut; kişi/sermaye ağı 32 açık. |
| 47.02 | Askerî güç çevreleri | Mevcut asker roster, siyasi çevre üyeliği değil. |
| 47.03 | Dinî güç çevreleri | 49 dinî topluluk kaydı bağımlı. |
| 47.04 | Lonca ve zanaatkâr çevreleri | Lonca Konağı katalogda; gerçek üyelik ve ekonomik hesap yok. |
| 47.05 | Şehir ileri gelenleri | Kişi sicili 34 ve görev 44 gerekli. |
| 47.06 | Himaye ve hane çevreleri | 41 hane üyeliği ve himaye bağları ayrı. |
| 47.07 | Aşiret ve göçebe çevreleri | Göçebe dünya varlıkları, gerçek çevre üyeliği doğrulanmadı. |
| 47.08 | Güç çevresi liderleri | Öneri: mevcut kişi kimliği ile liderlik kaydı. |
| 47.09 | Güç çevresi üyeleri | Öneri: açık kişi ve çevre kimliği ile üyelik. |
| 47.10 | Alt güç çevreleri | Öneri: alt çevre bağında çevrim kontrolü. |
| 47.11 | Çoklu üyelik | Öneri: çoklu üyelik mümkündür; yetki çakışmaları 44. |
| 47.12 | Üyelerden kaynaklanan nüfuz | Öneri: gerçek üyelik ve kayıtlı etkiler; uydurma güç puanı yok. |
| 47.13 | Gerçek ekonomik güç | 25/30/32 gerçek mülk, bütçe ve ticaret kayıtları. |
| 47.14 | Gerçek askerî güç | 54 gerçek ordu kayıtları; soyut güç türetme yok. |
| 47.15 | Güç çevrelerinin tutumları | Öneri: kayıtlı tutum, gerekçe ve tarih; faction ilişkisi ayrı. |
| 47.16 | Siyasi baskı | Tasarım kapsamı; 48 yerel siyaset ve gerçek yetki gerektirir. |
| 47.17 | Oyuncuyla ilişkiler | 38 kişi ilişkileri ile çevre tutumu ayrı tutulur. |
| 47.18 | Devletle ilişkiler | Öneri: kayıtlı devlet/çevre bağı, gerçek yetkilerden ayrı. |

## Uygulama ve kabul
Kalıcı kişi, üyelik, ekonomi ve yetki sicili bulunmadığından uygulama bloke. Öneriler: ayrı çevre kimliği, liderlik, üyelik ve kaynaklı tutum; mevcut devlet faction kimliğini yerel hizip olarak yeniden kullanma. Gerçek üyelik/çevrim/çift sayım ve save testleri gereklidir.

Gerçek uygulama yok; ikinci geçiş ve kabul açık.
