# 107 — Görev sistemi
2026-11-30 · IN_PROGRESS · başlangıç cbac4943592542c0f38eb764f47717c725115c8d. MASTER, AGENTS.md; kullanıcı onaylı genel ilk tur, ayrıntılı ikinci tur 136 sonrası. Kök web kapsamı; ayrı Unity/3D ve mevcut oyun kuralları korunur.

## İlk geçiş — sınırlı teknik kapsam
QuestManager geçersiz/tekrar kimlikleri reddeder ve hedef güncellemeleri ile tamamlanma paneli bütünlüğünü korur. İki regresyon senaryosu; görev kabulü, save/load ve tam dünya entegrasyonu açık.

| ID | Özgün başlık | Durum / karar |
|---|---|---|
| 107.01 | Görev oluşturma | Mevcut görev kaydı için geçerli ve benzersiz kimlik kontrolü. |
| 107.02 | Görev sahibi | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 107.03 | Görevi veren karakter | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 107.04 | Görev hedefleri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 107.05 | Görev gereksinimleri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 107.06 | Görev kabul etme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 107.07 | Görev reddetme | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 107.08 | Görev ilerlemesi | Bilinmeyen veya tekrarlanan hedef güncellemeleri yoksayılır. |
| 107.09 | Görev aşamaları | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 107.10 | Görev süresi | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 107.11 | Görev başarısı | Mevcut tamamlanma paneli aynı görev için tekrar açılmaz; seçenekler güncellenir. |
| 107.12 | Görev başarısızlığı | Başarısız görev kimliği tekrar eklenmez. |
| 107.13 | Görev ödülleri | Mevcut ödül hesapları değiştirilmedi. |
| 107.14 | Görev sonuçları | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 107.15 | Görevlerin ilişkiler üzerindeki etkileri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 107.16 | Görevlerin ekonomi üzerindeki etkileri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |
| 107.17 | Görevlerin siyaset üzerindeki etkileri | İlk tur yeni işlev yok; ayrıntılı kapsam ve kabul açık. |

## Reflection / doğrulama sınırı
Mevcut kaynak ve test sözleşmesi karşılaştırıldı. Exact Web validation ve Chromium kanıtı görülmeden teknik DONE yok. İlk tur kayıtları tam alt dal uygulaması değildir. Rollback: paket commit'ini revert.
