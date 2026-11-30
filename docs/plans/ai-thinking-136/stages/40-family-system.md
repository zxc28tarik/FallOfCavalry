# 40 — Aile sistemi
2026-11-30 · BLOCKED · başlangıç 48fa08ac868a8427a472b0279caf32924021c638. MASTER, PRIOR-STAGE-INDEX ve PRIOR-247-CROSSWALK (ilgili önceki karar eşleşmesi yok), AI THINKING CORE 1.0, AGENTS.md ve gerçek world-ai/encounter/recruitment/roster kaynakları esas. Kullanıcı dörderli tempo istedi. Kök kampanya web; Unity, 3D ve nihai atlas değişmez. Öneri satırları yeni onaylı kullanıcı kararı veya çalışan mekanik değildir.

## İlk geçiş 01–16
01 aile ve hane ayrımı; 02 kimlik/üyelik/kan/evlilik/ölüm/miras; 03 MASTER ve önceki kişi sicili; 04 ortak referans modeli önerisi; 05 kişi tablosuna tekrar eden aile kopyaları yerine ilişkili kayıt; 06 mevcut kodda family registry yok; 07 tarihsel çeşitlilik ve tutarlı veri; 08 oyuncu deneyimi tanımlı değil; 09 miras kararları gerçek mülk gerektirir; 10 bilgi ve tarih; 11 sade üyelik görünümü; 12 üretilmiş aileler/kurallar yok; 13 ayrı aile kimliği; 14 çevrim/ölüm/çift sayım; 15 eski save ve veraset çakışması; 16 onay ve registry bloke.

| ID | Özgün başlık | Mevcut durum / öneri |
|---|---|---|
| 40.01 | Aile kimliği | Öneri: aileId kişiId ve haneId'den ayrı, kalıcı ve yeniden kullanılmayan kimlik. |
| 40.02 | Aile üyeleri | Öneri: üyelik kişi referanslarından; ölü kişi geçmişten kaldırılmaz, aktif üyelik ayrı. |
| 40.03 | Kan bağı | Öneri: ebeveyn-çocuk kayıtları, karşılıklı tutarlılık, kendi atası olma ve çevrim kontrolü. |
| 40.04 | Evlilik bağı | Öneri: evlilik ayrı ilişki olayı; tarih ve iki kişi kaydı. Kurallar tarihsel/kültürel tasarım onayına bağlı. |
| 40.05 | Aile reisi | Öneri: aile reisi açık kayıt; otomatik olarak hane lideri/devlet görevlisi olmaz. |
| 40.06 | Aile devamlılığı | Öneri: yaşayan üyeler ve arşiv ayrılır; aile sona erdiğinde kimlik silinmez. |
| 40.07 | Aile serveti | Öneri: kişisel/hane/aile serveti karıştırılmaz; gerçek mali hesap 30'a bağlı. |
| 40.08 | Aile mülkleri | Öneri: 25 mülk kaydında sahiplik türü ve ID; aynı mal iki kez sayılmaz. |
| 40.09 | Aile itibarı | Öneri: kaynağı olan sosyal olaylar; sayı aralığı ve hesap henüz onaylanmadı. |
| 40.10 | Aile onuru | Öneri: onur, itibar ve kişisel ilişki kavramları ayrı; otomatik puan yok. |
| 40.11 | Aile ilişkileri | Öneri: 38 kişisel bağlar ve aileler arası olaylar; aile üyelerine otomatik aynı ilişki atanmaz. |
| 40.12 | Aile üyelerinin ölümü | Öneri: ölüm 37 olayı, yaşayan üyelik güncellenir; biyografi/bağ arşivi korunur. |
| 40.13 | Aile reisinin değişmesi | Öneri: reis değişimi açık olay, gerekçe ve tarih; otomatik veraset sırası onay bekliyor. |
| 40.14 | Miras | Öneri: 25/30/41 ile ayrı mülk devri işlemi; devlet görevi kişisel miras değildir. |
| 40.15 | Aile ve hane üyeliğinin ayrılması | Öneri: family ve household üyelikleri iki ayrı kayıt; kan/evlilik bağı hane üyeliği zorunluluğu oluşturmaz. |

## Uygulama, sınır ve kabul
Tasarım önerisi, kod yok. Kabul: 34 gerçek kişi sicili ve 38 ilişki modeli; üyelik/ebeveyn/evlilik invariant testleri, 37 ölüm sonrası geçmiş korunumu, 25/30 miras ve kayıt roundtrip. Tarihsel aile/evlilik/reis kuralları onaylanmadan oyun içine bağlanmayacak.

Reflection: gerçek uygulama ve test olmadığı için ikinci geçiş/kabul tamamlanmadı. Tasarım kaydı tek başına DONE değildir.
