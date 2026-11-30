# 71 — Ekipman yönetimi
2026-11-30 · BLOCKED · başlangıç 90a31a7caa8ebaa894246e0c25fcadcd8bb8ba99. AI THINKING CORE v1.0, MASTER, AGENTS.md ve mevcut kök web kaynakları esas. Unity, ayrı 3D hattı, nihai atlas, onay kapıları ve geçerli oyun davranışları korunur.

## İlk geçiş 01–16 — karar özeti
Mevcut veri ile kapsam hedeflerini ayır; önceki kararları ve kaynakları koru. İncelenen BattleAdapter, SoldierInstance, SectorManager, DeployScreen ve mevcut sabitler üzerinden küçük, geri alınabilir veri doğrulama ve test değişikliği seçildi. Yeni oyun kuralı, sanat veya yetkisiz mimari yok. Kullanıcı deneyimi hakkında ölçüm yapılmadı; doğal tarayıcı ve save entegrasyonu açık.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 71.01 | Ekipman tanımı | Mevcut loadout alanları var; onaylı katalog açık. |
| 71.02 | Benzersiz ekipman örneği | Benzersiz ekipman örneği sicili doğrulanmadı. |
| 71.03 | Ekipman sahibi | Mevcut asker nesnesi alanları; kalıcı mülkiyet sicili değil. |
| 71.04 | Ekipman edinme | Kapsamlı edinme kaydı doğrulanmadı. |
| 71.05 | Ekipman satın alma | Mevcut genel ticaret malı kayıtları ayrı. |
| 71.06 | Ekipman dağıtma | Bağımsız dağıtım sicili doğrulanmadı. |
| 71.07 | Ekipman değiştirme | Yeni değiştirme işlevi yok. |
| 71.08 | Ana silah yuvası | Mevcut primary alanı. |
| 71.09 | İkincil silah yuvası | Mevcut secondary alanı; varsayılan boş. |
| 71.10 | Yan silah yuvası | Mevcut sidearm alanı. |
| 71.11 | Fırlatma silahı yuvası | Mevcut throwing alanı; varsayılan boş. |
| 71.12 | Mühimmat yuvası | Mevcut ammo alt kaydı; izolasyon testi. |
| 71.13 | Özel ekipman yuvası | Mevcut special alanı; varsayılan boş. |
| 71.14 | Zırh katmanları | Mevcut armorLoadout veri alanları. |
| 71.15 | Kalkan yuvası | İki mevcut shield alanı; 69 kararı korunur. |
| 71.16 | Binek yuvası | mountType tür etiketi, ayrı binek sicili değil. |
| 71.17 | Ekipman üretim kalitesi | quality alanı; üretim kalite sicili değil. |
| 71.18 | Ekipman uyumluluğu | Onaylı katalog ve uyumluluk sicili açık. |
| 71.19 | Askerin ekipmanlarının kalıcılığı | Kapsamlı save roundtrip doğrulanmadı. |
| 71.20 | Ekipmanların savaş sonrası durumu | Kalıcı ekipman sonuç kaydı doğrulanmadı. |

## Uygulama ve kabul
BattleAdapter ile oluşan mevcut kayıtların farklı askerlere ait bağımsız nesneler olduğunu doğrulayan test eklendi. Yeni ekipman, sahiplik, ekonomi, savaş davranışı veya save şeması yok. 64–70 açık önkoşullar korunur.

## İkinci geçiş / doğrulama sınırı
Kaynak ve test senaryoları karşılaştırıldı. Exact Web validation ve Chromium görülmeden teknik DONE yok; tasarım kapsamı onayı yerine geçmez. Rollback: bu paketin commit'ini revert.
