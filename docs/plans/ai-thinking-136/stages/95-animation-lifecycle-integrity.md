# 95 — Savaş animasyonları
2026-11-30 · IN_PROGRESS · başlangıç a95ca4aa6bc8216b7033e1dac9c9d3ead2c6abce. MASTER, AGENTS.md; kullanıcı onaylı genel ilk tur, ayrıntılı ikinci tur 136 sonrası. Kök web kapsamı; ayrı Unity/3D ve sanat kapıları korunur.

## İlk geçiş — sınırlı teknik kapsam
SoldierContainerPool yeni acquire işleminde önceki görsel durum ve ölçeği taşımaz; bozuk kayıtları slot tüketmeden reddeder; destroy sonrası yeni nesne oluşturmaz. Üç regresyon testi. Yalnız deneysel modüler görsel altyapı; yeni klip veya oyun davranışı yok.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 95.01 | Silah hazır tutuşu | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.02 | Kılıç savurma | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.03 | Kılıç saplama | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.04 | Mızrak saldırısı | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.05 | Balta saldırısı | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.06 | Topuz saldırısı | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.07 | Kalkan kaldırma | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.08 | Kalkan indirme | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.09 | Savunma hareketleri | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.10 | Silah çekme | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.11 | Silah kınına koyma | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.12 | Silah değiştirme | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.13 | Yay germe | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.14 | Ok bırakma | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.15 | Tüfekle nişan alma | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.16 | Tüfek atış animasyonu | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.17 | Yeniden doldurma animasyonu | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.18 | Vuruş alma tepkileri | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.19 | Denge kaybetme | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.20 | Düşme | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.21 | Ölüm animasyonları | İlk tur yeni klip veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 95.22 | Savaş animasyonlarının birbirine geçişleri | Mevcut modüler görsel nesne tekrar kullanımında eski animasyon durumu temizlenir. |

## Reflection / doğrulama sınırı
Mevcut pool test sözleşmesi ve kaynak kontrol edildi. Per-acquire atlas değişimi bu tur kapsam dışı. Exact Web validation ve Chromium kanıtı görülmeden teknik DONE yok. İlk tur kayıtları tam alt dal uygulaması değildir. Rollback: paket commit'ini revert.
