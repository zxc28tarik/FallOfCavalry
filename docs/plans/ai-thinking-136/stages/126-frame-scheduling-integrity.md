# 126 — İşlemci optimizasyonu
2026-11-30 · IN_PROGRESS · başlangıç ccdc7df29edf085c2e8635b0197b7abcde9d7c9f. MASTER, AGENTS.md; kullanıcı onaylı genel ilk tur, 136 sonrası ayrıntılı ikinci tur. Kök web kapsamı. Unity/3D ve önceki D00/D01, G02/G03/G14 kararları korunur.

## Gerçek kapsam / ilk tur
124 ile ortak eski kare planlama koruması; CPU kazancı ölçülmedi. Yeni simülasyon davranışı yok.

| ID | Özgün başlık | Ayrıntılı kabul |
|---|---|---|
| 126.01 | Asker yapay zekâsı maliyeti | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 126.02 | Birlik yapay zekâsı maliyeti | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 126.03 | Savaş komutanı zekâsı maliyeti | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 126.04 | Dünya hareket hesaplamaları | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 126.05 | Güzergâh hesaplamaları | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 126.06 | Çarpışma hesaplamaları | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 126.07 | Hedef arama hesaplamaları | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 126.08 | Animasyon hesaplamaları | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 126.09 | Ekonomi hesaplamaları | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 126.10 | Karakter simülasyonu | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 126.11 | Diplomasi simülasyonu | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 126.12 | Gereksiz güncellemelerin önlenmesi | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 126.13 | Güncelleme sıklıklarının yönetimi | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 126.14 | Hesaplamaların zamana dağıtılması | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 126.15 | Büyük veri kümelerinin işlenmesi | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |

## Doğrulama sınırı
İlk tur kayıtları tam alt dal uygulaması veya AI THINKING CORE'un her alt karara tam iki geçişi değildir. Exact CI ve gerçek browser kanıtı olmadan teknik DONE yok. Rollback: paket commit'ini revert.
