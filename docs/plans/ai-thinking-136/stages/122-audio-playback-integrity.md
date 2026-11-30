# 122 — Ses mühendisliği
2026-11-30 · IN_PROGRESS · başlangıç ccdc7df29edf085c2e8635b0197b7abcde9d7c9f. MASTER, AGENTS.md; kullanıcı onaylı genel ilk tur, 136 sonrası ayrıntılı ikinci tur. Kök web kapsamı. Unity/3D ve önceki D00/D01, G02/G03/G14 kararları korunur.

## Gerçek kapsam / ilk tur
Bekleyen oynatma stopAll sonrasında başlamaz; asenkron ses hata kaydı temizlenir. İki mock regresyon testi; gerçek tarayıcı/ses kabulü yok.

| ID | Özgün başlık | Ayrıntılı kabul |
|---|---|---|
| 122.01 | Ses konumlandırma | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 122.02 | Mesafeye göre ses azalması | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 122.03 | Sağ-sol ses dağılımı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 122.04 | Ses önceliklendirme | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 122.05 | Ses karıştırma | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 122.06 | Ses yüksekliği dengesi | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 122.07 | Aynı anda çalan seslerin yönetimi | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 122.08 | Tekrarlanan ses çeşitliliği | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 122.09 | Ses ile animasyon eş zamanlılığı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 122.10 | Ses ile mekanik davranış eş zamanlılığı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 122.11 | Arayüz sesleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 122.12 | Bildirim sesleri | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |
| 122.13 | Ses performansı | Alt karar düzeyinde inceleme ve kabul açık; ilk turdaki gerçek teknik kapsam yukarıda. |

## Doğrulama sınırı
İlk tur kayıtları tam alt dal uygulaması veya AI THINKING CORE'un her alt karara tam iki geçişi değildir. Exact CI ve gerçek browser kanıtı olmadan teknik DONE yok. Rollback: paket commit'ini revert.
