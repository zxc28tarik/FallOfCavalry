# 05 — Dünya haritası HUD'u

2026-11-30 · IN_PROGRESS · başlangıç f446efc8d484b8142594793d4d86bc90e08a04af. 04D exact SHA iki testi geçti. Web; Unity değiştirilmez. MASTER.md'deki 23 alt başlık aynen değerlendirilir. AI THINKING CORE iki geçiş.

## Gerçek tespitler
- Eski .hud-left, .hud-right, .hud-settings ve .quest-panel CSS ile bilinçli TEMP HIDE. Eski HUD update() state.player gold/army gibi bayat kalabilen alanlara bakıyor; state.playerParty gerçek roster/gold/morale/renown, state.supplies.food. Harita günü day/dayTimer, GAME.DAY_LENGTH_SEC; tarihi takvim/saat doğrulanmadı. WorldSimManager party.destX/destY/hasDestination ve moveState; vx/vy dünya koordinatı/saniye, kullanıcıya fiziksel hız gibi verilmemeli. worldMapToggleBtn ve WorldMapOverlay mevcut; olay callback state ui:events:toggle mevcut. GameFlowManager.setPaused loop stop/start ve pause overlay kullanıyor. Mevcut kaynaklar korunur.

## İlk geçiş — 16 felsefe
| Felsefe | Soru, cevap ve karar |
|---|---|
| 01 Problem Framing | Harita üstündeki bilgi ihtiyacı: sefer ilerleyişi, kaynak ve hareket, kısa yol. Eski büyük paneli açmak yerine kompakt yeni görünüm. |
| 02 The Door Problem | Başlangıç, harita, şehir, savaş, pause, menüye dönüş, eksik veri, yanlış hedef, yaralı/ölü asker, yüklenen kayıt, modal etkileşimi. Harita dışına HUD sızmamalı; state-mode ve menü görünürlüğü ile yönet. |
| 03 Conceptual Integrity | 01–04 koyu-altın UI tokenları, okunaklı kompakt şerit; mevcut harita çizimi ve simgeler korunur. |
| 04 Leverage Points | Live playerParty ve supplies kullan; yeni oyun sistemi değil salt read model. Mevcut HUDManager ve GameFlowManager callback'leri ile görünürlük ve pause. |
| 05 Lateral Thinking | Eski 420px paneli açma / tek şerit / tüm bilgileri yeni minimap'a taşıma. Tek şerit + ikinci konum satırı seçildi; haritayı daha az kapatır. |
| 06 Design by Discovery | dayTimer zaten gerçek gün ilerlemesi, hasDestination ve moveState zaten var; yeni veri icat etmeden görünür yap. |
| 07 Contradiction Thinking | Ayrıntı vs harita alanı; temel kaynaklar ayrı sayılar, konum satırı, bildirim yalnız varsa. Tarihsel saat ve fiziki hız yerine doğru sınırlandırılmış sefer günü ve hareket durumu. |
| 08 MDA | Mekanik: gerçek kaynak göstergeleri; dinamik: sefer kaynakları izlenebilir; deneyim: haritaya bakarken hızlı anlama. Oyuncu değerlendirmesi henüz yok. |
| 09 Interesting Decisions | Kaynak bilgisi oyuncu kararlarını destekler; sahte ordu kapasitesi, zaman hızlandırma veya filtre seçenekleri yok. |
| 10 Design as Communication | Yaşayan asker ve yaralı ayrı, erzak gerçek, hedef yok açık, gün ilerleme çubuğu, Türkçe kısa etiketler, bilinmeyen değer —. |
| 11 Cognitive-Centered Design | Gruplanmış kaynak, hareket, hızlı erişim. Pencere değil okunabilir sürekli HUD; yalnız eylem şeridi pointer yakalar; mobil dar ekranda wrap. |
| 12 Focus Is About Saying No | Yeni zaman ölçeği 15, ordu kapasitesi 54/61, seçili entity 14/17/33/54, görevler 107, harita filtreleri/zoom 11/12. Çalışmayan seçenek yok. |
| 13 KISS | Saf getWorldHudModel + mevcut manager; eski gizli HUD'un ID ve olay bağları korunur. Yeni overlay altyapısı yok. |
| 14 Thorough Down to the Last Detail | Ölü roster hariç, eksik veriyi 0 sayma, stale hedefi gizle, floor tile koordinatı, Türkçe sayı, progress clamp, eski bildirime bağlanma, pause resume, menü görünürlüğü. |
| 15 Premortem | HUD görünürlük yarışları, eski player aggregate, her frame DOM yazımı, menüye sızma, durum/loop çakışması. 100ms refresh ve değişince yazım, cached DOM, gerçek pause testi. |
| 16 Intellectual Integrity | Kod ve test eklenmiştir; test sonucu/görsel inceleme beklenir. Aktif görev, kapasite, tarihi takvim, gerçek hız ve time speed bitmiş değildir. |

## MASTER 23 alt başlık: karar / nasıl / gerekçe
| ID | Konu | Karar |
|---|---|---|
| 05.01 | Tarih göstergesi | Kısmi: gerçek sefer günü, tarihsel takvim uydurma yok; 15. |
| 05.02 | Zaman göstergesi | Gün ilerleme çubuğu gerçek dayTimer/dayLength; saat yok. |
| 05.03 | Zaman hızlandırma | Ertele: simülasyon, günlük olay ve hareket zamanı birlikte 15'te doğrulanmalı. |
| 05.04 | Zaman yavaşlatma | Ertele: aynı 15 bağımlılığı. |
| 05.05 | Duraklatma | Gerçek GameFlow pause/loop stop ve Devam Et/loop start. |
| 05.06 | Para göstergesi | playerParty.gold, stale aggregate yok. |
| 05.07 | Asker sayısı | Yaşayan roster sayısı, yaralılar ayrıca. |
| 05.08 | Ordu kapasitesi | Ertele: doğrulanmış ordu kapasitesi yok; taşıma kapasitesiyle karıştırma. |
| 05.09 | Yiyecek miktarı | state.supplies.food, bir ondalık Türkçe format. |
| 05.10 | Moral göstergesi | playerParty.morale, değer uydurulmaz. |
| 05.11 | Hareket hızı | Kısmi: hareket durumu gerçek; fiziksel hız birimi ve saat ölçeği doğrulanmadığından sayısal hız yok. |
| 05.12 | Oyuncu konumu | Gerçek bölge adı/ID ve tile koordinatı; tarihsel coğrafya iddiası yok. |
| 05.13 | Hedef konum | Gerçek hasDestination ve destX/Y; yoksa Hedef yok. |
| 05.14 | Aktif görevler | Ertele 107; placeholder questPanel açma. |
| 05.15 | Bildirimler | Mevcut lastEventLog/currentEventsSummary/interactHint ve transient tutorial HUD'a taşınır. |
| 05.16 | Seçili şehir bilgileri | Ertele: şehirye tıklama hareket/etkileşim; bağımsız seçim modeli doğrulanmadı. |
| 05.17 | Seçili ordu bilgileri | Kısmi: oyuncu ordusu kaynakları; diğer ordu seçimi yok. |
| 05.18 | Seçili kervan bilgileri | Ertele: bağımsız kervan seçimi 33. |
| 05.19 | Harita simgeleri | Mevcut renderer/overlay korunur; 12. |
| 05.20 | Harita filtreleri | Ertele: gerçek veri katmanları 11/12/16. |
| 05.21 | Harita görünüm modları | Mevcut Sefer Haritası korundu; yeni renderer modu yok. |
| 05.22 | Dünya haritası hızlı erişim menüleri | Duraklat, Rehber, Yardım, Ayarlar, Olaylar mevcut callback; Harita M düğmesi korunur. |
| 05.23 | Yakınlaştırmaya göre bilgi yoğunluğu | Ertele: harita çizim/etiket yoğunluğu 12/10; HUD zoom'dan bağımsız. |

## Gerçek uygulama ve doğrulama
- 05A 249035cbe609d8fe2a4b6b7ca34e2844f36bb50c: yeni world-hud-model.js, index.html, HUDManager, UIManager, CSS, model unit. Map-only görünürlük, gerçek sayılar ve olay bildirimleri, gerçek pause/resume. Legacy ID'leri koru, eski gizli panelleri açma.
- 05B: yeni HUD 100ms aralık ve DOM element cache, sadece değişen metni yazma; önceki frame loop simülasyonu değişmez. Chromium gerçek başlangıçtan sonra görünürlük, altın/asker/gün/konum karşılaştırması, yiyecek, pause/resume loop, ayarlar ve rehber açma. Screenshot alınacak; görsel inceleme henüz yok. 04D kapanış ve 05 23 başlık kaydı.
- Geri alma: 05B ve 05A ters sıra revert, 04D kabul kaydını yeniden koru. Yeni oyun motoru/harita/geografi/ekonomi/savaş verisi değişmedi. Pause ortak mevcut overlay olduğundan Devam Et butonu diğer modlarda da görünebilir; o modlar test edilmedi. 10Hz HUD bilinçli tercih; performans ölçümü yapılmadı. Dünya HUD'u olay penceresi ve mobil tam etkileşim doğrulaması açık. Unit ve browser exact SHA sonucu bekleniyor.

## İkinci geçiş devri
Reflection-in-Action gerçek 05 test sonucu ile tekrar ele alınacak; 01–16 tekrar geçiş kararları gerçek görüntü/işlev kanıtına göre kayda eklenecek. 05 IN_PROGRESS; ertelenen konular sonraki ilgili aşamalara aktarılır, tamamlanmış sayılmaz.

## İlerleme 2 — ikinci geçiş, 2026-11-30
- Exact SHA 33bc525e434bc6c79d43b80a88d6d032b9cbf3c6: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46374372943) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46374372863) completed/success. Gerçek dünya HUD altın/asker/gün/konum/erzak, pause stop/start, settings, rehber ve eski smoke doğrulandı. Screenshot incelemesi ve performans ölçümü yapılmadı.
- Reflection: gerçek bilgi şeridi ve pause bağlantısı işliyor. 06 için ortak kompakt dil ve canlı state modeli kullanılabilir. 01 amaç gerçekleşti; 02 giriş ve pause geçti, tüm mode geçişleri açık; 03 ortak UI dili korunur; 04 canlı veri etkisi doğrulandı; 05 eski geniş panel yerine şerit korunur; 06 mevcut timer ve roster kaynakları doğrulandı; 07 ayrıntı ve görünür alan dengesi görsel ölçülmedi; 08 oyuncu deneyimi ölçülmedi; 09 gerçek kaynak bilgisi korunur; 10 metin değerleri doğru, tarih/hız sınırı; 11 ergonomi görsel inceleme açık; 12 sonraki zaman/ordu/görev/harita bağımlılıkları korunur; 13 read model sade; 14 değer karşılaştırma ve pause testleri geçti; 15 menü/şehir/savaş tüm geçişler ayrıca test edilecek; 16 yalnız doğrulanan çekirdek DONE. Yeni zorunlu değişiklik çıkmadı.
