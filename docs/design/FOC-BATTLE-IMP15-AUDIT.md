# IMP-15 — Genel oynanış ve bütünlük denetimi / statik geçiş
28 Kasım 2026. İncelenen sabit commit: 7d09f1be7798be608d4f09e9947a825288a67b89. HTML blob 86fe35c70ceb85b17eafd844707558264c599858 (21.327 satır). Bu kayıt bir tamamlanma onayı değildir.
## Kapsam ve koruma
Main, Unity, dondurulmuş asker/at modelleri, animasyon ve malzemeler değiştirilmedi. Kalıcı sayaç, birlik üstü simge/çubuk, büyük alt panel geri getirilmez. Yeni mekanik eklenmedi. AI THINKING CORE: mevcut değerleri koru, gerçek veri ile çıkarımı ayır, ilk bulguyu ikinci gerçek oyun geçişinde doğrula.
## Doğrulanan geçmiş kanıt
GitHub Actions işleri doğrudan kontrol edildi: HUD 46178478203, WebGL 46178478210, instance-buffer 46178478226, fixed mesh 46178478183: tamamlandı/success. Bunlar önceki birleşik paketin kanıtı; son commit için yeniden çalıştırılmış sonuç değildir. Planın son 7 tuş eşleme testi geçmiş kayıttır. Son commit için birleşik status boş; PR workflow sorgusu boş; push workflow'ların tamamı bu sorguda görünmez. Yeni test sonucuna ulaşılamadı.
247 matris satırı: 105 kod karşılığı (kısmi/QA açık dahil), 116 açık/koşullu, 26 ertelenmiş. Bunlar özellik başarı puanı değildir.
## Kaynak kod bulguları (sabit HTML satırları)
| ID | Öncelik | Kanıt ve beklenen etki | Durum |
|---|---|---|---|
| QA15-01 | Yüksek | 19456–19487, 19679–19686, 19815: düşman menzilli AI grup merkezinde sabit 20 m durma eşiği kullanıyor. Tabanca 10, karabina 16 m; bu iki silah gerçek sektör 1 ve 2 gruplarında var (3792–3817). Formasyon/karşı taraf hareketi fark yaratabilir; durağan hedefe karşı ateş menziline girmeden durma riski. | Kod uyumsuzluğu doğrulandı; doğal maç testi açık. |
| QA15-02 | Kritik aday | 18574, 19368, 19378–19384, 19663, 19764–19771, 19901–19904: tüm ordunun en az bir grubunun sahada olması yeterli, bir sektörde yalnız taktik yedek kalabilir; AI sahada hedef yokken geri dönüyor. Sonuç eşiği bütün sektörlerde yaşayan yedekler dahil toplam <=10. Sektörler arası transfer yok. Birbirine erişemeyen canlı taraflar savaşı kilitleyebilir. | Kod yolu mevcut; tekrarlanabilir senaryo/test açık; yeni sonuç kuralı kullanıcı tasarımıyla uyumlu seçilmeli. |
| QA15-03 | Yüksek aday | 19699–19707 ve 19609–19629: AI slot hedefleri ve yumuşak ayrışma sınır kontrolü uygulamıyor; oyuncu hedefleri sınırdan geçiyor (18799–18806). Kenar konumlarında saha dışına itme/erişim sorunu riski. | Kodda sınır kontrolü yok; gerçek konum testi açık. |
| QA15-04 | Orta | 18849–18882: geri çekilme/toplanma planı reddedilmeden önce markManual ve pendingOrder temizliği gerçekleşiyor. Geçersiz emir otomasyon durumunu yan etkiyle değiştirebilir. | İşlem sırası doğrulandı; ret senaryosu testi açık. |
| QA15-05 | Orta | 19444–19453 ve 18501–18503: birleştirilen olayın zamanı güncelleniyor ama dizi sırası değişmiyor; olay paneli ters eklenme sırasına göre son 40'ı alıyor. Tekrarlanan güncel kritik olay eski konumda kalabilir. | Kaynak davranışı doğrulandı; UI testi açık. |
| QA15-06 | Orta aday | 19778–19780 ve 19877–19878: dost tarafı önce hasar uyguluyor, aynı adımda ölen düşman karşılık veremiyor. Aynı koşulda taraf değişimiyle sonuç farkı ihtimali. | Sıra doğrulandı; etkisi ölçülmedi, simülasyon kuralı değişikliği otomatik yapılmamalı. |
## Test kapsamı boşlukları
Mevcut scripts/qa-foc-imp01-hud.mjs iyi bir davranış regresyonu, fakat çoğu kontrol pause altında doğrudan motor metotlarıyla yapılıyor. Sonuç testi finishBattle('withdraw') çağırıyor; doğal zafer/yenilgi veya kilitlenmeyen savaş kanıtı değil. Tuş değişimi testi yeniden yükleyip kalıcılık kontrolü yapmıyor. Instance-buffer testi uzun gerçek oynanış FPS ölçümü değil.
## İkinci geçiş / kabul kapısı
1. Sabit commit için gerçek Chrome/WebGL ve mevcut regresyonlar.
2. Hazırlık, gerçek fare/klavye seçimi, altı diziliş, sekiz emir, sektör değişimi ve gerçek bitiş: normal üç sektör; ayrıca tüm yedek, boş sektör, rakibin ulaşamadığı durum ve yedek çıkarma senaryoları. Sonuç tek sefer ve toplam mevcudun tutarlılığı.
3. Aynı koşullarda iki tarafın doğal karşılaşmasını ve menzile giriş/ateş davranışını gözlemle; canlı/yedek ayrımı; sınır dışı hedef; reddedilen emir yan etkisi; olay kronolojisi. Testleri sentetik metot çağrısı dışında gerçek oyun girdisiyle de çalıştır.
4. Her sektör için 300 asker kapasite senaryosu, uzun gerçek Chrome oyun süresinde FPS/frametime ortanca, p95, en kötü anlar, sahne geçişi, aktif/pasif maliyet, konsol hatası. Donanım/renderer ve süre kaydı. Önceki model ve animasyon QA ile regresyonu kontrol et. Oyuncu deneyimi insan testi olmadan kesin ilan edilmez.
5. Tuşları değiştirip yeniden yükle, kamera odağı, ayar paneli ve tuş çakışması; KISS kurallarını ve görünür bilgiyi doğrula. Gerekli yerel düzeltmelerden sonra yeniden ölç.
## Durum
İlk statik denetim tamamlandı. Güncel gerçek tarayıcı ve uzun maç/perf testleri bu oturumda çalıştırılamadı (yerel ağ/klon yok; GitHub bağlantısı yalnız kaynak ve önceki işlere erişim verdi). IMP-15 AÇIK. Bu commit yalnız denetim kaydıdır; oyun kodunda değişiklik yapılmadı.
## IMP-15 devamı — KISS açık kararları / ilk uygulama
- Kod commit `1962ca66f1a6623ceb0980d006c3924226e85440`: 13.06 Shift ile kamera hareketi 1,75 kat (yalnız canlı savaş); 13.07 ayarlarda kamera yön/eğim sıfırlama, konum ve zoom korunur. QA15-04 emir planı kabul edilmeden manuel durum/bekleyen emir değişmez; QA15-05 birleşen olay zaman sırasının sonuna taşınır. Dondurulmuş model, malzeme, animasyon, main ve Unity değiştirilmedi.
- Bağımsız 7 davranış kontrolü ve tüm inline JS sözdizimi derleme kontrolü başarılı; gerçek Chrome/WebGL oynanışı bu turda çalıştırılmadı. Kamera yönü ve olay sırası için tarayıcı regresyon senaryoları `ce5c7a15b4a5a1f01598d43fab785fe2d67805ba` commitinde güncellendi; yeni test sonucu doğrulanmadı.
- Matris `c27eb9931eb00f36efcc662226842d4c7bc3d58e`: 107 kod karşılığı (QA açık dahil), 114 açık/koşullu, 26 ertelenmiş. 114 maddenin tamamı zorunlu yeni mekanik değildir. QA15-01/02/03/06 ve diğer eksikler açık. IMP-15 kapatılmadı.
