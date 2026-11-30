# 108 — Görev türleri
2026-11-30 · IN_PROGRESS · başlangıç cbac4943592542c0f38eb764f47717c725115c8d. MASTER, AGENTS.md; kullanıcı onaylı genel ilk tur, ayrıntılı ikinci tur 136 sonrası. Kök web kapsamı; ayrı Unity/3D ve mevcut oyun kuralları korunur.

## İlk geçiş — sınırlı teknik kapsam
QuestGenerator şablon değerlerini JSON metninde doğrudan değiştirmek yerine yapısal olarak doldurur; özel karakter ve ardışık yer tutucu sorunları önlenir. Bir regresyon senaryosu; yeni görev türü veya dünya hedefi eklenmedi.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 108.01 | Askerî görevler | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 108.02 | Şehir görevleri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 108.03 | Mahalle görevleri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 108.04 | Üretim görevleri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 108.05 | Hammadde tedarik görevleri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 108.06 | Ticaret görevleri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 108.07 | Kervan görevleri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 108.08 | Diplomatik görevler | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 108.09 | Haber ulaştırma görevleri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 108.10 | Muhafızlık görevleri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 108.11 | Karakterlere yardım görevleri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 108.12 | Anlaşmazlık çözme görevleri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 108.13 | Yerel uzlaşma görevleri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 108.14 | Çok aşamalı görevler | Mevcut şablonun iç içe kayıt yapısı ve veri tipleri korunur. |
| 108.15 | Dünya durumundan doğan görevler | Çözümlenen kimliklerin metne literal aktarımı düzeltilir. |

## Reflection / doğrulama sınırı
Mevcut kaynak ve test sözleşmesi karşılaştırıldı. Exact Web validation ve Chromium kanıtı görülmeden teknik DONE yok. İlk tur kayıtları tam alt dal uygulaması değildir. Rollback: paket commit'ini revert.
