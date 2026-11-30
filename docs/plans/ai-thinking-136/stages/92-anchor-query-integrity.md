# 92 — Doğal çevre nesneleri
2026-11-30 · IN_PROGRESS · başlangıç 82bea8534ac0b9b1612f97382438cd7e2f32c807. MASTER, AGENTS.md; kullanıcı onaylı genel ilk tur, ayrıntılı ikinci tur 136 sonrası. Kök web kapsamı; ayrı Unity/3D, G14 sanat ve D00/D01 dünya veri sınırları korunur.

## İlk geçiş — sınırlı teknik kapsam
AnchorSpatialIndex geçersiz kamera sınırlarına karşı korumalı; büyük seyrek görünürlük sorgusunda boş hücreleri tek tek gezmez. İki regresyon senaryosu. Dünya verisi, nesne dağılımı ve görseller değişmedi.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 92.01 | Yapraklı ağaçlar | Mevcut forest görünürlük indeksi korunur. |
| 92.02 | İğne yapraklı ağaçlar | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 92.03 | Kurak bölge ağaçları | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 92.04 | Çalılar | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 92.05 | Çimenler | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 92.06 | Tarımsal bitkiler | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 92.07 | Küçük taşlar | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 92.08 | Büyük kayalar | Mevcut mountain indeks altyapısı korunur. |
| 92.09 | Kaya oluşumları | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 92.10 | Kütükler | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 92.11 | Dallar | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 92.12 | Toprak yüzey detayları | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 92.13 | Çamur yüzeyleri | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 92.14 | Kum yüzeyleri | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 92.15 | Kar yüzeyleri | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 92.16 | Nesnelerin doğal dağılımı | Geçersiz kamera sınırları reddedilir; büyük seyrek sorgular mevcut bucket üzerinden sıralı taranır. |

## Reflection / doğrulama sınırı
Geçerli mevcut veriler ve çıktı sırası kaynak düzeyinde kontrol edildi. Exact Web validation ve Chromium kanıtı görülmeden teknik DONE yok. İlk tur kapsam kaydı tüm alt dalların tamamlandığı anlamına gelmez. Rollback: paket commit'ini revert.
