# 04 — Genel arayüz sistemi

2026-11-29 · IN_PROGRESS · Başlangıç SHA a1bb465393ce76e371b1b8aae5af7b6b5279a137. Web; Unity ayrı. Kaynak AI THINKING CORE v1.0, mevcut CSS, DOM, UIManager, InputManager iki katmanı, Codex, settings, map overlay ve ilgili sonuç panelleri. 03 testleri başarılı. Amaç ortak davranış ve görünüm, bütün ekranları bir anda yeniden tasarlamak değil.

## Gerçek tespitler
- CSS .modal-card, .action-btn, .frame-dark mevcut; köşeler, odak, scroll, seçim ve tipografi ekranlar arasında farklı. Eski HUD sol/sağ bilinçli gizli; 05 kapsamı, açma.
- Settings kendi Tab odağını yönetiyor, Codex/Help/map aynı davranışı paylaşmıyor. Global kısayol katmanı Codex/Help/map açıkken yalnız Escape'i yakalıyor; diğer tuşlar alt oyuna gidebiliyor. Core input ayrı listener. Tüm modal sistemlerini yeniden yönlendirme riskli (zorunlu savaş sonucu, günlük muhasebe, ModeManager state).
- Codex renderList seçili ID'yi liste çizildikten sonra değiştiriyor; input olayı detail'i güncellemiyor. Hava konusu artık yanlış ayar vaat ediyor. Bazı paneller dinamik metni innerHTML'e koyuyor. TooltipManager konum sınırı yok; aktif bağlanma bu tur kanıtlanmadı. Eski settingsOverlay uyumluluk kabuğu var; tüm referanslar taranmadan silinmedi.

## Birinci geçiş — 16 felsefe birikimli kararları
| Felsefe | Soru / projeye özgü cevap / karara etkisi |
|---|---|
| 01 Problem Framing | Ortak sorun nedir? Aynı görsel ve etkileşim dili, panel odağı, arama doğruluğu. HUD ve şehir layout tasarımını ayrı tut. |
| 02 The Door Problem | Aç/kapat, Escape, Tab, önceki odak, alt oyun girdisi, boş arama, ekran dışı tooltip ve dinamik metin. Bilgi pencereleri için ortak odak ve input sınırı, özel oyun modlarını koru. |
| 03 Conceptual Integrity | Koyu-altın 01–03 dili, ortak token ve mevcut sınıflar. Yeni tema veya fazladan ikon kütüphanesi yok. |
| 04 Leverage Points | Ortak CSS ve UI primitives, core input callback, Codex filtre düzeltmesi en çok bileşene düşük riskli etki. |
| 05 Lateral Thinking | A tüm pencereleri yeni framework'e taşımak; B ortak helper ve CSS; C tek tek yamalar. B seçildi: mevcut mod state korunur, sonraki ekranlar kullanabilir. |
| 06 Design by Discovery | Settings'in Tab ve focus restore davranışı gerçek örnek; onu genelleştir, Codex aramasının veri akışını düzelt. Map overlay kendi canvas kontrolünü korur. |
| 07 Contradiction Thinking | Görsel tutarlılık ile özel HUD ihtiyaçları: paylaşılan bileşen durumları, özel layout değişmez. Input izolasyonu ile klavye erişimi: native input/Tab korunur, gameplay hotkey engellenir. |
| 08 MDA | Mekanik: açık pencereyle ilişkili kontrol; dinamik: yanlış emir/arama karışıklığı azalır; deneyim: anlaşılır, kontrollü arayüz. Gerçek oyuncu beğenisi ölçülmedi. |
| 09 Interesting Decisions | Arayüz oyunun gerçek seçimlerini açık sunmalı; sahte filtre, sekme veya karar ekleme. Arama sonuçları ve seçim aynı kaynaktan. |
| 10 Design as Communication | Seçili durum hem outline hem aria-pressed, arama sonucu sayısı ve boş durum, yardım grupları, dinamik güvenli metin, gerçek hava durumu sınırlaması. |
| 11 Cognitive-Centered Design | Görsel hiyerarşi, kısa etiket, odak sırası, anlamlı gruplama; araç ipuçlarının sınır içinde kalması. |
| 12 Focus Is About Saying No | 05/06 HUD, 07 şehir, 08 özel ekranlar, 09 tüm kontrol, 123 tüm mod geçişleri, 128 kayıt pencereleri. Bu tur ortak bileşen altyapısı. |
| 13 KISS | Yeni global state machine yok; küçük saf yardımcılar + DialogFocus, mevcut görünürlük kaynakları. |
| 14 Thorough Down to the Last Detail | Native focus, boş arama, seçili kart, metin kaçışı, tooltip kenar payı, scroll, dar ekran, reduced-motion, disabled hover. |
| 15 Premortem | Global tuşlar arama yaparken emir üretebilir; iki input katmanını ele al. Zorunlu muhasebe/savaş sonucunu genel dismiss ile kapatma. Testte j, m, Escape ve boş arama. |
| 16 Intellectual Integrity | Kaynak kodu değişti; 04 runtime ve görsel sonuç henüz yok. Tooltip helper aktif ekran kullanımı doğrulanmadı. Tam erişilebilirlik ve UI ölçeği iddia edilmez. |

## 28 alt başlık — uygulama ve gerekçe
| ID | Konu | Karar / nasıl |
|---|---|---|
| 04.01 | Pencereler | Ortak DialogFocus (settings/codex/help/world-map); özel modallar ayrı. |
| 04.02 | Paneller | Ortak .modal-card renk, köşe, taşma; özel HUD yerleşimi korunur. |
| 04.03 | Sekmeler | Yeni sekme gerekmedi, mevcut ekran ihtiyaçlarına bırak. |
| 04.04 | Düğmeler | Focus-visible, disabled hover, seçili outline ve modal minimum yükseklik. |
| 04.05 | Simgeler | 01 kazanımları korunur; genel yeni icon paketi yok. |
| 04.06 | Amblemler | Geçici amblem korunur; nihai sanat 114. |
| 04.07 | Yazı karakterleri | Mevcut Cinzel başlık ve Crimson body korunur. |
| 04.08 | Yazı büyüklükleri | Yardım, arama ve tooltip küçük metin standardı; ekran özel ölçek sonraki faz. |
| 04.09 | Renk sistemi | Ortak --ui-* tokenları. |
| 04.10 | Kenarlıklar | Modal ve seçim/odak standardı. |
| 04.11 | Boşluklar | Yardım ve liste spacing; özel HUD değiştirilmedi. |
| 04.12 | Kaydırma | Modal overflow, overscroll, scrollbar ve dar ekran. |
| 04.13 | Açılır listeler | Mevcut select focus; yeni veri listesi yok. |
| 04.14 | Arama | Codex aramasında seçim ve detail eşleme, sonuç sayısı, boş durum. |
| 04.15 | Filtreleme | Var olan searchCodexTopics sonuçlarından seçili ID çözümü; diğer sistemlere taşınabilir helper. |
| 04.16 | Sıralama | Gerçek içerik sırası korunur, ihtiyaç olmayan sort eklenmez. |
| 04.17 | Bilgi baloncukları | TooltipManager clamp + okunabilir stil ve role; aktif kullanım ayrıca doğrulanmalı. |
| 04.18 | Onay pencereleri | Zorunlu oyun kararları korunur; genel onay UX 08/128. |
| 04.19 | Hata mesajları | Boş arama eski detay göstermiyor; mevcut hata işlemleri korunur. |
| 04.20 | Uyarılar | Hava ayarı yanıltıcı rehber metni düzeltildi; genel bildirim sistemi 05/08. |
| 04.21 | Sayısal değerler | Gerçek değer korunur, yeni format motoru eklenmez; 05/07. |
| 04.22 | Seçili nesne | Codex selection-before-render, aria-pressed; diğer seçili HUD fazlarına bırak. |
| 04.23 | Kullanılamayan işlem | Native disabled stili hover engeli; mevcut disable mantığı korunur. |
| 04.24 | Açılış/kapanış | Ortak focus enter/leave, Escape ile doğru mevcut callback. |
| 04.25 | Pencere ilişkileri | Bilgi pencerelerinde global ve core input izolasyonu; zorunlu panel lifecycle değiştirilmedi. |
| 04.26 | Hiyerarşi | Rehber başlık/arama/sayım ve yardım grupları, CSS token. |
| 04.27 | Ekran boyutları | Dar ekranda modal padding, max-height, scroll, tooltip sınırı; mobil oyun tam uyumu değil. |
| 04.28 | Geçişler | Mevcut animasyonlar korunur, reduced-motion ortak kural; state geçişleri 123. |

## Gerçek değişiklikler ve korunanlar
- 04A 250cfb32de800081e173ab9c34fde2ee63e133ff: ui-primitives.js, ortak CSS tokenları, Settings ve Codex odak, arama/detail düzeltmesi, gerçek hava metni, unit test. Ana dal güncellemesi başarılı.
- 04B 5623e3498adcf35a3c7b285da01d2b0d6871ca1e: Help ve WorldMap odak, index dialog/tooltip semantik etiketler, UIManager ve iki input katmanında bilgi panelleri açıkken gameplay kısayol sınırı, Chromium smoke. Ana dal güncellemesi başarılı.
- 04C: POI, accounting, events dinamik metin escape. TooltipManager kenar sınırı. 03 kapanış ve 04 karar kaydı. Büyük tek paket araç çağrı sınırına takıldığı için küçük commitlere bölündü; ilk başarısız deneme ana dalı değiştirmedi. Oyun ekonomisi, ordu sayıları, savaş ve dünya verisi değişmez.
- Unit: escape, tooltip sınırı, filtre seçim. Chromium: gerçek dünya açıldıktan sonra J, Codex arama/boş durum, M'nin sızmaması, Esc, F1 yardım, M engeli, önceki save/world testleri. Gerçek sonuç bekleniyor.
- Geri alma: 04C, B, A ters sırada revert; 03 kapanış kanıtını yeniden koru. Eski uyumluluk settingsOverlay silinmedi. Tam modal stack, global UI ölçek, tüm klavye ve pointer izolasyonu, görsel ekran incelemesi, mobil tüm UI, sort/confirmation ve bildirim sistemi açık.

## İkinci geçiş devri
Reflection-in-Action için gerçek 04 test sonucunu bekle. Kaynak taramasında yeni ortak helper'ın yalnız bilgi panellerine bağlanması bilinçli sınır; state-owned modal kapatma davranışı korunur. Yeni smoke, önceki testin yakalamadığı arama ve kısayol sorununu doğrudan denetler. 16 felsefe gerçek sonuç sonrası tekrar değerlendirilmeden DONE değil.

## İlerleme 2 — gerçek runtime gerilemesi ve düzeltme (2026-11-29)
- Exact SHA c83c843d8cf460d835238e4ca1aefbae3d2027b1: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46211279435) completed/success; [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46211279475) completed/failure. Job 141185337566 logs doğrulandı. Settings roundtrip, ana menü, beş sancak kartı, gerçek başlangıç 130 altın/15 şöhret/9 asker, dünya koordinatı ve Codex arama/boş durum/shortcut/close kontrolleri geçildi. F1 sonrası #helpOverlay görünür olamadı, 30000ms timeout. Testi gevşetme veya F1 yerine doğrudan show çağırma yok.
- Reflection: hata kapanan Codex'ten sonraki focus/shortcut sınırında. Kök neden henüz kesin değil: görünmez input'un tarayıcı odağını bir sonraki render'a kadar koruması ve input guard'ın F1'i de yutması kaynakta olası. Ortak DialogFocus.leave kapanan pencere içindeki odağı senkron blur yapar; görünür önceki odak yoksa tabindex=-1 canvas'a döner. Açık bilgi paneli kısayol engeli korunur; yalnız metin girişi engelinde F1 özel yardım tuşu olarak izinli. Smoke eski F1 testini korur ve kapanan panelde odağın kalmadığını, aktif element ve overlay durumunu raporlar.
- 01 Problem Framing: gerçek hata F1 geçişi; 02 Door: kapanış/odak; 03 Conceptual Integrity: tek focus kuralı; 04 Leverage: helper + guard; 05 Lateral: test bekleme veya doğrudan show yerine düzeltme; 06 Discovery: job log gerçek kanıt; 07 Contradiction: yazma koruması ve fonksiyon tuşu; 08 MDA: hatasız kullanım hedefi; 09 Interesting Decisions: oyun kararlarına dokunma; 10 Communication: klavye yardım tuşu çalışmalı; 11 Cognitive: focus restore; 12 Focus: 05'e geçme; 13 KISS: küçük ortak fix; 14 Thorough: hidden focused input; 15 Premortem: tekrar testte focus teşhisi; 16 Intellectual Integrity: olası neden kesin diye yazma, CI PASS gelmeden DONE değil. 04 IN_PROGRESS, 05 PLANNED. Yeni koşu exact SHA bekleniyor.

## İlerleme 3 — 04D exact SHA kabul (2026-11-30)
- f446efc8d484b8142594793d4d86bc90e08a04af: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46211770529) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46211770525) completed/success. Önceki başarısız F1 kontrolü ve yeni kapanan Codex focus kontrolü geçti. 04D'deki olası neden ayrı ayrı izole edilmedi; düzeltme paketi gerçek testte başarılı. Reflection 01–16 tekrar değerlendirmesi önceki ilerleme 2'de kayıtlı; gerçek sonuç yeni zorunlu değişiklik göstermedi. Genel modal stack, mobil ve görsel inceleme açık. DONE doğrulanmış ortak bileşen kapsamı, ertelenenler kayıp değil.
