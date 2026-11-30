# 06 — Savaş HUD'u

2026-11-30 · IN_PROGRESS · başlangıç SHA 33bc525e434bc6c79d43b80a88d6d032b9cbf3c6. Kaynak AI THINKING CORE çalışma anayasası, iki geçiş ve MASTER 22 başlık. Web Canvas aktif yolu; Phaser ayrı dev/deneysel yol ve Unity değiştirilmedi. Yalnız oyun arayüzü ve mevcut state; savaş mekaniklerinin davranışı/tuning değişmez.

## Gerçek tespitler
- index.html #battleHud hidden, içinde battleCommandBar ve eski tactic/formation kontrolleri. Aktif Canvas render BattleFxManager üstte İngilizce alive counts ve ortak ammo çiziyor. BattleRosterManager gerçek state playerUnits/enemyUnits, ammo ve initial roster. Bireysel unitId seçimi var; kalıcı UnitGroup/çoklu seçim bu renderer'da yok. Seçili birim sağlık/moral bilgisi modelde var; bar kendi activeCommand/holdFire state'i ile modelden ayrışabilir, özellikle seçim değişince. Komutlar mevcut callback üzerinden; yeni emir, yapay saldırı sistemi, hedef algoritması ekleme. Deployment ayrı panel. Result buildBattleResultPanelData mevcut. 

## Birinci geçiş — 16 felsefe, ortak çözüm
| Felsefe | Soru / cevap / karara etkisi |
|---|---|
| 01 Problem Framing | Gerçek HUD sorunu: okunabilir mevcut oyun state'i, seçim, komut durumları ve shared ammo; oynanış davranışı aynı kalmalı. |
| 02 The Door Problem | Deploy/active/result/map, seçili asker sahadan ayrılır, ammo bilinmiyor, mixed state, kontrol disabled. Active-only HUD, stale seçim açıkça belirtilir; yeni gameplay seçim mekanizması yok. |
| 03 Conceptual Integrity | 04 ortak UI tokenları ve 05 kompakt bilgi şeridiyle uyum; Türkçe. |
| 04 Leverage Points | Read-only getBattleHudModel, mevcut HUDManager, mevcut BattleCommandsUI; canvas duplicate text kaldır. |
| 05 Lateral Thinking | Canvas yazıyı büyütme / eski gizli paneli açma / ortak DOM HUD. DOM HUD seçildi, eski işlevi doğrulanmamış seçenekleri görünür yapma. |
| 06 Design by Discovery | Mevcut sağlık, moral, sınıf, ortak ammo, selection ve command verisini sun; model/komut callback korunur. |
| 07 Contradiction Thinking | Ayrıntı vs ekran alanı: toplu sayaç ve küçük seçim satırı. Gerçek state vs geçmiş UI toggle: read model, karma durum, disabled görünüm. |
| 08 MDA | Oyuncu oyun durumunu anlayabilsin; deneyim/beğeni ölçülmedi. Savaş mekanikleri, hız, hasar veya AI değiştirilmedi. |
| 09 Interesting Decisions | Gerçek mevcut oyun kontrolleri, durum okunabilirliği. Yeni emir ya da formasyon mekanizması üretme. |
| 10 Design as Communication | Dost/düşman etiketleri, shared ammo, saha dışı (ölü sayısı değildir), health/morale fraction, karma emir, Türkçe sonuç. |
| 11 Cognitive-Centered Design | Kompakt gruplar, seçimin kapsamı belirgin, renk yanında metin, disabled/aria-pressed, azaltılmış tekrar. |
| 12 Focus Is About Saying No | 59, 74–77, 85, 99–101 ve karakter 34–37 bağımlılıkları; yalnız mevcut UI. |
| 13 KISS | Tek saf model, mevcut callbacks; ikinci savaş motoru veya yeni UI framework yok. |
| 14 Thorough Down to the Last Detail | Ölü/removed filtreleme, initial count, eksik değer —, stale selection, ammo shared, mixed state, 100ms readout, değişmeyen command DOM güncellemesini atla. |
| 15 Premortem | Yanlış seçili gösterge, sonucu ölü sanma, görünmeyen legacy parent, deploy/result sızıntısı, farklı renderer, komut durumu geri bildirimi. Unit ve DOM fixture, gerçek savaş smoke ayrıca gerekir. |
| 16 Intellectual Integrity | Unit ve DOM fixture doğal savaş testi değildir; doğrulama sonuçları henüz yok. Sektör, grup, takviye, hareket/target işaretleri yeni gameplay kapsamı değildir. |

## MASTER 22 alt başlık
| ID | Konu | Karar / gerekçe |
|---|---|---|
| 06.01 | Seçili birlik göstergesi | Canvas bireysel selection.unitId okunur; seçili isim, kapsam ve tür. |
| 06.02 | Birlik seçim alanı | Mevcut canvas seçim davranışı korunur; ayrı seçim listesi 59/76. |
| 06.03 | Çoklu birlik seçimi | Ertele: mevcut Canvas seçim tek ID; grup seçimi 59. |
| 06.04 | Birlik türü simgeleri | Kısmi: gerçek sınıf metni; sembol seti 88/114. |
| 06.05 | Birlikteki asker sayısı | Kısmi: gerçek aktif Canvas birey toplamı, grup içi sayı uydurulmaz. |
| 06.06 | Birlik kayıpları | Kısmi: başlangıçtan aktif sayının farkı saha dışı olarak adlandırılır; kesin ölüm sayısı değil. Sonuç verisi korunur. |
| 06.07 | Birlik durumu | Seçili moraleState ve sağlık; stale selection açık. |
| 06.08 | Birlik morali | Seçili gerçek morale/moraleMax. |
| 06.09 | Birlik mühimmatı | Gerçek ortak playerAmmo/playerAmmoStart; kişisel stok gibi sunma. |
| 06.10 | Aktif emir göstergesi | Mevcut state'den tek/karma/boş, aria-pressed. |
| 06.11 | Savaş emirleri paneli | Mevcut düğmeler görünür active HUD'a taşındı; callback ve mekanik korunur; desteklenmeyen durum disabled. |
| 06.12 | Formasyon seçim paneli | Mevcut deployment kontrolü korunur; yeni panel 76. |
| 06.13 | Hedef işaretleri | Ertele 77/78; yeni world marker yok. |
| 06.14 | Hareket noktası işaretleri | Ertele 78. |
| 06.15 | Formasyon önizlemesi | Mevcut deployment preview korunur; gerçek görünüm ayrıca test 75/76. |
| 06.16 | Savaş sektörü bilgileri | Ertele 74; Phaser sektörü aktif Canvas özelliği gibi gösterilmez. |
| 06.17 | Dost ve düşman ayrımı | Mevcut renderer korunur, sayaçlar metin ve farklı renk. |
| 06.18 | Takviye bilgileri | Ertele: doğrulanmış aktif sistem yok. |
| 06.19 | Geri çekilme arayüzü | Mevcut oyun düğmesi ve durum etiketi; yeni davranış yok. |
| 06.20 | Savaş bitiş göstergeleri | Mevcut sonuç panelinin gerçek verileri korunur, başlıklar Türkçe. |
| 06.21 | Oyuncu karakteri durum göstergeleri | Ertele: seçili asker oyuncu karakteri olarak tanıtılmaz. |
| 06.22 | Savaş alanı bildirimleri | Mevcut floating text/sonuç korunur; yeni bildirim kuyruğu 08/85. |

## Uygulama ve korunan değerler
- 06A 585d42cabe4522801e9ad45656652d0e76fc4f15: 8 dosya; battle-hud-model.js + unit, DOM active HUD, BattleCommandsUI state-derived sunum, initial count, Canvas duplicate text yerine DOM, CSS. Gerçek oyun state'ini okumak dışında savaş motoru hesapları değişmedi. Eski gizli #battleHud korundu, yalnız mevcut bar taşındı.
- 06B: command bar aynı imza ile gereksiz DOM işlemini atlar; EncounterManager sonuç metinleri Türkçe; browser-world-smoke gerçek DOM üzerinde deterministik fixture, state eşzamanlı geri yüklenir, doğal savaş veya savaş motoru simülasyonu değildir. Test canlı model değerleri, seçili menzilli/menzilsiz UI, result hide. 05 kapanış ve 06 kayıt.
- Geri alma: 06B ardından 06A revert; 05 kabul kaydı korunur. Savaş HUD gerçek doğal savaş akışı, görsel kalite, diğer renderer, çoklu seçim, bütün klavye/komut doğrulaması ve performans ölçümü henüz yapılmadı. Keyboard mevcut callback'leri aynen kullanır; UI disabled davranışı tüm engine girişlerinin yeni kısıtlanması değildir. Komut barı ilk aktif render sonrası sync olur. 22 başlık tamamlandı anlamına gelmez.

## İkinci geçiş devri
Reflection-in-Action ve 01–16 yeniden değerlendirme gerçek exact SHA sonuçlarıyla yapılacak. Fixture doğal savaş olmadığı için gerçek savaş runtime görsel ve akış kabulü ayrı açık tutulur. IN_PROGRESS.

## İlerleme 3 — exact SHA test sonuçları ve yerelleştirme sözleşmesi düzeltmesi (2026-11-30)
- a88d49e30fac5d1b4a96171d1169b64cc62df99e: [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46376113400) completed/success; [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46376113470) completed/failure. Job 141703906583 logu incelendi: 520/521 unit testi geçti, 38/39 dosya geçti. Tek hata tests/unit/economy.test.js / buildBattleResultPanelData returns default when battle result is missing: expected Battle Result, received Savaş sonucu. Lint adımı hata vermedi. Chromium fixture kabulü doğal savaş testi değildir.
- Kök neden kesin: 06B'de Türkçeleştirilen default title/body metinlerinin eski İngilizce beklentisi unutuldu. Oyun fonksiyonu veya simülasyon değiştirilmedi. Testin iki exact string beklentisi yeni Türkçe sözleşmeye uyarlandı ve footer için üçüncü exact assertion eklendi; test kaldırılmadı, gevşetilmedi. Yeni exact SHA doğrulaması bekleniyor.
- Reflection-in-Action: arayüz metni değişikliklerinin eski unit testleriyle tutarlılığı kontrol edilmeli. 01 amaç korunur; 02 eksik sonuç kapısı yeniden doğrulanır; 03 Türkçe bütünlük; 04 mevcut test sözleşmesi; 05 yerelleştirmeyi geri almak yerine beklentiyi güncelle; 06 log gerçek kanıt; 07 test güveni ve doğru dil uyumu; 08 kullanıcı beğenisi ölçülmedi; 09 oyun kararları değişmez; 10 eksik sonuç mesajı açık; 11 Türkçe metin tutarlı; 12 07'ye geçme; 13 küçük test düzeltmesi; 14 footer exact assertion; 15 sonraki yerelleştirmede mevcut beklentiler taranmalı; 16 yeni PASS olmadan DONE değil. 06 IN_PROGRESS, 07 PLANNED.

## İlerleme 4 — yanlış kapsamın düzeltilmesi, 2026-11-30
06C exact SHA 7bd61f50acba3c17522312402bb6fa91d23e9be3: Web validation #46376502505 ve Chromium #46376502501 completed/success. Bu yalnız kök Canvas HUD ve fixture kanıtıdır. Kullanıcı eski daha ileri çalışmayı hatırlattı. [Hat uzlaştırma](../BRANCH-RECONCILIATION-2026-11-30.md) ve 247 eski karar gerçek ayrı 3D dalı doğruladı. Önceki KISS retleri ile çelişen kalıcı sayaç ve sürekli emir paneli 3D'ye taşınmaz. 06 Canvas kodu bu turda korunur, doğru kapsam tamamlandı sayılmaz. Reflection: gerçek problem doğru oynanabilir HTML ve önceki karar devri; 06 BLOCKED, IMP-15D doğal test FAIL. 22 ID için somut eski referans eşlemesi uzlaştırma kaydında. 01–16 tam yeni savaş UI geçişi gerçekleştirilmiş değildir; yeni değişiklik önce doğru kaynak üzerinde denetlenecek.

## İlerleme 5 — IMP-15D gerilemesi izole edildi
13/26 doğal senaryo unfinished. Önceki ebeveyn exact 5/5 PASS. Yeni 3D revert eb61a0fcdc3ac7c95817503a55978919d37c87f7, ebeveyn tree ile aynı; aday korunuyor. [Ayrıntılı kanıt ve karar](../BRANCH-RECONCILIATION-2026-11-30.md). 06 BLOCKED, exact yeni CI bekleniyor. Oyun kodu main'de değişmedi. IMP-15D özellik paketi geçici geri alındı, düzeltilmiş sayılmıyor.

## İlerleme 6 — doğru 3D HUD kabulü, 2026-11-30
Exact geri yükleme SHA eb61a0fcdc3ac7c95817503a55978919d37c87f7: [WebGL](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46379189848), [HUD](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46379189793), [300 asker](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46379189801), [mesh](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46379189820), [natural](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46379189826) completed/success. 22 ID önceki 247 matris ve KISS kararlarına bağlandı; yeni sürekli sayaç/konsol taşınmayacak. Reflection: önceki 16 felsefe kaydı yanlış Canvas kapsamıydı; doğru kaynak mevcut kullanıcı onaylı bağlamsal tasarım, tekil exact doğrulama. Yeni 3D UI değişikliği gerekmedi. DONE yalnız 06 HUD değerlendirmesi ve mevcut 3D test kapsamı; 22 başlığın her alt mekanizması tamamlandı iddiası değil. IMP-15D ayrı aday/gerileme açık, kalıcı Canvas UI çelişkisi main'de bu tur değiştirilmedi, nihai entegrasyon ve görsel insan incelemesi açık. 07 açılır.
