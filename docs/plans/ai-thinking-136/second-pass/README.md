# CORE ikinci tur — yürütme merkezi

2026-11-30. İlk tur kaynak SHA: 4cd502ef4f1a27f309d61e54b56db65f2868d46a. Başlangıç main: d90821617cbc0c42796b2f2bf214eb2e401099f7. [Ana prompt](../SECOND-PASS-PROMPT.md), [MASTER](../MASTER.md), [ilk tur kapanışı](../FIRST-PASS-CLOSURE.md).

## Başlangıç durumu

- [P2-00 başlangıç denetimi](P2-00-BASELINE.md): kısmi kaynak ve takip bütünlüğü kanıtı, runtime/CI kabulü açık.
- [TRACKER.csv](TRACKER.csv): 2314 özgün alt karar; 136 ana başlık; her ID tekil. Başlangıçta tümü PLANNED. İlk tur teknik DONE kayıtları ikinci tur kabulü değildir.
- [01 çalışma sırası](01-MENU-PACKAGES.md): gerçek bağımlılıkları incelemeden kesinleşmeyen başlangıç paketleri.
- Paket kolonunda 2309 başlangıç çalışma birimi vardır; 01 için ilişkili işler gruplandı, 02–136 için tekil ID varsayılanı kullanıldı. Bu bir ön ayrıştırmadır; ilgili kaynaklar incelendiğinde paketler gerekçeli birleştirilebilir veya bölünebilir. 2314 işin tamamına ayrıntılı tasarım yapılmış sayılmaz.

## Statüler ve kanıt

PLANNED, IN_PROGRESS, VERIFY_PENDING, BLOCKED, DONE, OUT_OF_SCOPE. DONE için sonuç alanı NEW_IMPLEMENTATION veya VERIFIED_EXISTING; OUT_OF_SCOPE için gerekçe. Her satırın acceptance, evidence, commit, blocker, record alanları gerektiğinde doldurulur. Ortak kod birden çok özgün alt karara katkı sağlasa bile ayrı kabul gerekir. Başlangıçta boş kanıt alanları, henüz değerlendirilmemiş kararlardır.

Her pakette karar kaydı, birinci CORE geçişinin sonucu, gerçek uygulama, gözlenen ikinci geçiş, test/kanıt, etkilenen bağımlılıklar ve sonraki iş tutulur. Dosya sayısı ilerleme değildir. Tracker ve MASTER arasındaki kimlik/başlık eşitliğini değişiklikten sonra kontrol et. Kullanıcı onayı gerektiren kapılar korunur.

## Sonraki iş

[P2-01.01 — Menü genel yerleşimi](P2-01.01.md) ve [P2-01.02 — Arka plan](P2-01.02.md): VERIFY_PENDING. İkisi de gerçek CSS uygulaması ve izole Chromium kanıtı içeriyor. P2-00 ve bu iki paketin exact CI/tam oyun Chromium kabulü açık. [P2-01.03-01.04 — logo ve tipografi](P2-01.03-01.04.md) de VERIFY_PENDING; altı viewport izole kanıtı. Sıradaki bağımsız paket P2-01.05-01.06 (düğmeler ve simgeler); nihai art onay kapıları korunur.

## ID ile erişim ve kapsam
- Ana alan başlıkları ve alt karar sayıları [MASTER](../MASTER.md), ilk tur statüsü ve kayıt yolu [PROGRESS](../PROGRESS.md); bu tablolar ikinci kez kopyalanmaz.
- İlgili alt karar için `rg -n '^"01\.05",' docs/plans/ai-thinking-136/second-pass/TRACKER.csv` (repo kökünden). Aynı satırın record/package/blocker alanlarına göre çalış. Duruma göre filtrele; bütün CSV'yi bağlama yükleme.
- İlk turdaki 50 teknik DONE, 32 IN_PROGRESS, 54 BLOCKED ikinci turun statüleri değildir. Bu checkpoint'te ikinci turda 4 VERIFY_PENDING, 2310 PLANNED, 0 DONE. Canlı durum için CSV'yi esas al, burada yeni kopya tablo tutma.
- [Önceki 136 satırlık başlangıç tablosu](../../../archive/2026-12-02-plan-and-core-history.md) tarihsel kayıt; [önceki IMP kararları ve kapsam](../README.md).
