# P2-00 — Başlangıç bütünlük ve doğrulama denetimi

2026-11-30 · IN_PROGRESS. İlk tur checkpoint 4cd502ef4f1a27f309d61e54b56db65f2868d46a; bu çalışma başlangıç main d90821617cbc0c42796b2f2bf214eb2e401099f7.

## Gerçek kanıt
| Kontrol | Sonuç |
|---|---|
| GitHub güncel commit | d90821617cbc0c42796b2f2bf214eb2e401099f7 |
| İlk tur checkpoint ve kapanış kaydı | Kaynak erişilebilir |
| MASTER ana başlık sayımı | 136/136 |
| MASTER alt karar ve benzersiz ID sayımı | 2314/2314 |
| PROGRESS başlık/adet eşleşmesi | 136/136 |
| İkinci tur CSV satır/alan roundtrip | 2314/2314, JavaScript ortamında gerçekten denetlendi |
| Exact CI status (checkpoint + başlangıç main) | Boş status listesi; PASS değil |
| Exact workflow runs (checkpoint + başlangıç main) | Boş liste; mevcut erişim PR tetiklemeli run ile sınırlı |
| Yerel git ls-remote | DNS: Could not resolve host github.com |
| npm ci, lint, Vitest, Vite build | Çalıştırılmadı |
| Chromium/Playwright gerçek oyun | Çalıştırılmadı |
| Oyun kodu değişikliği | Yok |

AI THINKING CORE v1.0 yerel özgün dosyasının anayasa/iki geçiş ve tamamlama sınırları incelendi; bu altyapı işinde her alt karara 16+17 geçiş uygulanmadı. Gelecek gerçek alt karar paketi tam kaynak metnini kullanır. Kaynak değişmedi.

## Önceki risklerin kontrolü

AnchorSpatialIndex, ModularFrameResolver, VisualSoldierPool ve SoldierContainerPool kaynakları ile ilgili test sözleşmelerinin bir bölümü yeniden incelendi. Kaynakta mevcut korumalar bulunuyor; çalışma testi yapılmadığı için PASS denemez. İlk tur kapanışındaki görev paneli DOM güncellemesi, ödül atomikliği, atlas yeniden kullanımı, aşırı kapasite, sonuç varyantları ve render regresyonları açık kalır. İlk turun bütün 63–136 değişikliklerinin çalıştığı doğrulanmadı. Kanıtsız bir oyun kodu düzeltmesi yapılmadı.

## Kapanış koşulu ve çalışma devamı

Exact main Web validation (QA0), gerçek browser smoke (QA1), ilgili regresyonlar ve gerektiğinde QA2/QA3 uçtan uca testleri erişilebilir olduğunda sonuçları ayrı kaydet. Mevcut testleri gevşetme; doğrulanmış regresyonu gider. Kaynak erişimi olan bağımsız geliştirmeleri durdurma. Yeni çalışma için ayrı tracker oluşturuldu. 01.01 henüz uygulanmadı. P2-00 tamamlanmış sayılmaz.
