# 39 — Karakter davranışları
2026-11-30 · IN_PROGRESS · başlangıç 48fa08ac868a8427a472b0279caf32924021c638. MASTER, PRIOR-STAGE-INDEX ve PRIOR-247-CROSSWALK (ilgili önceki karar eşleşmesi yok), AI THINKING CORE 1.0, AGENTS.md ve gerçek world-ai/encounter/recruitment/roster kaynakları esas. Kullanıcı dörderli tempo istedi. Kök kampanya web; Unity, 3D ve nihai atlas değişmez. Öneri satırları yeni onaylı kullanıcı kararı veya çalışan mekanik değildir.

## İlk geçiş 01–16
01 kişisel davranış ve geçici party hareketi ayrımı; 02 geçersiz konum/hedef/hız/path; 03 mevcut kampanya modeli; 04 updateWorldParties veri sınırı; 05 yeni kişi motoru yerine mevcut hareket kaydını koru; 06 nullish hedef ve invalid pathIndex NaN riski; 07 bozuk kaydı koru, normal akışı değiştirme; 08 doğal oyuncu deneyimi açık; 09 kişisel kararlar görev/bilgi/ilişki gerektirir; 10 yeni kişi statı gösterilmez; 11 mevcut UI; 12 savaş/karakter mimarisi ve yeni sistem yok; 13 küçük guard; 14 finite ve index doğrulaması; 15 fixture; 16 gerçek kişi davranışı bloke.

| ID | Özgün başlık | Mevcut durum / öneri |
|---|---|---|
| 39.01 | Kişisel hedefler | Kişisel hedef yok. Öneri: kimlikli kişinin rolü, atanmış yükümlülüğü ve erişebildiği bilgi üzerinden hedef; rastgele sayı kişisel niyet değildir. |
| 39.02 | Günlük davranışlar | Günlük kişi davranışı yok; mevcut day tick farklı. Öneri: gün değişiminde yalnız aktif kişi/görev kayıtlarını güncelle. |
| 39.03 | Çalışma davranışları | İş ve üretim görevi için 27 ve 44 bağımlılığı; kişi kapasitesi doğrulanmadan üretim artışı yok. |
| 39.04 | Görev davranışları | Görev/kontrat mekanizması mevcut, kişiye atanmış görev değil. Öneri: görev kimliği ve durum kaydı. |
| 39.05 | Ticari kararlar | Merchant ve caravan party hareketi ekonomik karar değildir. Gerçek mal, bütçe ve rota verisi 31–33. |
| 39.06 | Askerî kararlar | Kişiye bağlı askerî görev kaydı yok. Mevcut savaş ve komuta motoru değiştirilmez. |
| 39.07 | Siyasi kararlar | Kişiye bağlı siyasi karar yok; 45–50 ve 44 bağlı. |
| 39.08 | Seyahat kararları | Mevcut party hedef/path, geçersiz veri NaN üretmesin diye koruma eklendi; kişisel seyahat yok. |
| 39.09 | İlişki tepkileri | 38 kişi ilişkisi bağımlılığı; öneri: tepki sebebi kayıtlı olay, gerçek ilişki ve görevle sınırlı. |
| 39.10 | Oyuncu kararlarına tepki | Mevcut faction/kontrat reaksiyonları kişi tepkisi sayılmaz; oyuncu eylemi ile kişi bilgisi arasında kayıt gerekir. |
| 39.11 | Anlaşmazlık davranışları | Anlaşmazlık kişisel olay ve taraf kimliği gerektirir; yeni rastgele puan yok. |
| 39.12 | Uzlaşma davranışları | Uzlaşma mevcut anlaşmazlık ve yetkili karar kaydı gerektirir. |
| 39.13 | Yetkilerine uygun karar verme | Öneri: yetki 44 üzerinden, kişi kararına açık izin/yasak; art/faction kimliği tek başına yetki vermez. |
| 39.14 | Karakterin bildiklerine göre hareket etmesi | Öneri: 16/51/52 kaynak ve güncellik; erişilemeyen bilgiye dayalı davranış yok. |
| 39.15 | Karakterlerin bağımsız faaliyetleri | Öneri: oyuncudan bağımsız, kayıtlı görev ve günlük olaylar; performans ve save kabulü olmadan sürekli kişi simülasyonu yok. |

## Uygulama, sınır ve kabul
39A: js/systems/world-ai.js updateWorldParties finite tile/position/target/speed/step, mevcut absent target fallback, invalid pathIndex yeniden kurulur, corrupt waypoint path reset + no move. Bozuk kayıt silinmez. Mevcut geçerli hareket, hedef seçimi, karşılaşmalar ve ekonomi değiştirilmedi. Test tests/unit/world-party-record-validity.test.js. Bu, kişisel karar sistemi değil; gerçek kişi davranışları 34/38/44 bağımlı. Rollback ilgili world-ai değişikliği ve fixture revert.

Reflection ve ikinci geçiş exact CI sonrasında.

## İkinci geçiş / kabul
Exact dc35f203854dbbbd2a5e7ef2186eedb5a56a5722: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46421916132), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46421916360) completed/success. Reflection ve 01–16 tekrar: mevcut party veri koruma teknik kapsamı testle doğrulandı. Gerçek kişi davranışı, bilgi/görev ve kalıcı kayıt açık. DONE yalnız mevcut teknik kapsam.
