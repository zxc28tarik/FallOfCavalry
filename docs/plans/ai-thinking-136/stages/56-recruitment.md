# 56 — Asker temini
2026-11-30 · IN_PROGRESS · başlangıç 12b4f12109ef30b67edbd2c1e39c7f485e6dcc37. AI THINKING CORE çalışma anayasası/iki geçiş; MASTER, PRIOR-STAGE-INDEX, PRIOR-247-CROSSWALK, recruitment.js, constants/world.js, city-services, CityManager, EconomyManager, SaveManager. Kök web; Unity, 3D dalı, nihai atlas, savaş davranışları ve sanat değişmez. Öneri onaylı yeni karar değildir.

## İlk geçiş 01–16
01 tekrar görünen teklifler; 02 roster/offer id ve invalid kayıt; 03 34/36 mevcut kiralama; 04 ortak listAvailableRecruitOffers; 05 yeni kaynak simülasyonu yerine mevcut görünüm; 06 UI pool stale ve id0 fallback; 07 gerçek mevcut roster ile teklif görünümü; 08 doğal oyuncu ölçümü açık; 09 yalnız uygun mevcut kayıt; 10 işlem sonucu; 11 ek menü yok; 12 yeni maliyet/yenileme yok; 13 küçük ortak helper; 14 duplicate/empty/id0; 15 fixture; 16 kalıcı kaynak sicili değil.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 56.01 | Asker temin kaynakları | Mevcut tier temelli teklif havuzu. |
| 56.02 | Şehirlerden asker toplama | Mevcut şehir teklif ekranı; daha önce alınmış teklif listeden dışlanır. |
| 56.03 | Yerleşimlerden asker toplama | Mevcut yerleşim tier kaydı; id 0 korunur. |
| 56.04 | Gönüllü askerler | Gönüllü kişi kaydı yok. |
| 56.05 | Hizmete bağlı askerler | Hizmet görevi sicili yok. |
| 56.06 | Tımarlı askerler | Tımar 25/41 açık. |
| 56.07 | Paralı askerler | Mevcut ücretli kiralama. |
| 56.08 | Mevcut askerî kurumlardan temin | Askerî kurum entegrasyonu açık; kilitler korunur. |
| 56.09 | Temin yetkisi | Mevcut hizmet ve mali koşullar; yeni yetki yok. |
| 56.10 | Temin edilebilir asker sayısı | Mevcut teklif havuzu; duplicate ve alınmış kayıtlar görünmez. |
| 56.11 | Asker temin maliyeti | Mevcut fiyat ve canHire kontrolü korunur. |
| 56.12 | Asker temin kayıtları | Roster teklif kimliği; kalıcı işe alım geçmişi yok. |
| 56.13 | Askerlerin kökeni | Kalıcı köken sicili yok; mevcut teklif kimliği yerleşim ID içerir. |
| 56.14 | Askerlerin orduya katılması | Mevcut hireUnit ve sonuç geri bildirimi. |
| 56.15 | Temin kaynaklarının yenilenmesi | Ayrı legacy refresh mekanizması var; aktif deterministik pool için yeni yenileme politikası seçilmedi. |

## Uygulama ve kabul
56A: recruitment.js listAvailableRecruitOffers salt okunur filtre, nullish yerleşim ID, duplicate hire string kimlik eşleşmesi. city-services render ve hire aynı filtreyi kullanır, CityManager sonuç döndürür. Mevcut normal fiyatlar, tier, servis kilidi ve seed politikası korunur. Ölen/ayrılan kişinin aynı seed teklifinin yeniden çıkması ve kalıcı kaynak tükenmesi açık. Yeni doğal DOM işe alım testi yok.

Rollback: ilgili kaynak, tests/unit/recruit-record-presentation.test.js ve sunum helper değişikliklerini revert. Reflection exact CI sonrası.

## İkinci geçiş / kabul
Exact a6e54170b37710a8972b91a9e4dc9e1b2fb82f72: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46431272916), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46431272806) completed/success. Reflection ve 01–16 yeniden taramada mevcut kayıt/sunum kontrolleri kabul; doğal işe alım akışı, kalıcı kişi ve sınıf sicili açık. DONE yalnız mevcut teknik kapsam.
