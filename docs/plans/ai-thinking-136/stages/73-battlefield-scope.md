# 73 — Savaş alanı tasarımı
2026-11-30 · BLOCKED · başlangıç 90a31a7caa8ebaa894246e0c25fcadcd8bb8ba99. AI THINKING CORE v1.0, MASTER, AGENTS.md ve mevcut kök web kaynakları esas. Unity, ayrı 3D hattı, nihai atlas, onay kapıları ve geçerli oyun davranışları korunur.

## İlk geçiş 01–16 — karar özeti
Mevcut veri ile kapsam hedeflerini ayır; önceki kararları ve kaynakları koru. İncelenen BattleAdapter, SoldierInstance, SectorManager, DeployScreen ve mevcut sabitler üzerinden küçük, geri alınabilir veri doğrulama ve test değişikliği seçildi. Yeni oyun kuralı, sanat veya yetkisiz mimari yok. Kullanıcı deneyimi hakkında ölçüm yapılmadı; doğal tarayıcı ve save entegrasyonu açık.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 73.01 | Savaş alanı boyutları | Mevcut BATTLEFIELD_WIDTH/HEIGHT; nihai harita standardı değil. |
| 73.02 | Savaş alanı sınırları | Mevcut sınırlar değiştirilmedi. |
| 73.03 | Arazi geometrisi | Nihai arazi kaynağı ve entegrasyon açık. |
| 73.04 | Yükseklik farklılıkları | Yeni yükseklik modeli yok. |
| 73.05 | Tepeler | Yeni arazi üretimi yok. |
| 73.06 | Vadiler | Yeni arazi üretimi yok. |
| 73.07 | Ormanlar | Yeni arazi üretimi yok. |
| 73.08 | Açık alanlar | Yeni arazi üretimi yok. |
| 73.09 | Kayalıklar | Yeni arazi üretimi yok. |
| 73.10 | Nehirler | D00/D01 ve çevre sanat kapısı açık. |
| 73.11 | Geçiş noktaları | D00/D01 ve çevre sanat kapısı açık. |
| 73.12 | Yollar | D00/D01 ve çevre sanat kapısı açık. |
| 73.13 | Doğal engeller | Yeni çevre sistemi yok. |
| 73.14 | Yapay engeller | Yeni çevre sistemi yok. |
| 73.15 | Görüş alanları | Mevcut davranış değişmedi. |
| 73.16 | Hareket alanları | Mevcut davranış değişmedi. |
| 73.17 | Orduların başlangıç bölgeleri | Mevcut sahne düzeni değişmedi. |
| 73.18 | Savaş alanı çevre detayları | Yeni görsel üretimi yok. |
| 73.19 | Savaş alanının dünya coğrafyasıyla ilişkisi | D00/D01 nihai coğrafya kararı açık. |
| 73.20 | Farklı arazilerin taktiksel değeri | Mevcut oyun dengesi değişmedi. |

## Uygulama ve kabul
Kök web sabitleri ve mevcut geçici sahne ile nihai coğrafya/çevre tasarımı birbirinden ayrıldı. Yeni harita, arazi, sanat ve oynanış mekanizması oluşturulmadı; D00/D01 ve ilgili G kapıları açık.

## İkinci geçiş / doğrulama sınırı
Kaynak ve test senaryoları karşılaştırıldı. Exact Web validation ve Chromium görülmeden teknik DONE yok; tasarım kapsamı onayı yerine geçmez. Rollback: bu paketin commit'ini revert.
