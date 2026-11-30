# 104 — Tüccar ve kervan zekâsı
2026-11-30 · IN_PROGRESS · başlangıç 3d9f3af9b0539d1a7958a99699279cf16e9c3650. MASTER, AGENTS.md; kullanıcı onaylı genel ilk tur, ayrıntılı ikinci tur 136 sonrası. Kök web kapsamı; ayrı Unity/3D ve mevcut oyun kuralları korunur.

## İlk geçiş — sınırlı teknik kapsam
EncounterManager aynı karşılaşma için mükerrer trade overlay üretmez; panel kapatıldıktan sonra tekrar açılabilir. İki regresyon testi; fiyat, ticaret bütçesi ve kervan davranışı değiştirilmedi.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 104.01 | Şehir fiyatlarını değerlendirme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 104.02 | Ticaret fırsatlarını belirleme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 104.03 | Mal satın alma kararı | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 104.04 | Mal satma kararı | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 104.05 | Kervan kapasitesini değerlendirme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 104.06 | Ticaret bütçesini yönetme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 104.07 | Ticaret güzergâhı seçme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 104.08 | Yolculuk riskini değerlendirme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 104.09 | Şehir taleplerini değerlendirme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 104.10 | Değişen fiyatlara tepki | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 104.11 | Tedarik görevlerini yerine getirme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 104.12 | Kervan kayıplarına tepki | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 104.13 | Ticaret kararlarını mevcut bilgilerle verme | Mevcut karşılaşma ticaret panelinin tekrar açılmasına karşı koruma; yeni ticaret karar algoritması yok. |

## Reflection / doğrulama sınırı
Mevcut kaynak ve test sözleşmesi karşılaştırıldı. Exact Web validation ve Chromium kanıtı görülmeden teknik DONE yok. İlk tur kayıtları tam alt dal uygulaması değildir. Rollback: paket commit'ini revert.
