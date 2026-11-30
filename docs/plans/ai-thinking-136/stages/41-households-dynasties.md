# 41 — Hane ve hanedan yapıları
2026-11-30 · BLOCKED · başlangıç 48fa08ac868a8427a472b0279caf32924021c638. MASTER, PRIOR-STAGE-INDEX ve PRIOR-247-CROSSWALK (ilgili önceki karar eşleşmesi yok), AI THINKING CORE 1.0, AGENTS.md ve gerçek world-ai/encounter/recruitment/roster kaynakları esas. Kullanıcı dörderli tempo istedi. Kök kampanya web; Unity, 3D ve nihai atlas değişmez. Öneri satırları yeni onaylı kullanıcı kararı veya çalışan mekanik değildir.

## İlk geçiş 01–16
01 hane aile ve devlet ayrımı; 02 üyelik/lider/mülk/servet/halef; 03 25/30/40/44; 04 ayrı kayıt kimliği; 05 görev ile mülk devrini ayır; 06 runtime household yok; 07 oyuncu özgürlüğü ve tarihsel mantık; 08 gerçek deneyim açık; 09 veraset ve görev anlamı; 10 kaynak/olay sunumu; 11 aynı mülkü çift sayma yok; 12 yeni makam/ekonomi yok; 13 ayrı ilişkiler; 14 devralma/dağılma; 15 çift sahip ve yetkisiz transfer; 16 onay bloke.

| ID | Özgün başlık | Mevcut durum / öneri |
|---|---|---|
| 41.01 | Hane kimliği | Öneri: householdId ayrı, familyId ile zorunlu birebir değil. |
| 41.02 | Hane üyeleri | Öneri: kişi referansı ve üyelik başlangıç/bitiş olayı; akraba olmayan üye mümkün, kesin kabul şartı açık. |
| 41.03 | Hane lideri | Öneri: lider kayıtlı kişi; aile reisinden ayrı makam. |
| 41.04 | Hane serveti | Öneri: hane mali hesabı, 30 ile tek kaynak; kişisel bakiyeden otomatik toplam yok. |
| 41.05 | Hane mülkleri | Öneri: mülk sahibi householdId, 25 sicili; tahsis ayrı. |
| 41.06 | Hane siyasi konumu | Öneri: siyasi konum mevcut devlet/organizasyon ilişkisine ve göreve bağlı; doğuştan yetki yok. |
| 41.07 | Hanedan devamlılığı | Öneri: hanedan devamlılığı yaşayan üyeler, halef ve arşiv üzerinden; aynı kimlik silinmez. |
| 41.08 | Liderlik devri | Öneri: liderlik devri tarih, sebep, önceki ve yeni kişi; görevler otomatik devrolmaz. |
| 41.09 | Halef belirleme | Öneri: halef adayı kayıtlı; seçme/veraset kuralları tarihsel onay gerektirir. |
| 41.10 | Özel mülk mirası | Öneri: özel mülk mirası yalnız gerçekten özel mülk olan kayıtlara uygulanır. |
| 41.11 | Devlet görevlerinin mirastan ayrılması | Öneri: devlet makamı ve hizmet yetkisi ayrı 44/46; miras ile taşınmaz. |
| 41.12 | Hizmete bağlı mülk tahsisleri | Öneri: tahsis süresi/görev ve geri dönüş kuralı 25/44; özel mülkiyete otomatik çevrilmez. |
| 41.13 | Hanenin dağılması | Öneri: dağılma aktif üyelik ve görevleri sonlandırır; mülk ve borçlar ayrı çözülür. |
| 41.14 | Hanenin tarihsel kaydının korunması | Öneri: geçmiş lider/üyelik/mülk olayları korunur; eski hane kimliği yeniden kullanılmaz. |

## Uygulama, sınır ve kabul
Tasarım önerisi, kod yok. Kabul: gerçek kişi sicili, aile üyeliği, 25/30 mülk ve mali kayıtlar, 44 görev yetkisi; lider devri, özel miras ve hizmet tahsisini ayıran fixture; arşiv ve save roundtrip. Yeni hane/hanedan, tarihsel kural veya makam oyuna eklenmedi.

Reflection: gerçek uygulama ve test olmadığı için ikinci geçiş/kabul tamamlanmadı. Tasarım kaydı tek başına DONE değildir.
