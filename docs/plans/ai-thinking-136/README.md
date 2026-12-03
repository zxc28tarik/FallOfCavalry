# AI THINKING CORE — 136 alan / 2.314 alt karar

Güncel kullanım: ilk tur kapsam kayıtları tamamlandı; ayrıntılı ikinci tur başladı. 136/2314 kapsamı özellik onayı veya tamamlanmış oyun değildir. Web, ayrı WebGL RTS ve Unity kapsamlarını ayır.

## İlgili karara doğrudan git
Bu dizine geç: `cd docs/plans/ai-thinking-136` (repo kökünden).
- Konu veya ana ID: aşağıdaki aralıklar ya da `rg -n '^## 06 —' MASTER.md` (06 örnek).
- Kesin alt ID: `rg -n '^- 06\.11 —' MASTER.md`; kabul ve paket: `rg -n '^"06\.11",' second-pass/TRACKER.csv`. Dosyaları topluca okuma; gerekli satır/aralık ve kaydı aç.
- İlk tur: `rg -n '^\| 06 \|' PROGRESS.md`; çıkan [stages/](stages/) kaydını oku. İlk tur teknik DONE, ikinci tur kabulü değildir.
- Önceki 247 karar: `rg -n '^\| 06 \|' PRIOR-STAGE-INDEX.md` ile aday IMP gruplarını bul; [çapraz dizin](PRIOR-247-CROSSWALK.md) ve [hat uzlaştırma](BRANCH-RECONCILIATION-2026-11-30.md) üzerinden kaynak satır/branch/SHA'yı aç. IMP ID ve CORE ID ayrı ad alanıdır.
- İkinci tur: [yürütme merkezi](second-pass/README.md), [ana çalışma protokolü](SECOND-PASS-PROMPT.md). TRACKER satırındaki record ve blocker alanlarını oku.

| Alan | CORE aralığı |
|---|---|
| Menü, arayüz, HUD, kontrol, kamera | 01–10 |
| Dünya, ulaşım, zaman, keşif | 11–16 |
| Yerleşim, şehir, bina, yönetim, mülkiyet | 17–25 |
| Mal, üretim, ekonomi ve ticaret | 26–33 |
| Karakter, aile, organizasyon | 34–44 |
| Devlet, politika, diplomasi, rapor | 45–53 |
| Ordu, personel, lojistik ve ekipman | 54–71 |
| Savaş, konuşlandırma, mekanik ve sonuç | 72–85 |
| Modeller, çevre, animasyon | 86–98 |
| AI, görev, olay, kampanya | 99–113 |
| Sanat, ışık, atmosfer ve ses | 114–122 |
| Motor, optimizasyon, kayıt, QA ve yayın | 123–136 |

## Yetkili kayıtlar
[MASTER](MASTER.md) sabit 136/2314 envanter; [PROGRESS](PROGRESS.md) ilk tur 136 durum ve kayıt yolu; [ilk tur kapanışı](FIRST-PASS-CLOSURE.md) teknik kapsam ve açık kabul; [TRACKER](second-pass/TRACKER.csv) ikinci turun 2314 ayrı kabul kaydı. [Tarihsel kronoloji ve önceki indeks](../../archive/2026-12-02-plan-and-core-history.md) yalnız geçmiş kanıt.

Her ilgili aşamada başlangıç SHA, gerçek kapsam, önceki karar ve kanıtları koru. Birinci CORE geçişi 01–16, gerçek uygulama, Reflection-in-Action ile ikinci geçiş ve 01–16 yeniden değerlendirme ayrıdır. Öneri, uygulama, kabul ve blokaj ayrı kaydedilir. Test yalnız izin varsa; DONE gerçek kabul kanıtı olmadan verilmez. Yeni karar kimliği icat etme veya mevcut kararın anlamını değiştirme. Dörderli genel paket temposu ilk tur tarihsel talebidir; ikinci turun bağımlılık temelli paketleri geçerlidir. Her ilerleme ilgili takip ve kayıt dosyasında aynı commit ile korunur.
