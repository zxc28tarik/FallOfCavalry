# 24 — Şehir yönetimi
2026-11-30 · IN_PROGRESS · başlangıç fc4201eeac2a28e413bfccd2dd874f4b554336fb. 21/22 exact Web ve Chromium PASS. Kaynak: MASTER, docs/city-overhaul/05-city-gameplay-mechanics.md konut/organik ilişki tasarımı, js/world/world-generator.js _makeSettlement, city-state, city-services, CityManager ve DiplomacyManager. Kök web mevcut kapsam; Unity, 3D ve nihai dünya değişmez.

## İlk geçiş 01–16
01 mevcut yönetim yetkisi ve işlem geri bildirimi; 02 ownerFactionId, owner, art kimliği, eksik sahiplik ve reddedilen inşa; 03 mevcut sahiplik/inşa politikası; 04 canPlayerManageSettlement tek kontrol; 05 yeni makam veya panel yerine mevcut bilgi ve guard; 06 helper default Ottoman ile yetki verebiliyordu, inşa yetki kontrolünden önce state initialize, ret mesajı UI'da kayboluyordu; 07 salt bilgi vs yönetim hakkı; 08 kullanıcı deneyimi ölçülmedi; 09 mevcut yetkiyi açıkla; 10 mesaj ve yönetilebilir alan değeri; 11 role=status; 12 gerçek yönetici/personel/uzaktan yönetim/şehir metrikleri yok; 13 mevcut helper ve feedback; 14 gerçek owner, reject before state, no mutation; 15 unit ve Chromium; 16 yetki testi tüm ekonomi işlemlerinin atomik olduğunu kanıtlamaz. İkinci geçiş exact CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 24.01 | Şehir sahibi | ownerFactionId öncelikli, owner legacy fallback; olmayan sahiplik yetki vermez. |
| 24.02 | Şehir yöneticisi | Ayrı atanan yönetici kaydı doğrulanmadı; 34–44. |
| 24.03 | Kethüda | Kethüda altyapı yöneten tasarım/etiket, gerçek kişi ataması yok. |
| 24.04 | Yerel görevliler | Mevcut sabit idari bina kataloğu yerel görevli kaydı değildir. |
| 24.05 | Görevli atama | Atama mekanizması 44; bu tur yok. |
| 24.06 | Görevden alma | Görevden alma 44; bu tur yok. |
| 24.07 | Yetki sınırları | canPlayerManageSettlement gerçek owner karşılaştırır; reddedilen inşa state oluşturmaz. |
| 24.08 | Yönetim kararları | Mevcut inşa ve salt bilgi; geniş karar yetkisi yok. |
| 24.09 | Bina ve alan kararları | constructBuildingOnParcel mevcut, geri bildirim eklendi; maliyet/formül korunur. |
| 24.10 | Şehir serveti | Doğrulanmış şehir serveti metriği yok; oyuncu altını ile karıştırılmaz. |
| 24.11 | Şehir düzeni | GDD organik düzen; ayrı doğrulanmış metrik yok. |
| 24.12 | Şehir sağlığı | Healing hizmeti şehir sağlık metriği değildir. |
| 24.13 | Şehir güvenliği | CityManager bazı security güncellemeleri mevcut, başlangıç fallback ve bağlam ayrı; yeni puan/etki eklenmedi. |
| 24.14 | Mahalle ihtiyaçları | Konut alanı mevcut, mahalle ihtiyaç kaydı doğrulanmadı. |
| 24.15 | Yerel şikâyetler | Şikâyet mekanizması doğrulanmadı. |
| 24.16 | Anlaşmazlıklar | Yerel anlaşmazlık simülasyonu doğrulanmadı. |
| 24.17 | Uzlaşma süreçleri | Uzlaşma simülasyonu doğrulanmadı. |
| 24.18 | Şehir yönetim raporları | Defterhane salt mevcut nüfus/garnizon/vergi, gerçek raporlar 52. |
| 24.19 | Uzaktan şehir yönetimi | Uzaktan yönetim yeni sistem; mevcut şehir erişimi korunur. |
| 24.20 | Şehir yönetiminin değişmesi | Sahiplik değişimi ve görevli yetki devri ayrı; yetki her inşada tekrar kontrol edilir. |

## 24A
3eaa11f037b6300402a53b07f73e1df7dad1fee6: canPlayerManageSettlement kayıtlı current owner string ile açık eşleşme, tarihsel fallback yetki vermiyor. constructBuildingOnParcel authorization state oluşturmadan önce; mevcut ücret ve inşa koşulları korunur. Overview yetkisiz oyuncuya geliştirilebilir alan sayısı — ve yetki durumu; click sonucu role=status geri bildirim, alan değiştirme/şehir açma-kapama reset. Unit geçerli/eksik/çelişkili sahiplik ve rejected construction no mutation; browser overview permission metni. Gerçek başarılı/reddedilen inşa DOM akışı ve kayıt işlemi ayrı açık, bu tur atomik finans değişikliği yok. getCurrentOwnerFactionId art/display fallback diğer kullanım yerlerinde korunur. Eski GDD memur/adalet/rapor/organik ilişkileri tasarım olarak korunur, sahte metrik veya kişi oluşturulmadı.

## İkinci geçiş / kabul
Exact 0028bbc11d1225f790df8524bdb53e8e803e74f6: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46390780748) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46390780591) completed/success. Reflection ve 01–16 tekrar: mevcut kayıt sunumu, yetki ve reddedilen state mutation kapsamı testle kabul; gerçek demografi, makamlar, doğal inşa akışı ve organik şehir metrikleri açık. DONE yalnız mevcut teknik kapsam.
