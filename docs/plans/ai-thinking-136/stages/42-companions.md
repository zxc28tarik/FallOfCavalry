# 42 — Yoldaşlar ve yakın çevre
2026-11-30 · BLOCKED · başlangıç 48fa08ac868a8427a472b0279caf32924021c638. MASTER, PRIOR-STAGE-INDEX ve PRIOR-247-CROSSWALK (ilgili önceki karar eşleşmesi yok), AI THINKING CORE 1.0, AGENTS.md ve gerçek world-ai/encounter/recruitment/roster kaynakları esas. Kullanıcı dörderli tempo istedi. Kök kampanya web; Unity, 3D ve nihai atlas değişmez. Öneri satırları yeni onaylı kullanıcı kararı veya çalışan mekanik değildir.

## İlk geçiş 01–16
01 yoldaş ve roster ayrımı; 02 bulma/katılım/ilişki/yetenek/görev/konum/ayrılma; 03 34–38 ve 44; 04 tek kişi kimliği; 05 roster'a sahte companion flag yerine gerçek üyelik; 06 yoldaş modeli yok; 07 özgür atama ve tutarlı konum; 08 deneyim açık; 09 anlamlı katılım ve görev; 10 açık görev/konum; 11 sade üyelik; 12 yeni karakter/ekipman/görev yok; 13 kimlik + üyelik + görev; 14 duplicate ve çifte konum; 15 death/capture/leave fixture; 16 bağımlılıklar açık.

| ID | Özgün başlık | Mevcut durum / öneri |
|---|---|---|
| 42.01 | Yoldaş bulma | Öneri: kayıtlı kişi ile karşılaşma/hizmet üzerinden tanışma; rastgele roster etiketi yoldaş değildir. |
| 42.02 | Yoldaş edinme | Öneri: mevcut kişi kimliği, açık kabul/katılım olayı ve üyelik; tekrar işe alımda yeni kopya yok. |
| 42.03 | Yoldaş ilişkileri | Öneri: 38 kişi ilişkisi; sadakat/itibar ve üyelik ayrılır. |
| 42.04 | Yoldaş yetenekleri | Öneri: 36 kişi stat ve beceri, asker quality ile eşitlenmez. |
| 42.05 | Yoldaş ekipmanları | Öneri: 71 gerçek ekipman sahipliği; aynı ekipman iki kişi için sayılmaz. |
| 42.06 | Yoldaşların oyuncuyla seyahat etmesi | Öneri: yoldaşın mevcut konumu ve party üyeliği tek tutarlı kaynak; oyuncuya otomatik ışınlanma yok. |
| 42.07 | Yoldaşların görevlendirilmesi | Öneri: 44 görev ataması; mevcut görev ve uygunluk kontrolü. |
| 42.08 | Yoldaşların komutan olması | Öneri: komutan görevi 55 ile, yetki ve uygunluk ayrı; yeni taktik mekanik yok. |
| 42.09 | Yoldaşların yönetici olması | Öneri: yönetici görevi 24/44, şehir sahibi ile karıştırılmaz. |
| 42.10 | Yoldaşların ticari görevlere atanması | Öneri: ticari atama 31–33/44, gerçek yük/bütçe erişimi gerekir. |
| 42.11 | Yoldaşların diplomatik görevlere atanması | Öneri: diplomatik görev 44/50/51, yetki ve gerçek bilgi. |
| 42.12 | Yoldaşların başka konumlarda bulunması | Öneri: seyahatte/atamada konum güncellenir; tek kişi iki şehirde olmaz. |
| 42.13 | Yoldaşların yaralanması | Öneri: 37 kayıtlı yaşam durumu; yaralanan yoldaşın görev uygunluğu açık kural. |
| 42.14 | Yoldaşların esir düşmesi | Öneri: esaret durumu/konum 37; esir kişi aktif görev yapmaz; kurtarma ayrı. |
| 42.15 | Yoldaşların organizasyondan ayrılması | Öneri: ayrılma üyelik sonu ve görev iptal/teslimi; kişi geçmişi silinmez. |

## Uygulama, sınır ve kabul
Tasarım önerisi, kod yok. Kabul: kalıcı kişi registry, 36/37/38, 44 görev, 71 ekipman; aynı kişi yeniden kopyalanmamalı; aktif üyelik/atama/konum ve ayrılma sonrası arşiv roundtrip. Mevcut işe alım ve askerler yoldaş olarak yeniden adlandırılmadı.

Reflection: gerçek uygulama ve test olmadığı için ikinci geçiş/kabul tamamlanmadı. Tasarım kaydı tek başına DONE değildir.
