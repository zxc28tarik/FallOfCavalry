# 57 — Asker sınıfları
2026-11-30 · IN_PROGRESS · başlangıç 12b4f12109ef30b67edbd2c1e39c7f485e6dcc37. AI THINKING CORE çalışma anayasası/iki geçiş; MASTER, PRIOR-STAGE-INDEX, PRIOR-247-CROSSWALK, recruitment.js, constants/world.js, city-services, CityManager, EconomyManager, SaveManager. Kök web; Unity, 3D dalı, nihai atlas, savaş davranışları ve sanat değişmez. Öneri onaylı yeni karar değildir.

## İlk geçiş 01–16
01 sınıf etiketi ile gerçek katalog ayrımı; 02 genel class ve tpl label; 03 mevcut katalog/KISS 19; 04 sunum helper; 05 yeni sınıf yerine anlaşılır mevcut etiketi; 06 ham class kodu UI; 07 ID ve mevcut içerik korunur; 08 deneyim ölçülmedi; 09 doğru bilgi; 10 Türkçe sınıf; 11 yeni ekran yok; 12 yeni sınıf/ekipman/davranış yok; 13 tek mapping; 14 unknown ve prototype key; 15 tüm mevcut katalog fixture; 16 mevcut 3D ve tam sınıf sistemi açık.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 57.01 | Hafif piyade | Mevcut infantry genel sınıfı; ayrı hafif sınıf kaydı doğrulanmadı. |
| 57.02 | Ağır piyade | Mevcut heavy_inf etiketi Türkçeleştirildi. |
| 57.03 | Kılıçlı piyade | Mevcut şablon adı; ayrı class değildir. |
| 57.04 | Mızraklı piyade | Mevcut şablon adı; ayrı class değildir. |
| 57.05 | Kalkanlı piyade | Ayrı class mevcut temin kataloğunda doğrulanmadı. |
| 57.06 | Okçu | Mevcut archer genel sınıf etiketi. |
| 57.07 | Ateşli silahlı piyade | Ayrı class mevcut temin kataloğunda doğrulanmadı. |
| 57.08 | Hafif süvari | Mevcut cavalry genel sınıf etiketi. |
| 57.09 | Ağır süvari | Mevcut elite_cav genel sınıf etiketi; birebir tarihsel ağır süvari iddiası yok. |
| 57.10 | Mızraklı süvari | Ayrı class mevcut temin kataloğunda doğrulanmadı. |
| 57.11 | Kılıçlı süvari | Ayrı class mevcut temin kataloğunda doğrulanmadı. |
| 57.12 | Atlı okçu | Ayrı class mevcut temin kataloğunda doğrulanmadı. |
| 57.13 | Topçu | Mevcut siege genel sınıfı topçu olarak varsayılmaz. |
| 57.14 | Özel askerî sınıflar | Mevcut özel şablonlar korunur; yeni sınıf yok. |
| 57.15 | Devletlere özgü asker tipleri | Devlet bazlı temin kataloğu doğrulanmadı. |
| 57.16 | Bölgelere özgü asker tipleri | Bölge bazlı temin kataloğu doğrulanmadı. |
| 57.17 | Asker sınıfının savaş rolü | Mevcut oyun davranışı değiştirilmedi. |
| 57.18 | Asker sınıfının ekipman izinleri | 71 ekipman izinleri açık; değiştirilmedi. |
| 57.19 | Asker sınıfları arasındaki avantaj ve dezavantajlar | Mevcut oyun dengeleri ve sınıf ilişkileri değişmedi. |

## Uygulama ve kabul
57A: js/ui/recruit-info-model.js mevcut temin class ID'leri için Türkçe sunum etiketi, bilinmeyen için açık fallback; city-services mevcut sınıf satırında kullanır. Test mevcut katalog kapsamını doğrular; gerçek sınıf verisi/denge/ekipman ve 3D model değişmedi. Yeni sınıf oluşturulmadı.

Rollback: ilgili kaynak, tests/unit/recruit-record-presentation.test.js ve sunum helper değişikliklerini revert. Reflection exact CI sonrası.

## İkinci geçiş / kabul
Exact a6e54170b37710a8972b91a9e4dc9e1b2fb82f72: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46431272916), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46431272806) completed/success. Reflection ve 01–16 yeniden taramada mevcut kayıt/sunum kontrolleri kabul; doğal işe alım akışı, kalıcı kişi ve sınıf sicili açık. DONE yalnız mevcut teknik kapsam.
