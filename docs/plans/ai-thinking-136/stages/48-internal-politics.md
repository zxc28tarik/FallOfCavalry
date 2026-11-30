# 48 — İç siyaset
2026-11-30 · IN_PROGRESS · başlangıç 07d22a0758c989ede14a90380893b8eda1310aab. MASTER ve PRIOR-STAGE-INDEX (47–50 için önceki eşleşme yok), 34–46 kayıtları, city-overhaul/01-city-system-gdd, region-state.js, events.js, diplomacy.js, DiplomacyManager, city-services ve mevcut smoke kaynakları. Kök web; Unity/3D/D00/D01 değişmez. Öneriler onaylı yeni karar değildir.

## İlk geçiş 01–16
01 bölgesel etki zamanı; 02 başlangıç/bitiş; 03 mevcut modifier modeli; 04 getActiveRegionModifiers; 05 yeni siyasi motor yerine tarih guard; 06 erken etkinleşme; 07 kayıt korunur; 08 kullanıcı deneyimi açık; 09 doğru zaman; 10 mevcut sunum; 11 küçük düzeltme; 12 yeni siyasi mekanik yok; 13 mevcut helper; 14 sınır günleri; 15 fixture; 16 gerçek iç siyaset açık.

| ID | Özgün başlık | Durum / öneri |
|---|---|---|
| 48.01 | Yerel güç dengeleri | Gerçek yerel güç dengesi yok; 47 bağımlı. |
| 48.02 | Şehir ileri gelenlerinin beklentileri | Kişi beklentisi kaydı yok. |
| 48.03 | Tüccarların beklentileri | 32 tüccar ağı gerekli. |
| 48.04 | Askerî çevrelerin beklentileri | Gerçek yerel üyelik ve beklenti yok. |
| 48.05 | Yönetim kararlarına verilen tepkiler | Öneri: kayıtlı karar ve etkilenen tarafların tepkisi; faction puanı yerine kişi/çevre kaydı. |
| 48.06 | Yerel memnuniyetsizlik | Yerel memnuniyet metriği yok. |
| 48.07 | Yerel anlaşmazlıklar | Kişisel anlaşmazlık 38 açık. |
| 48.08 | Çıkar farklılıkları | Öneri: kayıtlı çıkar ve görevlerden türetilen fark, rastgele puan yok. |
| 48.09 | Talepler | Öneri: açık talep kaydı ve kaynak. |
| 48.10 | Müzakereler | Müzakere motoru yok; 50 teklifler açık. |
| 48.11 | Uzlaşma | Öneri: gerçek kabul/ret ve şartlar. |
| 48.12 | Siyasi baskı oluşumu | Gerçek yerel siyasi baskı yok. |
| 48.13 | İsyan hazırlığı için güç ve gerekçe değerlendirmesi | Oyun içi soyut tasarım kapsamı, mevcut siyaset sistemi yok; yeni mekanik eklenmedi. |
| 48.14 | Yerel siyasetin ekonomik etkileri | Mevcut regional modifiers; başlangıç/bitiş tarih kontrolü düzeltildi, yerel siyasi ekonomi değildir. |
| 48.15 | Yerel siyasetin yönetim üzerindeki etkileri | Mevcut yönetim yetkisi 24; kişisel atamalar 44 açık. |

## Uygulama ve kabul
region-state.js: geçersiz ters tarih aralığı reddedilir, aynı ID/region string-normalized güncellenir, gelecekteki modifier başlangıç gününe kadar etkin değildir ama kayıt korunur. Eski başlangıç günü eksik kayıtların mevcut davranışı korunur. Mevcut süre/katsayılar değişmedi. Bu gerçek iç siyaset motoru değildir; 47/44/38 açık.

Rollback: ilgili dosya ve tests/unit/political-record-integrity.test.js değişikliği revert. Reflection exact CI sonrası.

## İkinci geçiş / kabul
Exact 99166dd1ddd155166a11535ca2dedfc50170ba7e: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46423721158), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46423721025) completed/success. Reflection ve 01–16 yeniden tarama: mevcut bölge tarihi/diplomasi işlem sonucu kontrolleri kabul. Gerçek yerel siyaset, topluluk, teklif/anlaşma sicili ve doğal işlem akışları açık. DONE yalnız mevcut teknik kapsam.
