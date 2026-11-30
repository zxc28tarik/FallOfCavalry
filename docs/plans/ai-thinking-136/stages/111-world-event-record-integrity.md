# 111 — Dünya olayları
2026-11-30 · IN_PROGRESS · başlangıç c736a811be5142cb0d380d2302b22fb33f6f2271. MASTER, AGENTS.md; kullanıcı onaylı genel ilk tur, ayrıntılı ikinci tur 136 sonrası. Kök web kapsamı; ayrı Unity/3D ve mevcut oyun kuralları korunur.

## İlk geçiş — sınırlı teknik kapsam
events.js addEvent girişinde benzersiz kimlik ve sonlu kronolojik tarih kontrolü uygular; geçersiz kapasite girdisinde mevcut varsayılan kullanılır. Üç regresyon testi. Mevcut olay üretim algoritması ve geçerli olay sonuçları değişmedi. Önceden kaydedilmiş bozuk olaylar için migration yapılmadı.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 111.01 | Olay oluşturma koşulları | Mevcut addEvent girişlerinde kimlik ve tarih doğrulaması; üretim kuralları değişmedi. |
| 111.02 | Yerel olaylar | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 111.03 | Bölgesel olaylar | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 111.04 | Devlet düzeyindeki olaylar | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 111.05 | Ekonomik olaylar | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 111.06 | Askerî olaylar | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 111.07 | Karakter olayları | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 111.08 | Siyasi olaylar | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 111.09 | Olaylara oyuncu müdahalesi | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 111.10 | Olayların sonuçları | Geçersiz yeni kayıt mevcut geçerli olayları yerinden etmez. |
| 111.11 | Birbirini tetikleyen olaylar | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 111.12 | Olayların geçmiş kayıtları | Aktif ve geçmiş olay kimliklerinin tekrar eklenmesi engellenir. |
| 111.13 | Olayların tekrar sıklığı | Geçersiz kapasite varsayılan konfigürasyona döner; olay üretim sıklığı değişmez. |

## Reflection / doğrulama sınırı
Mevcut kaynak ve test sözleşmesi karşılaştırıldı. Exact Web validation ve Chromium kanıtı görülmeden teknik DONE yok. İlk tur kayıtları tam alt dal uygulaması değildir. Rollback: paket commit'ini revert.
