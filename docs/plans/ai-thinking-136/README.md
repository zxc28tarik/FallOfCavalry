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
