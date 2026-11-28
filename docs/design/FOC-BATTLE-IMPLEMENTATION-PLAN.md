# Fall of Cavalry — KISS uygulama planı (IMP-01–15)
28 Kasım 2026. Ana envanter 247 kayıt, aşama 2 ve KISS karar taslakları korunur. Kullanıcı devam etti. Görsel konseptlerin çelişen unsurları (kalıcı sayaçlar, birlik üstü simgeler/çubuklar, büyük sürekli konsol) kabul edilmez. Asker/at modelleri, animasyon ve malzeme geliştirmeleri dondurulmuştur. Çalışma dalı codex/foc-mesh12-face-anatomy-20261127; main'e otomatik merge yok. Her adımda ilgili davranış ve regresyon testleri, commit ve gerçek sonuç kaydı. Başarısız/bekleyen test tamam sayılmaz.

| ID | İş | Doğrulama kapısı |
|---|---|---|
| IMP-01 | Eski HUD ile yeni canlı HUD altyapısını ayır | Sayaç yok, tek canlı durum yazıcısı, buton çift dispatch yok, geçiş ve geçici konsol |
| IMP-02 | Grup seçimi ve çoklu seçim | GroupId, yaşayan/yetkili, sektör, kutu/ekle/çıkar, kontrol grubu |
| IMP-03 | Emir motoru | Hareket/ateş/target/plan ayrımı, gerçek kabul, iptal, güvenli çekilme, seçilen rakip |
| IMP-04 | Diziliş motoru | Tek slot hesabı, farklı gerçek geometri, hareket ve at/piyade aralığı |
| IMP-05 | Sağ tık menüsü | Yalnız Emirler/Dizilişler, uygun seçim, geçici eski konsol kaldırılır |
| IMP-06 | Hedefleme ve zemin | Gerçek hedef, önizleme, iptal, geçersiz gerekçe, geçici işaret |
| IMP-07 | Birlik/arazi bilgisi | Gerçek kaynak, karışık/bilinmeyen durum, isteğe bağlı |
| IMP-08 | Harita | Aç/kapat, geniş görünüm, kamera/keşif, yanlış emir yok |
| IMP-09 | Sektör/strateji | Gerçek yetki, rapor yaşı, manuel öncelik, ortak zaman; açık mekanik kuralları |
| IMP-10 | Bildirim | Gerçek olay, önem, tekrar birleştirme, geçmiş, ses/metin |
| IMP-11 | Hazırlık | Atama, yerleşim, yedek/komutan, hazır kontrolü |
| IMP-12 | Sonuç | Gerçek tüm sektörler, tek sonuç işlemi, kampanya bağlantısı |
| IMP-13 | Kontrol ve ayarlar | Kısayol çakışması, erişilebilirlik, pause, yardım |
| IMP-14 | KISS uygunluğu | 247 ID'nin durum ve sunum izlenebilirliği, reddedilmiş UI geri gelmez |
| IMP-15 | Genel test | Chrome/WebGL, mekanik regresyon, FPS/performans, gerçek oynanış ve kullanıcı değerlendirmesi |

## IMP-01 — ilk kod ve test kaydı
- HTML commit ee16784adaebc1437be34d9ed0d15b6781f6e2b8; önceki blob b09c4ab2d758a15712fb878054c5728030bf7b67, yeni 99e9033c9d5fccc6363040b946a5cadafde3a8c8.
- Kalıcı üst dost/düşman toplam sayaçları ve süre/status şeridi kaldırıldı; küçük duraklatma, geçici Emir kontrolleri, vitrin, geliştirici erişimi. Geçici konsol canlı savaşta varsayılan kapalı; yeni sağ tık menüsü IMP-05'e kadar eski 8+6 düğme erişilebilir. Canlı birim kartı rozeti gizli; render edilen fiziksel sancaklar/model değişmedi. Mini harita henüz değişmedi.
- FOCBattleHUD gerçek canlı motor durumunu salt okunur projekte eder; mevcut eski asker seçimi sözleşmesini kullanır (otoriter grup seçimi IMP-02). Boş seçimde sahte 150/150 ve 300 yok, 14 düğme devre dışı. Karma emir/diziliş karışık, gerçek kabul edilen değer. Eski önizleme yazıcısı ve düğme listener'ları canlı modda erken çıkar; önizleme davranışı korunur. Savaş giriş/dönüş/sonuç ve pause HUD durumları bağlandı. Savaş/slot/AI/model hesapları değiştirilmedi.
- Test script dfb8d377120473107d3f6ce4bbd09a3606f93667; CI 47460d0bf84ca15b875c6e2f68579b9acf67c5ba. Gerçek tarayıcı sonucu henüz doğrulanmadı. IMP-01 kodu kayıtlı; test kapısı açık. Sonraki adım test sonuçlarını değerlendir, gerekiyorsa düzelt, ardından IMP-02.

## IMP-02 — grup seçimi
- IMP-01 browser CI 46166054236 başarılı. IMP-02: gerçek UnitGroup.id, aktif sektör ve yaşayan/yedekte olmayan dost askerler; render kimlikleri yalnız görünür seçim için. Tık tek grup, Shift+tık toggle, kutu grup seçer, Shift+kutu union, boş tık temizler. Kontrol grupları 1–9 grup ID saklar; sektör/yeni savaş/menü reset. Geçici grup zemin sınırı, asker/at modeli değişmez. HUD ve mevcut canlı hareket/emir/diziliş işlemleri aynı seçim kaynağını okur. Emir/diziliş algoritması IMP-03/04 kapsamındadır. Test kapısı: CI sonucu görülmeden tamamlandı sayılmaz.


### IMP-02 doğrulama — kapalı
Chrome genişletilmiş grup seçimi 46171936889 başarılı; önceki model, performans ve WebGL regresyonları başarılı; bağımsız 14/14 seçim testi başarılı.

### IMP-03 — emir motoru, uygulama (doğrulama açık)
Canlı emir dispatch, hedef bekleme/iptal, sektör ve seçim doğrulama, gerçek rakip grup takibi, hareket ve ateş politikasını ayırma, geri çekilme yönü ve sınırları, varış temizliği. A kamera ile çakıştığı için saldırı B; sonraki IMP-05/06 menü ve hedef sunumuna kadar geçici sağ tık hedefleme. Diziliş geometrisi IMP-04 kapsamı. Chrome ve regresyon testleri tamamlanmadan kapatılmaz.


### IMP-03 doğrulama — kapalı
Son Chrome/HUD 46172429283, WebGL 46172429331, sabit mesh 46172429318, 300 asker performans 46172429352 başarılı; bağımsız 22/22.

### IMP-04 — diziliş motoru (doğrulama açık)
Tek çalışma zamanı slot hesabı: canlı, ön izleme, AI; altı geometrik diziliş, farklı piyade/at aralığı, doğru dönüş ve merkezleme. Çoklu grup hedefinde ayrı bloklar, tam şekli koruyarak alan içine kaydırma veya reddetme. Mevcut harekette hedef merkezini koruma; saldırı/geri çekilmede şekil tercihi sonraki intikale ertelenir. İlk yerleşim mevcut sahne tasarımı bozulmasın diye korunur. F1–F6 canlı motor. Testler tamamlanmadan kapatılmaz.


### IMP-04 doğrulama — kapalı
Chrome 46173887708, WebGL 46173887657, performans 46173887577, mesh 46173887694 başarılı; bağımsız 35/35.

### IMP-05 — sağ tık menüsü (doğrulama açık)
Eski konsol ve açma düğmesi DOM'dan kaldırıldı. Seçili yetkili birliğe sağ tık: yalnız Emirler/Dizilişler, ayrı alt menüler; aktif gerçek durum, klavye erişimi, ESC/dış tık/yeniden başlama/seçim değişiminde kapanma, ekran kenarlarına uyum. Hedef isteyen emir menüyü kapatır ve IMP-03 hedefleme moduna geçer; sağ tık bu modda hedefi onaylar. Radar sağ tık artık kendiliğinden hareket başlatmaz; kapsamlı radar IMP-08, hedef sunumu IMP-06, birlik bilgisi IMP-07. Mobil dokunmatik menü bu aşamada eklenmedi. Model/animasyon/malzeme korunur.


### IMP-05 doğrulama — kapalı
Chrome 46174555597, WebGL 46174555589, performans 46174555674, mesh 46174555560 başarılı; bağımsız 14/14.

### IMP-06 — hedefleme (doğrulama açık)
Saf hedef doğrulaması, gerçek slot planı ile aynı kabul yolu, canlı düşman screen-space seçim, geçici hedef ön izlemesi, geçersiz hedef nedeni, ESC/sol tık iptali, seçim/sektör/menü temizliği; hedef yokken emir dispatch yok. Zemin mevcut yatay hareket düzlemi ve sektör sınırı üzerinden; engebeli görsel arazi için gerçek mesh raycast ve engel navigasyonu henüz yok. Kalıcı ikon/çubuk yok; hedefleme dışında canvas gizli. Testler tamamlanmadan kapatılmaz.


### IMP-06 doğrulama — kapalı
Chrome 46175371049, WebGL 46175371104, performans 46175371118, mesh 46175371075 başarılı.

### IMP-07–14 toplu uygulama — doğrulama açık
IMP-07 gerçek dost grup/donanım/sağlık/emir ve kamera merkezi zemin hızı; IMP-08 isteğe bağlı dost haritası, kamera yönü, genişlet ve sadece kamera tıklaması; IMP-09 ortak simülasyon zamanı, görünmeyen sektör FX/ses kapısı, gerçek dost raporları, savunma/ilerleme planı ve manuel grup önceliği; IMP-10 gerçek emir/kayıp/plan olay geçmişi, birleştirme, kritik bildirim; IMP-11 üç sabit sektör arasında gerçek grup ataması, konum/yön/diziliş, ayrı taktik yedek, hazır doğrulama; IMP-12 tüm sektörlerin sonuçları, eşzamanlı eşik beraberliği, çekilme ve tek sonuç, kampanya bağlantısının olmadığı açık; IMP-13 ses/bildirim/metin boyutu ve yardım, kısayollar. IMP-14 ayrı izlenebilirlik matrisi: açık ve koşullu mekaniklere sahte tamamlanma verilmez. Mevcut üç sektör korunur, karakter komutası, görüş/keşif, erzak, moral, transfer, kampanya ve yeniden tuş ataması eksik; bu aşamalar tam kapanış değildir. Varsayılan yerleşim korunur; değişiklikte alan sınırı kontrolü var, grup çakışma doğrulaması ayrı açık. Aktif/pasif savaş performansı ve gerçek tarayıcı doğrulaması şart.

İkinci geçiş düzeltmeleri: pasif sektörler görsel/ses üretmez; gizli canlı yedek sayısı korunur, manuel emirler plan değişiminde korunur, olay tekrarları araya farklı olay girse de birleştirilir, yeni yerleşimde dost gruplar çakışma kontrolü, aktif savaşta veri reset kapatıldı. Tarayıcı QA genişletildi.

### IMP-07–14 ilk birleşik doğrulama
Chrome 46178478203, WebGL 46178478210, performans 46178478226, mesh 46178478183 başarılı; bağımsız 17/17. Kısmi kalan kapsam kapatılmadı.
### IMP-13 ve IMP-07 devamı
Gerçek yeniden tuş ataması, çakışma engeli, kalıcı yerel ayarlar, dinamik menü kısayolları; kamera hassasiyeti, tüm aktif dost gruplar/önceki-sonraki/odak, pause kısayolu. Bilgi listesi tür ve sektör filtreleri, gerçek silah temel hasar/aralık ve saldırı bekleme durumu; mühimmat uydurulmaz. A–J notları gereği yeni onaysız moral/ikmal/komuta/keşif kuralı eklenmedi. Bağımsız 7 tuş eşleme testi başarılı; Chrome yeni testleri bekleniyor.
