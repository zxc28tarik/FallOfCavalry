# 01 — Ana başlangıç menüsü

Tarih: 2026-11-29. Durum: IN_PROGRESS — kaynak değişiklikleri hazırlanmış, CI ve gerçek tarayıcı doğrulaması açık. Başlangıç kodu: 76c040901dcec6d08a2608c3ce9c9dbb544b5751. Hedef: web; Unity değişmedi. Önceki 2D/yol haritası ve kullanıcı kısıtları geçerli. Nihai sanat yönü onaylanmadı.

## Mevcut durum / kanıt
- index.html: mainMenuOverlay başlangıçta görünür, İngilizce Start Game / Continue / Settings; startModal da görünür. main.js init sonunda enterStart çağırır. GameFlowManager.enterStart ve UIManager.onModeChanged ana menüyü gizler, sancak seçimini gösterir. enterMenu dönüşte ana menüyü açar. Bu iki görünür başlangıç katmanı kısa süre çakışabilir (koddan çıkarım; tarayıcı gözlemi değil).
- HUDManager mevcut menü olaylarını bağlıyor. StartScreen sancak, seed, kayıt ve yükleme ilerlemesini yönetiyor. Continue gerçek saveSystem.hasSave ile etkinleşiyor. UIManager buildInfo gerçek BUILD_INFO verisini kullanıyor.
- InputManager global Enter menü modunda, hedef kontrol ayrımı yapmadan enterStart çağırıyor. Ses kaydırıcısı 0–100 fakat applyMasterVolume 0–1 de kabul ediyor: 1 değeri yanlış yorumlanabilir.

## Birinci geçiş — 16 felsefenin karar çıktıları
| Felsefe | Projeye özgü sonuç / öneri / karar etkisi |
|---|---|
| 01 Problem Framing | Amaç işlevsel, temiz ana giriş; başlangıç devleti ve kampanya verisini değiştirme. Başarı: tek görünür menü, gerçek eylemler, doğru dönüş. |
| 02 The Door Problem | İlk açılış, oyun içinden dönüş, yeni oyun, kayıt var/yok, yükleme, ses ayarı, klavye ve küçük ekran ilişkileri. İki başlangıç katmanını ilk HTML'de gizle; boot görünürlüğünü tek akış seçsin. Yükleme sırasında geri düğmesini kapat. |
| 03 Conceptual Integrity | Dönemle uyumlu ölçülü altın ve koyu ton; web 2D sınırı. İngilizce-Türkçe karışımını bu menüde gider; oyun ismini koru. |
| 04 Leverage Points | En etkili nokta yeni bir motor değil, mevcut GameFlowManager/HUDManager giriş ve görünürlük akışı. |
| 05 Lateral Thinking | A: büyük resimli sinematik; B: sancak seçimiyle birleşik menü; C: bağımsız tipografi ve küçük amblem. C seçildi: yükleme maliyeti az, 02 kapsamını korur. A sanat onayı gerektirir. |
| 06 Design by Discovery | Var olan kayıt ekranı, ayarlar ve devam işlemleri doğrudan yeniden kullanılır. Ayrı kayıt sistemi yok. |
| 07 Contradiction Thinking | Estetik/perf: CSS ve küçük vektör amblem ile ek varlık indirmeden iyileştir. Sadeliği korurken dört gerçek eylemi sun. |
| 08 MDA | Hedef ilk anda sakin ve kontrollü strateji oyunu hissi; seçilebilir eylemler gerçek davranışa bağlanır. Oyuncu hissi test edilmedi. |
| 09 Interesting Decisions | Yeni oyun, devam ve kayıt yükleme farklı işlevler; devam kayıt yokken devre dışı. Menüye göstermelik strateji seçimi ekleme. |
| 10 Design as Communication | Türkçe işlev adları, açık hiyerarşi, simge+metin, ayar paneli açılma durumu ve gerçek sürüm göstergesi. |
| 11 Cognitive-Centered Design | Dört eylem, tek ana vurgu, görünür klavye odağı; işlevsiz kısayol ve gereksiz açıklama yok. |
| 12 Focus | Sancak seçimi içeriği 02, kapsamlı ayarlar 03, müzik 119, ses 122; şimdilik yalnız mevcut ayar bağlantısı. |
| 13 KISS | Yeni yönlendirici, yeni varlık yükleme sistemi veya sahte browser quit yok. Mevcut callback'ler ve sade stil. |
| 14 Thorough | Başlık, simge, 46px hedef, odak, basma tepkisi, boşluk, taşma ve azaltılmış hareket tercihine özen. |
| 15 Premortem | Flash, yanlış Enter, yükleme sırasında dönüş, ses %1 hatası, örtü altındaki kayıt paneli, küçük ekran taşması. Kayıt işlemini start akışı üzerinden aç; gerçek tarayıcı QA şart. |
| 16 Intellectual Integrity | Kod incelendi, görsel beğeni ve runtime sonuç henüz doğrulanmadı. Yeni simgeler geçici tasarım kararı; kullanıcı onaylı nihai sanat değil. |

## Uygulama kaydı / 20 alt başlık
| ID | Karar | Nasıl / dosya |
|---|---|---|
| 01.01 | Değiştir | Tek ana kart, ayrı yeni oyun ekranı; index.html + css. |
| 01.02 | Değiştir | Opak koyu CSS arka plan, eski oyun görüntüsünü ört; dış resim yok. |
| 01.03 | Ekle | Geçici özgün çizgisel kalkan amblemi, dekoratif SVG. |
| 01.04 | Değiştir | Semantik h1, mevcut Cinzel, ölçülü boyut. |
| 01.05 | Değiştir | Dört gerçek eylem, Yeni Oyun birincil. |
| 01.06 | Ekle | Küçük dekoratif simgeler, eylem metni korunur. |
| 01.07 | Koru/iyileştir | Mevcut hover + görünür klavye focus. |
| 01.08 | Ekle | Basma hareketi, disabled tepkisi korunur. |
| 01.09 | Sınırla | Mevcut küçük geçişler; prefers-reduced-motion desteği; ağır animasyon yok. |
| 01.10 | Ertele | 119 ile gerçek müzik kaynağı ve lisans; sahte müzik eklenmez. |
| 01.11 | Ertele | 122 ile mevcut ses sistemine göre; rastgele ses yok. |
| 01.12 | Değiştir | main.js ilk olarak enterMenu; Yeni Oyun enterStart; geri düğmesi. |
| 01.13 | Koru/iyileştir | hasSave kontrolü; devam önce enterStart ile mevcut yükleme durumunu görünür kılar. |
| 01.14 | Ekle | Menüde Kayıt Yükle; enterStart ardından mevcut SaveManager paneli. |
| 01.15 | Değiştir | Türkçe genel ses, aria-expanded, slider değeri yüzde/100. |
| 01.16 | Uygulama | Web normal tarayıcı sekmesini güvenilir kapatamaz; işlevsiz çıkış eklenmez. Unity ayrı. |
| 01.17 | Değiştir | HTML başlangıçta iki katman da gizli; init menüyü açar; start ekranı dönüşte gizlenir. Global Enter yalnız gerçek ana menü görünürken, etkileşimli hedef dışındaysa. |
| 01.18 | Uygulama yok | Sahne/kamera ekleme mevcut web 2D sanat kapsamını aşar. |
| 01.19 | Değiştir | Koyu/altın CSS, ayrıntı ve okunabilirlik; diğer HUD değişmez. |
| 01.20 | Koru | Mevcut buildInfo gerçek sürüm ve tarih; uydurma sürüm yok. |

## İkinci geçiş — kaynak çıktısı üzerinden ilk yeniden değerlendirme
Reflection-in-Action: hazırlanan kaynakta başlangıç ve dönüş ekranı ayrıldı, kayıt yükleme düğmesi mevcut akışa bağlandı. Bu inceleme runtime veya görsel test değildir. Kaynak incelemesinde global Enter'ın odaklı düğmeyi tetiklemeden yakalaması riski görüldü; görünür menü ve etkileşimli hedef guard'ı eklendi. Slider %1 belirsizliği bulundu; UI sınırında normalize edildi. Yükleme sırasında geri dönüş engellendi. Ekran boyutu taşması ve reduced-motion için CSS eklendi.

| Felsefe | İkinci kaynak taraması / karar |
|---|---|
| 01 | Amaç korunuyor; gerçek boot testi açık. |
| 02 | Kayıt paneli düşük z-index nedeniyle menüyü önce kapatmalı; enterStart kullanıldı. Hata/iptal koşulu smoke ile kontrol edilecek. |
| 03 | Dönemsel renkler ve Türkçe metin korundu; nihai stil onayı bekler. |
| 04 | Mevcut akış yeniden kullanıldı; yeni sistem yok. |
| 05 | Alternatif görsel sahne kapsam dışı, şimdilik korunacak. |
| 06 | Mevcut buildInfo, SaveManager, StartScreen korunuyor. |
| 07 | Yeni asset isteği yok; görsel/perf kazanımı ölçülmedi. |
| 08 | Gerçek oyuncu deneyimi gözlenmedi. |
| 09 | Dört eylem işlevsel bağlantıya sahip; gerçek kayıt işlemi doğrulanmalı. |
| 10 | aria-expanded, görünür focus, Türkçe işlevler; okunabilirlik tarayıcıda açık. |
| 11 | Odaklı düğmede global Enter engellenmedi; doğal klavye davranışı korunuyor. |
| 12 | 02/03/119/122 ve Unity kodu değiştirilmedi; yalnız gerekli start geri bağlantısı. |
| 13 | Tek mevcut akış; yeni state makinesi yok. |
| 14 | CSS taşma, focus, basma ve hareket tercihi; görsel inceleme açık. |
| 15 | Boot, kayıt yükleme, devam, ayar, dönüş ve hata yolları test edilmeli. |
| 16 | Gerçek tarayıcı ve CI olmadan DONE değil. |

## Doğrulama / açık işler
- Kaynak değişikliklerinin tek committe kaydı; GitHub Actions Web validation exact SHA kontrolü bekliyor.
- Tarayıcı: ilk açılışta yalnız ana menü; Yeni Oyun -> sancak; Ana Menü dönüşü; kayıt yok/var, yükleme/iptal, devam ve yükleme hatası; %0/%1/%100; Enter odaklı Ayarlar ve Kayıt Yükle üzerinde; dar ekran; oyun içinden dönme. Görsel ekran görüntüsü ve gerçek runtime yoksa açık bırak.
- Eski save/ekonomi/savaş/Unity içeriği değiştirilmedi. Geri alma: uygulama commitini revert et; 136 master kaydı ayrı commit olduğu için korunur.
- İkinci geçiş gerçek sonuç gözleminden sonra tamamlanacak; bu nedenle aşama IN_PROGRESS, sonraki aşama 02 PLANNED.

## İlerleme 2 — gerçek test akışıyla uyum
- İlk uygulama ana dala doğrulandı: 94ab44f2323663546e5cb88459337390afe1bf38.
- İlk SHA için Web validation [46208456113](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46208456113) ve Chromium [46208456069](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46208456069) başladı; gözlem anında in_progress. Yeni commit önceki koşuyu iptal edebilir; PASS değildir.
- Reflection/Premortem: mevcut browser-world-smoke.mjs doğrudan faction kartı beklediği için yeni girişte eski varsayım geçersiz. Testi yeni menüyü bekle, kayıt yokken Continue disabled, Settings üzerinde Enter ile panel açılma ve kapanma, Yeni Oyun -> sancak -> Ana Menü -> Yeni Oyun, iki katman görünürlük ayrımı ve ana menü screenshot'ı ile genişlet. Eski dünya, save/load roundtrip ve hata kontrollerini kaldırma. Test sonucu henüz yok.
- Kullanıcıya açıklanacak sınırlama: sahne/müzik/nihai sanat henüz onaylanmadı; 01'in gerçek ikinci geçişi için tarayıcı ve exact SHA CI sonucu gerekli.

## İlerleme 3 — 2026-11-29 gerçek doğrulama
- Uygulama + genişletilmiş smoke SHA: 73336605324739f417da6255dfc37518e737cdf4; main HEAD bu SHA olarak doğrulandı.
- [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46208535329) completed/success ve [Chromium browser smoke](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46208535345) completed/success; iki koşunun head_sha eşleşti.
- Gerçek sonuç: smoke kodu ilk görünür menü, çakışmayan sancak ekranı, kayıtsız Continue, Settings üzerinde Enter, panel kapanışı, geri dönüş, dünya açılışı ve kayıt roundtrip kontrolü içeriyor. Test başarıyla tamamlandı; screenshot içeriği bu tur gözle incelenmedi. Kayıt yükle butonu, hata yolu, %1 ve dar ekran ayrı gerçek tarayıcı senaryosu henüz yok; bunlar 03/04/128/130 için takip notu. 119/122 müzik ve ses, nihai sanat ve webde çıkış kararı önceki kayıtta olduğu gibi.
- Reflection ve yeniden tarama: mevcut işlevsel çözümün kanıtlı kapsamını koru; test sonucunu estetik/oyuncu beğenisi diye yorumlama. Yeni oyun ekranına geçiş artık gerçek; sonraki 02'de seçim ve başlangıç verileri tutarlılığına odaklan. Yeni kod değişikliği gerektirmeyen 01 düzeltmeleri korunur. 01 kapsamı DONE (kanıtlı çekirdek uygulama; ertelenen konu ve kalan QA yukarıda).
