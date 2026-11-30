# 102 — Kampanya ve ordu zekâsı
2026-11-30 · IN_PROGRESS · başlangıç a3037cf4e63b88e5b24969790639b77ab4bb3d7d. MASTER, AGENTS.md; kullanıcı onaylı genel ilk tur, ayrıntılı ikinci tur 136 sonrası. Kök web kapsamı; ayrı Unity/3D ve mevcut oyun davranışları korunur.

## İlk geçiş — sınırlı teknik kapsam
world-ai.js geçersiz parti kapasitesi ve takvim girdilerini denetler; olay çarpanından gelen güvenli tamsayı dışı genişlemeyi reddeder. Üç regresyon testi. Geçerli tamsayı kapasiteleri ve mevcut davranış korunur. Sonlu ancak çok büyük geçerli kapasitelere ayrı ürün üst sınırı konmadı; bu karar açık.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 102.01 | Dünya üzerindeki hedefleri seçme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 102.02 | Güzergâh seçme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 102.03 | Tehlikeleri değerlendirme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 102.04 | Hedef takibi | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 102.05 | Tehditlerden uzaklaşma | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 102.06 | Şehir ziyaretleri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 102.07 | Asker temin etme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 102.08 | Erzak tedarik etme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 102.09 | Orduyu dinlendirme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 102.10 | Orduyu güçlendirme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 102.11 | Karşılaşmalara tepki | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 102.12 | Savaşlara katılma | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 102.13 | Sefer hedeflerini takip etme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 102.14 | Değişen kampanya durumuna uyum sağlama | Mevcut kampanya simülasyonunda sayısal yapılandırma ve takvim kayıtları doğrulanır; yeni karar davranışı yok. |

## Reflection / doğrulama sınırı
Mevcut kaynak ve test sözleşmesi karşılaştırıldı. Exact Web validation ve Chromium kanıtı görülmeden teknik DONE yok. İlk tur kayıtları tam alt dal uygulaması değildir. Rollback: paket commit'ini revert.
