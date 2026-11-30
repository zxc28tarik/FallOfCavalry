# 88 — Asker görünüm sistemi
2026-11-30 · IN_PROGRESS · başlangıç 7e2bd4e8053ce72954dbbe83621a9c93516bd424. MASTER, AGENTS.md, kullanıcı onaylı genel ilk tur; ayrıntılı ikinci tur 136 sonrası. Kök web kapsamı; ayrı Unity/3D ve nihai sanat kararları korunur.

## İlk geçiş — sınırlı kapsam
VisualSoldierPool geçersiz kapasiteyi allocation öncesi reddeder; geçersiz konum isteğinde havuzdan nesne çıkarmaz. Üç havuz testi ve bir profil metadata testi eklendi. Mevcut geçerli profil/atlas ve sprite yaşam döngüsü korunur; deneysel Phaser hattı, ana Canvas varsayılanı değişmez.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 88.01 | Piyade silüeti | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 88.02 | Süvari silüeti | Mevcut mounted placeholder korunur; nihai görünüm değildir. |
| 88.03 | Okçu silüeti | Mevcut geçici profil korunur. |
| 88.04 | Tüfekli asker silüeti | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 88.05 | Komutan silüeti | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 88.06 | Hafif ve ağır asker görünüm farkları | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 88.07 | Devletlere özgü üniformalar | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 88.08 | Kültürlere özgü kıyafetler | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 88.09 | Asker ekipmanlarının görünür olması | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 88.10 | Askerler arası görsel çeşitlilik | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 88.11 | Birlik içi görsel tutarlılık | Mevcut sprite havuzu kapasite ve konum bütünlüğü kontrolü. |
| 88.12 | Renk dağılımları | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 88.13 | Kumaş ayrıntıları | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 88.14 | Metal ayrıntıları | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 88.15 | Zırh bağlantıları | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 88.16 | Taşınan aksesuarlar | İlk tur yeni işlev veya sanat yok; ayrıntılı kapsam ve kabul açık. |
| 88.17 | Uzak mesafeden asker sınıfının anlaşılması | Geçici görsel metadata sözleşmesi test edildi; gerçek okunabilirlik ölçülmedi. |
| 88.18 | Asker modellerinin ekipman sistemiyle bütünleşmesi | Mevcut profil kayıtları korunur; ekipman ve nihai sanat entegrasyonu açık. |

## Reflection / doğrulama sınırı
Kaynak ve test senaryoları karşılaştırıldı; exact Web validation ve Chromium kanıtı görülmeden teknik DONE yok. Görsel kabul ve tüm alt dalların uygulanması ayrı. Rollback: paket commit'ini revert.
