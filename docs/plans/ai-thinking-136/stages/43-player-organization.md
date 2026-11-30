# 43 — Oyuncu organizasyonu
2026-11-30 · BLOCKED · başlangıç dc35f203854dbbbd2a5e7ef2186eedb5a56a5722. MASTER, 24/25/30/34/39–42 kayıtları, factions.js, diplomacy.js, DiplomacyManager, settlement-ownership, city-state, world-hud-model ve mevcut testler esas. Ana web kampanya; Unity/3D, D00/D01 nihai coğrafya değişmez. Öneriler onaylanmış kullanıcı kararı değildir.

## İlk geçiş 01–16
01 organizasyon ile party ayrımı; 02 sekiz kol ve üyelik; 03 34/41/42; 04 referans modeli; 05 mevcut kayıtları tekrar kopyalama; 06 kalıcı organizasyon sicili bulunmadı; 07 üyelik ve yetki ayrımı; 08 oyuncu deneyimi açık; 09 gerçek görev kararları; 10 kaynaklı durum; 11 mevcut HUD korunur; 12 yeni mimari bağlanmaz; 13 ayrı kimlik/üyelik; 14 çakışma/çevrim; 15 save ve çift mülkiyet riski; 16 gerçek uygulama yok.

| ID | Özgün başlık | Mevcut durum / öneri |
|---|---|---|
| 43.01 | Oyuncunun yakın grubu | Mevcut playerParty ve roster, tam kişi üyeliği değil. |
| 43.02 | Hane halkı | 41 hane sicili bağımlılığı. |
| 43.03 | Ordu | Mevcut roster, ayrı ordu organizasyon sicili yok. |
| 43.04 | Yerleşimler | Mevcut settlement owner, 24/25; örgüt üyeliği değil. |
| 43.05 | Mülkler | 25 özel mülk sicili yok. |
| 43.06 | Üretim | 27 üretim tesisi/görev kaydı yok. |
| 43.07 | Ticaret | 31 mevcut işlemler; gerçek örgütsel ticaret kolu yok. |
| 43.08 | Diplomasi | Mevcut faction diplomasisi; temsilci ataması yok. |
| 43.09 | Organizasyon üyeliği | Öneri: kalıcı kişiId ve organizationId üzerinden üyelik. |
| 43.10 | Üyelik türleri | Öneri: üyelik türü ve yetki ayrı; Party/Household/Army eş anlamlı değil. |
| 43.11 | Üyeliğin başlatılması | Öneri: açık üyelik başlangıç olayı ve kaynak. |
| 43.12 | Üyeliğin sonlandırılması | Öneri: üyelik bitişi, görev kapanışı ve tarih; kişi kaydı silinmez. |
| 43.13 | Karakterin birden fazla kola üyeliği | Öneri: farklı kollara üyelik mümkün; görev ve konum çakışması 44 ile denetlenir. |
| 43.14 | Organizasyon hiyerarşisi | Öneri: kol ve bağlılık kaydı; hiyerarşi çevrimleri engellenir. |
| 43.15 | Organizasyonun büyümesi | Öneri: gerçek üyelik/varlık değişikliklerinden, otomatik soyut güç puanı yok. |
| 43.16 | Organizasyonun dağılması | Öneri: kol/üyelik kapanışı, mülk/borç çözümü ayrı. |
| 43.17 | Organizasyonun oyuncuya sunulması | Öneri: mevcut Party HUD korunur; yeni örgüt paneli gerçek kayıtlar sonrasında. |

## Uygulama ve kabul
Tasarım önerileri; gerçek kişi ve organizasyon sicili, 25/30/41/42/44 bağımlı. Kabul: üyelik kimliği, başlangıç/bitiş olayları, birden çok kol üyeliği ve yetki/konum çakışması testleri, gerçek UI ve save roundtrip. Yeni kod yok.

Gerçek uygulama ve kanıt olmadığı için ikinci geçiş ve DONE açık.
