# Hat uzlaştırma ve önceki kararların devri — 2026-11-30

Kullanıcının önceki AI THINKING CORE çalışmasının daha ileri olduğu itirazı üzerine gerçek GitHub kaynakları ve önceki konuşmalar karşılaştırıldı. 136/2314 envanterinin 06 ötesine tamamlandığını gösteren ayrı kayıt bulunamadı; 247 kararın uygulandığı IMP serisi gerçekten daha ileri, farklı branch. Önceki asistan yanlış giriş noktasındaki 06 Canvas UI'yı yeni 3D HUD gibi ele aldı. Bu kayıt önceki kararı geçersiz kılan gerçek bilgiyi kaydeder, silmez.

## Kaynak ve yetki sınırı
- Ana web dalı 7bd61f50acba3c17522312402bb6fa91d23e9be3, [PROGRESS](PROGRESS.md), [MASTER](MASTER.md), [AGENTS.md](https://github.com/zxc28tarik/FallOfCavalry/blob/7bd61f50acba3c17522312402bb6fa91d23e9be3/AGENTS.md). 01–05 kanıtlı yalnız kök web/kampanya kapsamı. 06C [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46376502505) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46376502501) exact SHA success; eski Canvas fixture 3D savaş kabulü değildir.
- 3D dal `codex/imp-15d-integrated-20261129`, c6a277000098d863faa8fb586e2c65b2d091f8f2, gerçek oynanabilir [HTML](https://github.com/zxc28tarik/FallOfCavalry/blob/c6a277000098d863faa8fb586e2c65b2d091f8f2/FOC-Visual-Sandbox/FallOfCavalry_PLAYABLE_RTS.html); [README_CURRENT](https://github.com/zxc28tarik/FallOfCavalry/blob/c6a277000098d863faa8fb586e2c65b2d091f8f2/FOC-Visual-Sandbox/README_CURRENT.md) açıkça bu HTML'yi WebGL RTS geliştirme için yetkili kaynak, kök web ve Unity'yi ayrı olarak tanımlar. [KISS](https://github.com/zxc28tarik/FallOfCavalry/blob/c6a277000098d863faa8fb586e2c65b2d091f8f2/docs/design/FOC-BATTLE-HUD-KISS-PLAN.md), [IMP-14](https://github.com/zxc28tarik/FallOfCavalry/blob/c6a277000098d863faa8fb586e2c65b2d091f8f2/docs/design/FOC-BATTLE-IMP14-TRACEABILITY.md), [IMP-15](https://github.com/zxc28tarik/FallOfCavalry/blob/c6a277000098d863faa8fb586e2c65b2d091f8f2/docs/design/FOC-BATTLE-IMP15-AUDIT.md). 247 benzersiz karar: 221 kod karşılığı (kısmi/QA açık dahil), 0 açık/koşullu, 26 ertelenen. Sayı başarı puanı değil.
- GitHub compare: diverged; 3D 190 ahead, main 15 ahead; ortak SHA 76c040901dcec6d08a2608c3ce9c9dbb544b5751. [Karşılaştırma](https://github.com/zxc28tarik/FallOfCavalry/compare/7bd61f50acba3c17522312402bb6fa91d23e9be3...c6a277000098d863faa8fb586e2c65b2d091f8f2). Merge/rebase/reset veya renderer değişimi yok; kök uygulama kampanya ve 3D HTML savaş hedefi ayrı tutulur. Nihai entegrasyon mimarisi/onay kapısı açık. Unity ayrı; dokunulmaz. Eski 2D dünya görseli silme kararı korunur.
- Önceki kullanıcı KISS retleri: kalıcı dost/düşman sayaçları, birlik üstü simgeler, sürekli büyük emir konsolu yok. Sağ tık bağlamsal Emirler/Dizilişler; gerekli bilgi bağlamsal/geçici. Modeller şimdilik dondurulmuş. Bu kısıtlar yeni ortak savaş tasarımına taşınır. 06 Canvas prototip değişiklikleri 3D'ye port edilmez. Kök Canvas kodu bu dokümantasyon commitinde geri alınmadı; kullanıcıya açıklanır, yanlış HUD için ayrı kontrollü düzeltme/geri alma kararı gerekir.

## 06: gerçek 3D karşılığı için alt başlık eşlemesi
| MASTER ID | Orijinal IMP ID | Devir kararı |
|---|---|---|
| 06.01 | 03.04, 11.03, 20.01 | Mevcut grup ve bağlamsal seçim korunur. |
| 06.02 | 03.04–03.09, 19.11–19.12 | Mevcut grup seçimi; yeni sürekli panel yok. |
| 06.03 | 03.05, 13.01–13.04, 15.01–15.02, 19.14 | Mevcut çoklu grup seçimi; tekrar bireysel seçim kurma. |
| 06.04 | 19.11, 20.01, 24.06 | Kullanıcı birlik üstü sürekli ikonları reddetti; tür bilgisi bağlamsal. |
| 06.05 | 08.01, 19.01, 23.08 | Mevcut sayılar bağlamsal; kalıcı toplam sayaç yasak. |
| 06.06 | 08.02, 19.05, 12.03, 23.08 | Mevcut rapor; kayıp/ölü/çekilen ayrımı korunur. |
| 06.07 | 08.04, 19.13 | Mevcut gerçek durum bağlamsal. |
| 06.08 | 08.03, 19.06 | Mevcut moral; kaynak ve koşulları yeniden doğrula. |
| 06.09 | 08.07, 19.07, 16.07 | Mevcut hazırlık bilgisi; yeni mühimmat stoku varsayma. |
| 06.10 | 07.06, 16.01, 16.04 | Bağlamsal durum. |
| 06.11 | 07.01, 04.01–04.09, 24.03–24.04 | Sağ tık menüsü; sürekli konsol geri gelmez. |
| 06.12 | 06.01–06.10, 15.01–15.12 | Mevcut diziliş menüsü; yeni düzen üretme. |
| 06.13 | 20.02, 20.05, 20.12–20.13 | Mevcut geçici işaret; doğrula. |
| 06.14 | 07.02, 20.04 | Gerçek hareket ile hedef çizgisi ayrı. |
| 06.15 | 07.04, 20.03 | Geçici gerçek önizleme. |
| 06.16 | 10.01–10.03, 21.10 | Mevcut sektör paneli/rapor; kampanya bilgisi değil. |
| 06.17 | 03.09, 24.06 | Mevcut seçim ayrımı; sürekli sayaç yok. |
| 06.18 | 02.05, 10.07–10.09, 21.09, 23.04 | Mevcut yedek ve dış takviyeyi ayır. |
| 06.19 | 04.05, 14.13 | Mevcut bağlamsal kontrol; gerçek durum testi. |
| 06.20 | 12.01–12.09, 23.07–23.12 | Mevcut sonuç; doğal savaş kabulü açık. |
| 06.21 | 12.05, 17.05, 19.02 | Kampanya karakteri henüz ayrı bağımlılık; sahadaki asker eşdeğer değil. |
| 06.22 | 11.02, 22.01–22.12 | Geçici bildirim/isteğe bağlı geçmiş. |

## Önceki kanıtın kabul durumu
| Exact IMP-15D test | Sonuç |
|---|---|
| [WebGL](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46203907487) | PASS |
| [HUD](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46203907482) | PASS |
| [Model/hareket](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46203907489) | PASS |
| [300 asker performans](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46203907481) | PASS |
| [Doğal savaş bütünlüğü](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46203907486) | FAIL; job 141162056754, scripts/qa-foc-natural-battle.mjs:80. Bütün sonuçlar bitmiş, integrity true, violations 0 olmalı; birleşik assertion false. Tekil kök neden bu kayıtta belirlenmedi. |

## Karar ve sıradaki iş
- [247 karar dizini](PRIOR-247-CROSSWALK.md) ve [136 alan dizini](PRIOR-STAGE-INDEX.md) aday yönlendirme; 136 özgün sıra değişmez. Her yeni aşama gerçek ilgili dosya, eski karar/kanıt, kullanıcı kısıtı ve mevcut branch üzerinden başlamalı. Koru / kısmi / eksik / ertelenmiş ayrımı; yeniden yazma yalnız net fayda veya kusur. Uygulama yoksa tasarım/denetim olarak kaydet, var olan kanıtı tekrar değerlendir, uydurma DONE yok.
- 06 BLOCKED (doğru savaş hattı kabulü açık); 01–05 sadece ana dal kapsamı DONE. 07 PLANNED. Öncelik: IMP-15D doğal testte bitmeyen/bütünlük hatalı senaryoyu tam log ve gerçek script üzerinden izole etmek; önceki KISS ve görsel kazanımlarını korumak, testleri gevşetmemek. Ayrı 3D dalda doğrulanacak; kök kampanya arayüzü ve Unity dokunulmaz. Sonra 06'yı 3D kanıtla değerlendir, 07 şehir kapsamına geri dön. Tam birleştirme onayı verilmiş sayılmaz.
- AI THINKING CORE çalışma anayasası D1/D4/D6, 1.1.1–12 ve 2.3 gerçek sonuçtan geri besleme: önceki karar ve değerleri geri kazan, gerekli olmayan geliştirme yapma. Bu tur somut çıktı kaynak eşlemesi, karar ve statü düzeltmesidir; oyun kodu değiştirilmedi. Tam 136 konu/2314 alt konu semantik eşleme veya yeni tam iki geçiş tamamlanmadı. 

## 30 Kasım — IMP-15D doğal test gerilemesinin izolasyonu ve geri dönüş
- Exact başarısız SHA c6a277000098d863faa8fb586e2c65b2d091f8f2; job 141162056754 logundaki 26 doğal senaryodan 13'ü (manual/defend) 300 s sınırında unfinished. Bu 13 için integrity true, violations 0. Testte ortak assert sonuç bitişini, kimlik bütünlüğünü ve örneklenen arazi ihlalini birlikte kontrol ediyor. Sonuçlanmama gerçek hata; özel iç neden kesin değil. Süre/threshold/assert değişmedi.
- Exact ebeveyn ae47fabfd712666950dc539ab3203bed5c6e3c42: [WebGL](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46202147482), [HUD](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46202147505), [model/motion](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46202147437), [300 asker](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46202147411), [natural](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46202147450) completed/success. GitHub commit API: başarısız commit ebeveynden yalnız FOC-Visual-Sandbox/FallOfCavalry_PLAYABLE_RTS.html değiştiriyor. Gerileme bu değişiklik paketine izole edildi, iç algoritma kök nedeni henüz kesinleştirilmedi.
- Karar: geçici güvenli geri dönüş. 3D entegre dalda yeni [revert commit](https://github.com/zxc28tarik/FallOfCavalry/commit/eb61a0fcdc3ac7c95817503a55978919d37c87f7) tree 0b453b793ea63e1f3c54dcbe8bb9056cde2b1fc1 ile ebeveynin tüm içeriğini byte düzeyinde geri yükler. Force push/reset yok. Eski IMP-15D commit geçmişte erişilebilir, ayrı aday dal 205ce2a4d5666c1252bf1cf3a6eb4ddfc5322fbf korunur. IMP-15D özelliği onarılmış veya tamamlanmış değildir; stabil IMP-15C kapsamı geri yüklenmiştir. Yeni exact SHA testlerinin sonucu beklenir. Kök web oyun kodu, Unity, model/animasyon, KISS kararları, test senaryoları değişmedi.
- Reflection-in-Action: ilk 4 PASS bir bütünlük hatasını telafi etmez. Daha önce doğrulanan sürümü koru, yeni paketi karantinaya al. Karar 01 problem: oyun tamamlanmıyor; 02 sonuç geçişi; 03 KISS/UI korunur; 04 tek commit izolasyonu; 05 süreyi uzatma/sonuç uydurma yerine revert; 06 log/ebeveyn kanıtı; 07 yeni özellik vs regresyon; 08 oynanış ölçümü ayrı; 09 sonuç kuralı değişmez; 10 açık durum kaydı; 11 oyuncu arayüzü korunur; 12 kapsam yalnız güvenli checkpoint; 13 mevcut doğrulanmış tree; 14 SHA ve tree eşitliği; 15 yeniden CI, aday izolasyonu; 16 IMP-15D DONE değil. 06 BLOCKED; yeni test sonucuyla 3D HUD kabulü ayrıca değerlendirilecek.

## Geri yükleme sonrası doğrulama / 07 hazırlığı
- Exact SHA eb61a0fcdc3ac7c95817503a55978919d37c87f7: natural #46379189826, 300 asker #46379189801, fixed mesh #46379189820 completed/success; WebGL #46379189848 ve HUD #46379189793 son kontrolde in_progress. 06 BLOCKED, IMP-15D henüz onarılmadı.
- [07 ön incelemesi](stages/07-city-ui-preaudit.md): 22 MASTER başlığı mevcut şehir GDD/uygulama planı/mekanik tasarımı ve gerçek CityServicesUI, CityManager, city-state kaynaklarıyla karşılaştırıldı. 07 PLANNED; eski uygulamalar ve kullanıcı kısıtları korunur. Oyun kodu bu tur değiştirilmedi.

## İlerleme 6 — doğru 3D HUD kabulü, 2026-11-30
Exact geri yükleme SHA eb61a0fcdc3ac7c95817503a55978919d37c87f7: [WebGL](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46379189848), [HUD](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46379189793), [300 asker](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46379189801), [mesh](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46379189820), [natural](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46379189826) completed/success. 22 ID önceki 247 matris ve KISS kararlarına bağlandı; yeni sürekli sayaç/konsol taşınmayacak. Reflection: önceki 16 felsefe kaydı yanlış Canvas kapsamıydı; doğru kaynak mevcut kullanıcı onaylı bağlamsal tasarım, tekil exact doğrulama. Yeni 3D UI değişikliği gerekmedi. DONE yalnız 06 HUD değerlendirmesi ve mevcut 3D test kapsamı; 22 başlığın her alt mekanizması tamamlandı iddiası değil. IMP-15D ayrı aday/gerileme açık, kalıcı Canvas UI çelişkisi main'de bu tur değiştirilmedi, nihai entegrasyon ve görsel insan incelemesi açık. 07 açılır.
