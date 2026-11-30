# 59 — Birlik grupları
2026-11-30 · IN_PROGRESS · başlangıç a6e54170b37710a8972b91a9e4dc9e1b2fb82f72. AI THINKING CORE 1.0 çalışma anayasası ve iki geçiş; MASTER, PRIOR-STAGE-INDEX, UnitGroup ve testi, supplies/capacity, EconomyManager, AccountingUI, SaveManager snapshot ve mevcut unit testleri esas. Kök web; Unity ve ayrı 3D dalı değişmez. Öneriler onaylanmış karar değildir.

## İlk geçiş 01–16
01 grup veri bütünlüğü; 02 array/null ve bool; 03 KISS ve mevcut grup kapsayıcı; 04 salt veri query; 05 yeni sistem yerine defensive guard; 06 invalid references crash; 07 referans ve indeks düzeni korunur; 08 doğal kullanım ölçülmedi; 09 gerçek kayıt; 10 yeni HUD yok; 11 küçük değişiklik; 12 oyun hareketi, davranışı, diziliş ve yeni grup sistemi değişmez; 13 mevcut getter; 14 bool ve boş dizi; 15 fixture; 16 aktif ana kampanya entegrasyonu doğrulanmadı.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 59.01 | Birlik kimliği | Mevcut UnitGroup.id, ayrı kampanya kayıt kimliği yok. |
| 59.02 | Birlik adı | Kalıcı grup adı sicili yok. |
| 59.03 | Birlik türü | Mevcut UnitGroup.unitClass korunur. |
| 59.04 | Birlik mevcudu | size tüm kayıt yuvaları; aliveSoldiers yalnız nesne ve alive===true, malformed guard. |
| 59.05 | Birlik komutanı | 55 komutan sicili açık. |
| 59.06 | Birlik askerleri | Mevcut soldiers array; array olmayan veri boş olarak ele alınır. |
| 59.07 | Birlik deneyimi | 60 deneyim sicili açık. |
| 59.08 | Birlik eğitimi | 60 eğitim açık. |
| 59.09 | Birlik ekipman dağılımı | 71 ekipman sistemi ayrı. |
| 59.10 | Birlik morali | Mevcut oyun moral davranışı değiştirilmedi. |
| 59.11 | Birlik disiplini | Kalıcı disiplin kaydı yok; mevcut davranış değişmedi. |
| 59.12 | Birlik yorgunluğu | Mevcut oyun davranışı değişmedi. |
| 59.13 | Birliklerin birleştirilmesi | Kampanya grup birleşme sicili yok. |
| 59.14 | Birliklerin bölünmesi | Kampanya grup bölünme sicili yok. |
| 59.15 | Askerlerin birlikler arasında aktarılması | Kalıcı asker aktarım kaydı yok. |
| 59.16 | Birliklerin yeniden düzenlenmesi | Önceki 3D grup kararları ayrı hat; yeni düzenleme uygulanmadı. |

## Uygulama ve kabul
UnitGroup constructor array guard ve aliveSoldiers null/primitive/boolean doğrulaması. size yuva sayısı korunur, geçerli referanslar ve indeks sırası değişmez. Bu mevcut Phaser veri kapsayıcısının unit düzeltmesidir; kampanya ve ayrı 3D dalı entegrasyonu iddia edilmez. Önceki 3D 02/03/06/08/10/13/14/15/17/19 kayıtları korunur.

Rollback: ilgili kaynak ve test değişiklikleri revert. Reflection exact CI sonrası.

## İkinci geçiş / kabul
Exact ff5decec2e38e3238afa66da6c4819e3ddf24a0a: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46433431739), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46433431766) completed/success. Reflection ve 01–16 yeniden tarama: mevcut veri/rapor düzeltmeleri kabul; doğal grup entegrasyonu ve özel UI/save roundtrip açık. Gerçek grup/lojistik/maaş sicili tamamlanmadı. DONE yalnız mevcut teknik kapsam.
