# 44 — Görevlendirme ve yetki sistemi
2026-11-30 · BLOCKED · başlangıç dc35f203854dbbbd2a5e7ef2186eedb5a56a5722. MASTER, 24/25/30/34/39–42 kayıtları, factions.js, diplomacy.js, DiplomacyManager, settlement-ownership, city-state, world-hud-model ve mevcut testler esas. Ana web kampanya; Unity/3D, D00/D01 nihai coğrafya değişmez. Öneriler onaylanmış kullanıcı kararı değildir.

## İlk geçiş 01–16
01 yetki ile sahiplik ayrımı; 02 görev/rol/kapsam/konum; 03 24/34/39/43; 04 açık işlem izinleri; 05 ortak görev sözleşmesi; 06 kişisel atama yok; 07 esneklik vs tutarlılık; 08 doğal deneyim açık; 09 görev seçimleri gerçek yetki gerektirir; 10 gerekçe; 11 sade görev sunumu; 12 makam/uzaktan yönetim yok; 13 kişi+görev+hedef; 14 çakışma/iptal; 15 yetkisiz işlem ve save; 16 gerçek uygulama yok.

| ID | Özgün başlık | Mevcut durum / öneri |
|---|---|---|
| 44.01 | Görev kimliği | Öneri: benzersiz görevId, kişi ve makam kimliğinden ayrı. |
| 44.02 | Görev türü | Öneri: görev türü gerçek hedef ve işlem izinleri ile tanımlanır. |
| 44.03 | Görevlendirilen karakter | 34 kayıtlı kişiId; roster label yeterli değil. |
| 44.04 | Görev hedefi | Öneri: mevcut hedef varlık kimliği ve türü. |
| 44.05 | Görevin başlangıç zamanı | Öneri: gerçek oyun günü ve başlangıç olayı. |
| 44.06 | Görevin durumu | Öneri: aktif/bitti/iptal gibi açık durumlar; kesin geçişler onay bekliyor. |
| 44.07 | Yetki türü | Öneri: işlem izni, rol adıyla karıştırılmaz. |
| 44.08 | Yetki kapsamı | Öneri: belirli varlık/işlem kapsamı, varsayılan ret. |
| 44.09 | Yardımcı yönetici | Yardımcı yönetici rolü tasarım; yetki kapsamı onay bekliyor. |
| 44.10 | Yönetici | Yönetici rolü tasarım; sahiplik otomatik devrolmaz. |
| 44.11 | Tam yetkili temsilci | Temsilci rolü tasarım; açık sınırlar, tüm yetkiler otomatik değil. |
| 44.12 | Fiziksel bulunma gereksinimi | Öneri: görev türüne bağlı mevcut konum kontrolü. |
| 44.13 | Uzaktan görev yapabilme | Öneri: uzaktan işlem ayrı izin ve bilgi güncelliği gerektirir. |
| 44.14 | Birden fazla göreve atanma | Öneri: eş zamanlı görevler yalnız uygun ve çakışmasızsa. |
| 44.15 | Görev çakışmaları | Öneri: konum, zaman ve münhasır görev çakışma denetimi. |
| 44.16 | Görev devri | Öneri: devir işlemi eski/yeni kişi ve olay; açık onay. |
| 44.17 | Görev iptali | Öneri: iptal sonrası yetki kapanır; geçmiş saklanır. |
| 44.18 | Görevlinin bağımsız karar sınırları | Öneri: kişi kararları kayıtlı görev ve bilgi sınırlarına bağlı; 39. |

## Uygulama ve kabul
Tasarım önerileri; mevcut canPlayerManageSettlement korunur, görev yetkisi eklenmedi. Kabul: gerçek kişi/organizasyon sicili, kapsam ve iptal testleri, çakışma, ölüm/ayrılma, UI ve save roundtrip. Rol yetki matrisi ve mimari onay açık.

Gerçek uygulama ve kanıt olmadığı için ikinci geçiş ve DONE açık.
