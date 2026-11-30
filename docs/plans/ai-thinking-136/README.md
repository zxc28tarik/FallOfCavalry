# AI THINKING CORE — 136 aşamalı çalışma

2026-11-29: Kullanıcı 136 seferde bitirmeyi ve her ilerlemeyi kaydetmeyi istedi. [MASTER](MASTER.md) sabit 136/2314 envanteri, [PROGRESS](PROGRESS.md) canlı durum tablosudur. Her aşama için stages/NN-*.md dosyası açılır. Mevcut plan ve yetki sınırları korunur; web/Unity karıştırılmaz.

## Her aşama kayıt sözleşmesi
- Başlangıç SHA, kapsam, mevcut gerçek davranış ve kanıtlar.
- Birinci geçiş: 01–16 felsefe sırasıyla, her ilgili sorunun projeye özgü sonucu ve karar etkisi; ekle/değiştir/koru/çıkar/ertele önerileri ve gerekçeler. Gereksiz tekrara gerek yok; önemli öneriler atlanmaz. İlgisiz maddeler nedenleriyle işaretlenir.
- Uygulama: değişiklik kimliği, dosya, önce/sonra, nasıl, neden, etkiler, korunan değer, geri alma; öneri ile uygulanan ayrılır.
- İkinci geçiş: Reflection-in-Action, gerçek sonuç ve yeni bilgi, ardından 01–16 yeniden tarama; ek düzeltmeler ve korunan değerler. Test yoksa başarı varsayılmaz.
- Test ve kanıt: SHA, komut, sonuç, görsel gözlem, açık riskler. DONE sadece uygulama+kanıt; engelli ise BLOCKED, devam eden ise IN_PROGRESS. Aşama dışında keşfedilen değerli fikirler kaydedilir, izinsiz uygulanmaz.
- Her ilerleme commit edilir; ana dala erişilebilirliği ve commit URL doğrulanır. Aynı dosya güncellenirken önceki kayıtlar silinmez. Tamamlanmamış aşamayı tamamlandı sayma; 136 sıra korunur.

İlk aşama: [01 Ana başlangıç menüsü](stages/01-main-menu.md).

## 30 Kasım — zorunlu önceki karar ve çalışma hattı kapısı
[Hat uzlaştırma](BRANCH-RECONCILIATION-2026-11-30.md), [136 alan dizini](PRIOR-STAGE-INDEX.md), [247 karar çapraz dizini](PRIOR-247-CROSSWALK.md). Her aşamadan önce ilgili önceki kararları ve doğru giriş noktası/branch/SHA'yı incele. 3D savaş için gerçek oynanabilir HTML ve IMP dalı, kök web kampanya için main; Unity ayrı. KISS kullanıcı retleri korunur. Aynı kararı tekrar uygulama; önceki gerçek kanıtı kabul et, eksikleri ayrı tut. Aday eşlemeler DONE değildir. Şu an 06 BLOCKED; doğal 3D test hatası giderilmeden 06 kabul edilmez. 

## Kullanıcı çalışma temposu — 30 Kasım
09+10 ile başlayarak iki ardışık alan aynı çalışma paketinde ele alınır; 11+12, 13+14 şeklinde. Ayrı MASTER ID'ler, önceki karar kaynakları, her aşamanın iki geçişi, test/kabul ve kayıtlar korunur. Bir aşama hata verirse bitmiş sayılmaz; aynı paket içinde doğrulanmış düzeltme yapılabilir.

## Çalışma temposu güncellemesi — 30 Kasım
Kullanıcı 31–34 ile başlayarak dörderli paket istedi. Sonraki 35–38, 39–42 vb. (son paket kalan sayıya göre). Önceki ikili tempo yerine geçer; ayrı MASTER ID, iki geçiş, gerçek uygulama, exact test ve kabul şartları değişmez.
