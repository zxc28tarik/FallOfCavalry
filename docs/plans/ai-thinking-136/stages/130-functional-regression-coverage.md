# 130 — İşlevsel testler
2026-11-30 · IN_PROGRESS · başlangıç ccdc7df29edf085c2e8635b0197b7abcde9d7c9f. MASTER, AGENTS.md; kullanıcı onaylı genel ilk tur, 136 sonrası ayrıntılı ikinci tur. Kök web kapsamı. Unity/3D ve önceki D00/D01, G02/G03/G14 kararları korunur.

## Gerçek kapsam / ilk tur
Bu pakette sekiz yeni regresyon testi yazıldı; test:unit ve full Vitest henüz çalıştırılmadı. Önceki test kanıtları exact SHA ile sınırlıdır.

| ID | Özgün başlık | Ayrıntılı kabul |
|---|---|---|
| 130.01 | Menü testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.02 | HUD testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.03 | Kontrol testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.04 | Dünya haritası testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.05 | Şehir testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.06 | Ekonomi testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.07 | Üretim testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.08 | Ticaret testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.09 | Kervan testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.10 | Karakter testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.11 | Aile testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.12 | Organizasyon testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.13 | Siyaset testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.14 | Diplomasi testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.15 | Ordu testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.16 | Asker testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.17 | Ekipman testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.18 | Savaş testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.19 | Yapay zekâ testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 130.20 | Kayıt ve yükleme testleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |

## Doğrulama sınırı
İlk tur kayıtları tam alt dal uygulaması veya AI THINKING CORE'un her alt karara tam iki geçişi değildir. Exact CI ve gerçek browser kanıtı olmadan teknik DONE yok. Rollback: paket commit'ini revert.
