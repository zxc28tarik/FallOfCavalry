# 03 — Ayarlar

2026-11-29. IN_PROGRESS. Başlangıç SHA: 79dd26e87143ac01f20cb53abec6f9d181da1726. Web deposu, AI THINKING CORE v1.0 iki geçiş. 02 exact SHA CI başarılı; Unity değiştirilmedi.

## Gerçek başlangıç durumu
- Ana menü yalnız master slider, oyun içindeki SettingsUI FX/shake/weather/difficulty. İki farklı giriş ve farklı kontrol. AudioSystem master ayrımı yok, fallback master iki alt kanal değerini eşitliyor; mevcut ses nesneleri güncellenmiyor, ended temizliği yok. SaveManager mevcut FX/shake/weather/difficulty serialization yapıyor; cihaz ses tercihi yok.
- BattleFxManager FX ve shake bayraklarını, BattleRosterManager yeni düşman birimlerinin HP/ATK/rangedDamage değerlerinde difficultyMult kullanıyor. RenderManager hava görsellerini global ENABLE_WEATHER_EFFECTS ile kapatmış; açılması onaylanmadı. Web 2D çizimde 3D gölge/LOD ayarları için gerçek altyapı doğrulanmadı.

## Birinci geçiş — karar çıktıları (tek ortak çözüm)
| Felsefe | Soruya verilen projeye özgü karar, etkisi |
|---|---|
| 01 Problem Framing | Ayarların amacı oyuncuya gerçek kontrol; her ayar etki alanı, başlangıç ve kalıcılık açısından doğru olmalı. 20 aday, 20 sahte düğme değil. |
| 02 The Door Problem | Ana menü ve HUD, kapanış/Enter/Escape, kayıt yükleme, storage engeli, ses çalarken değişim, eski save ve default durumları. Tek panel; cihaz tercihi kampanya zorluğundan ayrılır. |
| 03 Conceptual Integrity | 01 koyu-altın, Türkçe ve sade arayüz dili korunur; web 2D dünya kısıtları ihlal edilmez. |
| 04 Leverage Points | Mevcut SettingsUI, AudioSystem, GameFlowManager ve SaveManager üzerinden gerçek etkiler; ayrı seçenek altyapısı yerine tek kontrol yüzeyi. |
| 05 Lateral Thinking | İki paneli ayrı geliştirmek, tek ayrıntılı panel, her ayarı dev konsoluna bırakmak seçenekleri. Tek panel seçildi; hem başlangıç hem HUD aynı ekran. |
| 06 Design by Discovery | Gerçek FX, shake ve düşman çarpanı zaten var; yeni seçenek uydurmadan görünür kıl. AudioSystem mevcut mixer mantığına bağımsız master ekle. |
| 07 Contradiction Thinking | Kalıcı kişisel tercihler ile eski kampanya ayarlarının çatışması: cihaz tercihi varsa FX/shake üzerine uygulanır; difficulty kayıttan gelir; ses kampanyadan ayrı. |
| 08 MDA | Oyuncu sesi, sarsıntıyı ve efektleri kontrol edebilir; zorluk etkisinin sınırı düşman birimleri. Hedef rahat ve öngörülebilir kullanım; oyuncu deneyimi ölçülmedi. |
| 09 Interesting Decisions | Ayarlar stratejik minigame değildir; anlaşılır üç zorluk değeri ve bağımsız kanal seviyeleri; işlevsiz kalite presetleri yok. |
| 10 Design as Communication | Türkçe başlık, yüzde readout, gerçek zorluk etkisi, mevcut ses kaynağı ve hava sınırı, storage hatası açıklaması. |
| 11 Cognitive-Centered Design | Ses/görseller/zorluk üç grup, varsayılanlara dönüş, odak, tab çevrimi, Escape ve aria-pressed. |
| 12 Focus Is About Saying No | Yeni ses asseti, ekran çözünürlük motoru, keybind ve kamera altyapısı, çeviri ve FPS sistemi 04/09/10/119/122/125–126 ile ilişkili; ayrı kapsamda yapılır. |
| 13 KISS | Tek ortak UI, küçük normalize+storage helper, mevcut save schema korunur, iki ayrı ses slider seti yok. |
| 14 Thorough Down to the Last Detail | 0/1/100 sınırı, kanal çarpanı, aktif ses güncellemesi/ended cleanup, küçük ekran taşması, focus/ARIA, varsayılanlar, storage exception. |
| 15 Premortem | Tarayıcı localStorage engeli, eski kayıt tercihi, çalmakta olan ses, yanlış global kısayol, kapalı hava görseli, modalın eski ana menü altında kalması. Testler ve z-index 75. |
| 16 Intellectual Integrity | Gerçek cihaz tercihleri ve mixer doğrulaması ile ses asseti duyulması ayrıdır; desteklenmeyen ayarlar ertelenir, CI olmadan DONE değil. |

## 20 alt başlık
| ID | Karar | Uygulama / sınır |
|---|---|---|
| 03.01 | Sınırlı geliştir | Ortak görsel ayar bölümü, savaş efekt/sarsıntısı; 3D preset yok. |
| 03.02 | Ertele | Web canvas çözünürlüğünü değiştirmek render/camera/UI ölçeğiyle test ister. |
| 03.03 | Ertele | Gerçek fullscreen/browser uyum kapısı; sahte pencere modu yok. |
| 03.04 | Ertele | Görüş mesafesi mevcut 2D harita çizimi ve performans kapsamı. |
| 03.05 | Ertele | Doğrulanmış ayrı gölge kalite sistemi yok. |
| 03.06 | Ertele | 3D model kalite seçeneği web kapsamı dışında. |
| 03.07 | Geliştir | Var olan fxEnabled gerçek BattleFxManager ile; bağımsız checkbox; kalite preset değil. |
| 03.08 | Ertele | FPS limiti render ve simülasyon zamanlamasını karıştırmamalı; 125/126. |
| 03.09 | Geliştir | Master gerçek bağımsız çarpan; mevcut aktif seslere uygulanır. |
| 03.10 | Geliştir | Müzik kanalı bağımsız 0–100. Mevcut asset varlığı/duyulma test edilmedi. |
| 03.11 | Ertele | Ortam sesi ayrı kanal değil; 122. |
| 03.12 | Kısmi | SFX genel kanal, savaş özel kanalı değil. |
| 03.13 | Ertele | Fare hassasiyeti ve giriş davranışı 09. |
| 03.14 | Ertele | Kamera hız/hassasiyet parametreleri 10; sarsıntı aç/kapat mevcut. |
| 03.15 | Ertele | Dağınık sabit kısayollar tek keybind sistemine bağlanmalı, 09. |
| 03.16 | Ertele | Ortak arayüz ölçeklendirme 04; mevcut panel dar ekrana uyarlanır. |
| 03.17 | Ertele | Türkçe panel; tüm oyun dil değiştirme altyapısı yok. |
| 03.18 | Geliştir | Sarsıntı kapatma, etiketler, odak, tab çevrimi, Escape, yüzde ve seçili durum. Tam erişilebilirlik testi yapılmadı. |
| 03.19 | Geliştir | Device storage versioned; audio + FX/shake; save difficulty schema korunur; storage hatası açıklanır. |
| 03.20 | Geliştir | Varsayılan ses ve mevcut oyun ayarları geri yüklenir; yeni kampanya/kayıt silinmez. |

## İlk uygulama
- index.html: tek settings overlay; js/ui/settings.js ortak panel; CSS scoped stiller. HUD çift handler kaldırıldı, GameFlow merkezileşti, InputManager settings açıkken global kısayol engeli. main.js başlangıçta saklanan ses tercihlerini alır. SaveManager yüklemede device FX/shake önceliği; difficulty kampanya kaydından. device-preferences.js sürüm anahtarı ve safe fallback. AudioSystem master × channel × gain ve aktif ses güncellemesi; ended/stop cleanup.
- Geri alma: ilgili commit revert; önceki 02 kayıt/kanıt ayrı olarak tekrar korunmalı. Existing save şeması değişmedi, yeni cihaz anahtarı kullanılmaz.

## İkinci geçiş için devredilen sonuçlar
Reflection-in-Action ancak bu gerçek uygulama ve test sonuçlarıyla tamamlanacak. Şimdilik kaynak denetimi: 01 menü ayarlar testi yeni tek panel ID'siyle korunuyor, eski 02 world/save akışı korunuyor. Ses seviyesi %1, FX/shake uygulaması, reload kalıcılığı ve default testleri eklendi. Unit: normalize, storage denied, save difficulty koruma, aktif mixer. 16 felsefenin tamamı exact SHA CI sonucuyla yeniden değerlendirilecek; oyuncu beğenisi, duyulan gerçek ses ve tüm savaş modları ayrıca doğrulanmadı. Kritik açık: oyundaki modal simülasyonu duraklatmıyor; klavye kısayolu engeli var ancak kamera/girdi davranışının tümü 04/09'da test edilmeli. Yeni görsel ayarların aktif savaş render yolunun dışında geçerli olduğu iddia edilmez. 03 IN_PROGRESS.

## İlerleme 2 — gerçek ikinci geçiş / 2026-11-29
- Exact SHA a1bb465393ce76e371b1b8aae5af7b6b5279a137: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46210496896) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46210496885) completed/success. Test içeriği %1 master, FX/shake değerleri, reload sonrası cihaz tercihi, reset, modal Escape/kapat ve önceki dünya/kayıt kontrolleri; sesin gerçekten duyulduğu veya bütün renderer'ların bu ayarları kullandığı doğrulanmadı.
- Reflection: cihaz tercihleri akışı çalışıyor; iki ayrı settings UI yerine ortak panel doğrulandı. Yeni ihtiyaç: düşük seviye input ve diğer bilgi pencereleri de aynı modal sınırlarını kullanmalı. 04'e aktar.
- 01 Problem Framing: gerçek kontrol hedefi testle desteklendi; 02 Door: reload ve Escape kapısı geçti, tam simülasyon pause hâlâ açık; 03 Conceptual Integrity: tek panel korunur; 04 Leverage: merkezi manager; 05 Lateral: ikinci panel alternatifi gereksiz; 06 Discovery: mevcut zorluk ve cihaz kayıt ayrımı; 07 Contradiction: tercih/kampanya ayrımı; 08 MDA: kullanıcı deneyimi henüz ölçülmedi; 09 Interesting Decisions: gerçek kanallar ve zorluk; 10 Communication: doğru etiket/readout, görsel inceleme açık; 11 Cognitive: keyboard/modal sınırı 04'e aktar; 12 Focus: ertelenmiş grafik, dil, ses kanalları korunur; 13 KISS: ikinci ayar altyapısı yok; 14 Thorough: %1 ve reset test geçti; 15 Premortem: storage ve mixer unit geçti, gerçek ses/renderer açık; 16 Intellectual Integrity: yalnız doğrulanan çekirdek DONE. Yeni değişiklik zorunluluğu çıkmadı.
