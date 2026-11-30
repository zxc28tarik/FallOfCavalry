# 72 — Savaşın başlatılması
2026-11-30 · IN_PROGRESS · başlangıç 90a31a7caa8ebaa894246e0c25fcadcd8bb8ba99. AI THINKING CORE v1.0, MASTER, AGENTS.md ve mevcut kök web kaynakları esas. Unity, ayrı 3D hattı, nihai atlas, onay kapıları ve geçerli oyun davranışları korunur.

## İlk geçiş 01–16 — karar özeti
Mevcut veri ile kapsam hedeflerini ayır; önceki kararları ve kaynakları koru. İncelenen BattleAdapter, SoldierInstance, SectorManager, DeployScreen ve mevcut sabitler üzerinden küçük, geri alınabilir veri doğrulama ve test değişikliği seçildi. Yeni oyun kuralı, sanat veya yetkisiz mimari yok. Kullanıcı deneyimi hakkında ölçüm yapılmadı; doğal tarayıcı ve save entegrasyonu açık.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 72.01 | Savaş nedenleri | Mevcut karşılaşma akışı korunur. |
| 72.02 | Savaşa giren taraflar | Mevcut taraf kayıtları korunur. |
| 72.03 | Saldıran taraf | Mevcut etiketler korunur. |
| 72.04 | Savunan taraf | Mevcut etiketler korunur. |
| 72.05 | Savaş türü | Yeni oyun modu yok. |
| 72.06 | Savaş konumu | Nihai atlas ve konum kararı açık. |
| 72.07 | Katılan ordular | BattleAdapter mevcut kayıtları; kalıcı sicil açık. |
| 72.08 | Katılan komutanlar | 55 komutan bağımlılığı açık. |
| 72.09 | Katılan asker grupları | Mevcut grup kayıtları korunur. |
| 72.10 | Savaş başlangıç koşulları | Arayüzde mevcut sınırlarla tutarlı seçim. |
| 72.11 | Kampanya durumunun savaşa aktarılması | Mevcut köprü korunur; doğal entegrasyon doğrulanmadı. |
| 72.12 | Savaş öncesi taraf bilgilerinin sunulması | Yeni ekran yok; geçersiz seçim bildirimi. |
| 72.13 | Savaşa girmeden geri çekilme | Mevcut geri çekilme davranışı değiştirilmedi. |

## Uygulama ve kabul
DeployScreen başlangıç seçimini mevcut izin aralığına sınırlar; geçersiz sayısal seçimde onay callback çalışmaz. Mevcut geçerli akış, ekran düzeni ve oyun kuralları korunur. Doğal tarayıcı doğrulaması açık.

## İkinci geçiş / doğrulama sınırı
Kaynak ve test senaryoları karşılaştırıldı. Exact Web validation ve Chromium görülmeden teknik DONE yok; tasarım kapsamı onayı yerine geçmez. Rollback: bu paketin commit'ini revert.
