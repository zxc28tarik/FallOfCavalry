# 128 — Kayıt ve yükleme
2026-11-30 · IN_PROGRESS · başlangıç ccdc7df29edf085c2e8635b0197b7abcde9d7c9f. MASTER, AGENTS.md; kullanıcı onaylı genel ilk tur, 136 sonrası ayrıntılı ikinci tur. Kök web kapsamı. Unity/3D ve önceki D00/D01, G02/G03/G14 kararları korunur.

## Gerçek kapsam / ilk tur
SaveSystem array payload ve bozuk game alanını reddeder; geçerli v1 kayıt yapısı korunur. Bir regresyon testi. Yeni save şeması veya migration yok.

| ID | Özgün başlık | Ayrıntılı kabul |
|---|---|---|
| 128.01 | Yeni kayıt oluşturma | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.02 | Manuel kayıt | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.03 | Otomatik kayıt | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.04 | Kayıt yuvaları | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.05 | Dünya durumunun kaydı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.06 | Karakterlerin kaydı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.07 | Şehirlerin kaydı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.08 | Orduların kaydı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.09 | Askerlerin kaydı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.10 | Ekipmanların kaydı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.11 | Ekonominin kaydı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.12 | Ticaretin kaydı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.13 | Siyasi durumun kaydı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.14 | Diplomatik durumun kaydı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.15 | Görevlerin kaydı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.16 | Oyun ayarlarının kaydı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.17 | Kayıt sürümleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.18 | Eski kayıtların yeni sürüme aktarılması | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.19 | Bozuk kayıtların tespit edilmesi | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 128.20 | Yükleme sonrası dünya tutarlılığı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |

## Doğrulama sınırı
İlk tur kayıtları tam alt dal uygulaması veya AI THINKING CORE'un her alt karara tam iki geçişi değildir. Exact CI ve gerçek browser kanıtı olmadan teknik DONE yok. Rollback: paket commit'ini revert.
