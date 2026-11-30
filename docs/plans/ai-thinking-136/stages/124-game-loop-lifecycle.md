# 124 — Oyun motoru ve temel mimari
2026-11-30 · IN_PROGRESS · başlangıç ccdc7df29edf085c2e8635b0197b7abcde9d7c9f. MASTER, AGENTS.md; kullanıcı onaylı genel ilk tur, 136 sonrası ayrıntılı ikinci tur. Kök web kapsamı. Unity/3D ve önceki D00/D01, G02/G03/G14 kararları korunur.

## Gerçek kapsam / ilk tur
Oyun döngüsü stop/restart sonrasında eski callback yeni kare planlamaz; gizli sekme birikimi sıfırlanır. Bir regresyon testi. Unity değişmedi.

| ID | Özgün başlık | Ayrıntılı kabul |
|---|---|---|
| 124.01 | Oyun döngüsü | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.02 | Dünya güncelleme döngüsü | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.03 | Savaş güncelleme döngüsü | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.04 | Grafik güncelleme döngüsü | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.05 | Fizik güncellemeleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.06 | Animasyon güncellemeleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.07 | Yapay zekâ güncellemeleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.08 | Zaman yönetimi | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.09 | Nesne yönetimi | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.10 | Veri yönetimi | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.11 | Kimlik yönetimi | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.12 | Sistemler arası iletişim | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.13 | Oyun olaylarının yönetimi | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.14 | Simülasyon ile görsel sunumun ayrılması | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.15 | Tekrar üretilebilir simülasyon sonuçları | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.16 | Web mimarisi | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 124.17 | Unity mimarisi | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |

## Doğrulama sınırı
İlk tur kayıtları tam alt dal uygulaması veya AI THINKING CORE'un her alt karara tam iki geçişi değildir. Exact CI ve gerçek browser kanıtı olmadan teknik DONE yok. Rollback: paket commit'ini revert.
