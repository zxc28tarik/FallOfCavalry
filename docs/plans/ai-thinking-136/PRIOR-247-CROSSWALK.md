# Önceki 247 savaş kararı → 136 ana alan çapraz dizini

30 Kasım 2026. Kaynak sabit SHA c6a277000098d863faa8fb586e2c65b2d091f8f2: [orijinal IMP-14 izlenebilirlik matrisi](https://github.com/zxc28tarik/FallOfCavalry/blob/c6a277000098d863faa8fb586e2c65b2d091f8f2/docs/design/FOC-BATTLE-IMP14-TRACEABILITY.md). MASTER ana alan numaraları ile IMP karar numaraları farklı ad alanlarıdır. Her orijinal ID, işlev, KISS kararı ve uygulama notu kaynakta aynen korunur; aşağıda orijinal ID/işlev/KISS ve kaynak durumunun özet sınıfı vardır. Tam ayrıntı için orijinal satır esas. Eşleme **ilk kapsam taraması**, kesin alt başlık karşılığı veya yeni onay değil. Bir karar birden fazla alanı ilgilendirebilir; 247 satır yeni iş sayısı değildir. Kod karşılığı kısmi/QA açık dahil, DONE değildir. 26 ertelenen kaydı silme. Orijinal belgeyi değiştirme. KISS'in açık kullanıcı kısıtları üstün gelir.

## IMP karar kümelerinin MASTER ile ilk yönlendirmesi

| IMP grup | MASTER ilişkili alanları (aday) | Adet |
|---|---|---:|
| 10 | 74, 55, 54, 59, 77, 101, 06 | 11 |
| 11 | 06, 03, 04, 08, 09, 10, 15, 120 | 10 |
| 12 | 85, 08, 37, 54, 61, 112, 113, 128 | 9 |
| 13 | 09, 10, 59, 06 | 10 |
| 14 | 77, 78, 59, 06, 99, 100 | 14 |
| 15 | 76, 59, 77, 78, 06, 69 | 12 |
| 16 | 06, 77, 63, 73, 78, 80, 16 | 12 |
| 17 | 55, 75, 44, 61, 59, 16 | 8 |
| 18 | 03, 04, 06, 09, 10 | 8 |
| 19 | 06, 59, 55, 57, 58, 60, 63, 71 | 14 |
| 20 | 06, 76, 77, 78, 55, 73, 118 | 14 |
| 21 | 06, 10, 73, 74, 75, 85, 16 | 12 |
| 22 | 06, 08, 04, 09, 03, 52, 120 | 12 |
| 23 | 75, 55, 85, 06, 08, 113, 134 | 12 |
| 24 | 04, 03, 06, 09 | 8 |
| 01 | 72, 85, 54, 16, 71, 75, 106 | 8 |
| 02 | 75, 74, 55, 59, 54 | 9 |
| 03 | 09, 10, 59, 06 | 9 |
| 04 | 77, 06, 78 | 9 |
| 05 | 77, 06, 76, 79, 80, 81, 71 | 10 |
| 06 | 76, 59, 78, 06 | 10 |
| 07 | 77, 09, 06, 78 | 9 |
| 08 | 06, 59, 58, 63, 64, 66, 67, 68, 71, 78 | 10 |
| 09 | 73, 82, 92, 84 | 7 |

## 247 özgün satır

| IMP ID | Kaynak işlev | Kaynak KISS kararı | Kaynak durum sınıfı | MASTER aday alanları |
|---|---|---|---|---|
| 01.01 | Savaşın nedeni ve tarafları — K/Ö | Koru | KOD KARŞILIĞI / QA AÇIK | 72, 85, 54, 16, 71, 75, 106 |
| 01.02 | Savaş hedefi ve bitiş koşulu — Ö/A | Birleştir | KOD KARŞILIĞI / QA AÇIK | 72, 85, 54, 16, 71, 75, 106 |
| 01.03 | Kendi ordusunun mevcudu ve bileşimi — K/M | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 72, 85, 54, 16, 71, 75, 106 |
| 01.04 | Bilinen düşman gücü — Ö/A | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 72, 85, 54, 16, 71, 75, 106 |
| 01.05 | Araziyi keşfetme — Ö | Birleştir | KOD KARŞILIĞI / QA AÇIK | 72, 85, 54, 16, 71, 75, 106 |
| 01.06 | Başlangıçtaki silah ve erzak durumu — K/A | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 72, 85, 54, 16, 71, 75, 106 |
| 01.07 | Çatışmaya girme veya vazgeçme — Ö/A | Koru | KOD KARŞILIĞI / QA AÇIK | 72, 85, 54, 16, 71, 75, 106 |
| 01.08 | Hazır olma ve geçiş — K/M/E | Koru | KOD KARŞILIĞI / QA AÇIK | 72, 85, 54, 16, 71, 75, 106 |
| 02.01 | Sektör sayısı — K/A | Koru | KOD KARŞILIĞI / QA AÇIK | 75, 74, 55, 59, 54 |
| 02.02 | Sektöre grup atama — K/E | Koru | KOD KARŞILIĞI / QA AÇIK | 75, 74, 55, 59, 54 |
| 02.03 | Başlangıç mevzisi — K/Ö | Koru | KOD KARŞILIĞI / QA AÇIK | 75, 74, 55, 59, 54 |
| 02.04 | Başlangıç yönü ve dizilişi — K/Ö | Birleştir | KOD KARŞILIĞI / QA AÇIK | 75, 74, 55, 59, 54 |
| 02.05 | Yedek atama — K/M/E | Koru | KOD KARŞILIĞI / QA AÇIK | 75, 74, 55, 59, 54 |
| 02.06 | Ordu komutanı — K/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 75, 74, 55, 59, 54 |
| 02.07 | Sektör komutanı — K/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 75, 74, 55, 59, 54 |
| 02.08 | Birlik lideri, keşif/rapor ve moral taşıyıcı — K/A | Ertele | ERTELENDİ | 75, 74, 55, 59, 54 |
| 02.09 | Konuşlanmayı değiştirme/geri alma — Ö | Birleştir | KOD KARŞILIĞI / QA AÇIK | 75, 74, 55, 59, 54 |
| 03.01 | Kamera hareketi — M | Koru | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 03.02 | Yakınlaştırma ve döndürme — M | Koru | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 03.03 | Gruba odaklanma — M/Ö | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 03.04 | Tek grup seçme — K/E | Koru | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 03.05 | Birden fazla grup seçme — Ö/E | Koru | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 03.06 | Seçimi temizleme — Ö/M | Koru | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 03.07 | Kontrol grupları — M/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 03.08 | Birlik türüne göre bulma/seçme — Ö | Birleştir | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 03.09 | Düşmanı inceleme ve yanlış seçimi engelleme — Ö/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 04.01 | İlerle — M/E | Koru | KOD KARŞILIĞI / QA AÇIK | 77, 06, 78 |
| 04.02 | Saldır/Odaklan — K/E | Koru | KOD KARŞILIĞI / QA AÇIK | 77, 06, 78 |
| 04.03 | Konumu koru — K/M/E | Koru | KOD KARŞILIĞI / QA AÇIK | 77, 06, 78 |
| 04.04 | Saldırarak ilerle — M/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 77, 06, 78 |
| 04.05 | Geri çekil — K/M/E | Koru | KOD KARŞILIĞI / QA AÇIK | 77, 06, 78 |
| 04.06 | Toplan — M/E | Koru | KOD KARŞILIĞI / QA AÇIK | 77, 06, 78 |
| 04.07 | Taciz et, uzaktan vur — K/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 77, 06, 78 |
| 04.08 | Dur/emri iptal et — Ö | Birleştir | KOD KARŞILIĞI / QA AÇIK | 77, 06, 78 |
| 04.09 | Takip veya destek — Ö/A | Ertele | ERTELENDİ | 77, 06, 78 |
| 05.01 | Mesafeden tut — K/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 77, 06, 76, 79, 80, 81, 71 |
| 05.02 | Yakın savaşa hazırlan — K/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 77, 06, 76, 79, 80, 81, 71 |
| 05.03 | Serbest ateş — K/M/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 77, 06, 76, 79, 80, 81, 71 |
| 05.04 | Ateşi kes — M/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 77, 06, 76, 79, 80, 81, 71 |
| 05.05 | Toplu ateş — Ö/A | Ertele | ERTELENDİ | 77, 06, 76, 79, 80, 81, 71 |
| 05.06 | At-geri çekil — K/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 77, 06, 76, 79, 80, 81, 71 |
| 05.07 | Süvari karşıtı mızrak — K/M/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 77, 06, 76, 79, 80, 81, 71 |
| 05.08 | Süvari hücumu — M/E/Ö | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 77, 06, 76, 79, 80, 81, 71 |
| 05.09 | Hücumdan ayrıl, yeniden toplan — Ö | Birleştir | KOD KARŞILIĞI / QA AÇIK | 77, 06, 76, 79, 80, 81, 71 |
| 05.10 | Özel ekipman kullanımı — K/A | Ertele | ERTELENDİ | 77, 06, 76, 79, 80, 81, 71 |
| 06.01 | Hat — K/M/E | Koru | KOD KARŞILIĞI / QA AÇIK | 76, 59, 78, 06 |
| 06.02 | Kol — K/M/E | Koru | KOD KARŞILIĞI / QA AÇIK | 76, 59, 78, 06 |
| 06.03 | Kama — K/M/E | Koru | KOD KARŞILIĞI / QA AÇIK | 76, 59, 78, 06 |
| 06.04 | Gevşek/Seyrek — K/M/E | Koru | KOD KARŞILIĞI / QA AÇIK | 76, 59, 78, 06 |
| 06.05 | Dağınık/Avcı — K/M/E | Koru | KOD KARŞILIĞI / QA AÇIK | 76, 59, 78, 06 |
| 06.06 | Çember — K/M/E | Koru | KOD KARŞILIĞI / QA AÇIK | 76, 59, 78, 06 |
| 06.07 | Grubun yüzünü çevirme — Ö/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 76, 59, 78, 06 |
| 06.08 | Cephe genişliği ve aralık — Ö/A | Birleştir | KOD KARŞILIĞI / QA AÇIK | 76, 59, 78, 06 |
| 06.09 | Dizilişi hareket boyunca koruma — E | Otomatik | KOD KARŞILIĞI / QA AÇIK | 76, 59, 78, 06 |
| 06.10 | Karma grup/çoklu grup düzeni — K/Ö/E | Otomatik | KOD KARŞILIĞI / QA AÇIK | 76, 59, 78, 06 |
| 07.01 | Sağ tık bağlamsal kontrol — kullanıcı kararı/E | Koru | KOD KARŞILIĞI / QA AÇIK | 77, 09, 06, 78 |
| 07.02 | Zemin hedefi ve rota — Ö/M/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 77, 09, 06, 78 |
| 07.03 | Düşman hedefi — Ö/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 77, 09, 06, 78 |
| 07.04 | Hedef önizleme ve geçerlilik — Ö | Otomatik | KOD KARŞILIĞI / QA AÇIK | 77, 09, 06, 78 |
| 07.05 | İptal ve yanlış komutu düzeltme — Ö | Koru | KOD KARŞILIĞI / QA AÇIK | 77, 09, 06, 78 |
| 07.06 | Emir durumu — Ö/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 77, 09, 06, 78 |
| 07.07 | Emir sırası — Ö/A | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 77, 09, 06, 78 |
| 07.08 | Komut çakışması önceliği — E/Ö | Otomatik | KOD KARŞILIĞI / QA AÇIK | 77, 09, 06, 78 |
| 07.09 | Kısayol ve geri bildirim — M/Ö | Birleştir | KOD KARŞILIĞI / QA AÇIK | 77, 09, 06, 78 |
| 08.01 | Grup kimliği ve mevcut savaşçılar — K/M/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 59, 58, 63, 64, 66, 67, 68, 71, 78 |
| 08.02 | Sağlık ve kayıp durumu — K/M | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 59, 58, 63, 64, 66, 67, 68, 71, 78 |
| 08.03 | Moral — K/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 59, 58, 63, 64, 66, 67, 68, 71, 78 |
| 08.04 | Sarsılma, kaçma, bozgun — K/E/A | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 59, 58, 63, 64, 66, 67, 68, 71, 78 |
| 08.05 | Silah ve aktif ekipman — K/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 59, 58, 63, 64, 66, 67, 68, 71, 78 |
| 08.06 | Menzil ve görüş hattı — M/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 59, 58, 63, 64, 66, 67, 68, 71, 78 |
| 08.07 | Mühimmat ve doldurma — K/A/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 59, 58, 63, 64, 66, 67, 68, 71, 78 |
| 08.08 | Zırh ve karşılaşma uyumu — K/M/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 59, 58, 63, 64, 66, 67, 68, 71, 78 |
| 08.09 | Hız, yorgunluk ve hücum hazırlığı — M/Ö/A | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 59, 58, 63, 64, 66, 67, 68, 71, 78 |
| 08.10 | Sıkışma, diziliş bozulması ve yeniden oluşma — M/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 59, 58, 63, 64, 66, 67, 68, 71, 78 |
| 09.01 | Yükseklik — M/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 73, 82, 92, 84 |
| 09.02 | Yol, açık alan, engebe — M/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 73, 82, 92, 84 |
| 09.03 | Orman ve görüş — Ö/A | Birleştir | KOD KARŞILIĞI / QA AÇIK | 73, 82, 92, 84 |
| 09.04 | Nehir, köprü, geçit — Ö/A | Birleştir | KOD KARŞILIĞI / QA AÇIK | 73, 82, 92, 84 |
| 09.05 | Harita sınırı ve güvenli çıkış — Ö/E | Otomatik | KOD KARŞILIĞI / QA AÇIK | 73, 82, 92, 84 |
| 09.06 | Birlikler arası fiziksel engel — M/E | Otomatik | KOD KARŞILIĞI / QA AÇIK | 73, 82, 92, 84 |
| 09.07 | Kuşatma ve özel savaş hedefleri — Ö/A | Ertele | ERTELENDİ | 73, 82, 92, 84 |
| 10.01 | Aktif sektör seçme/değiştirme — K/M/E | Koru | KOD KARŞILIĞI / QA AÇIK | 74, 55, 54, 59, 77, 101, 06 |
| 10.02 | Diğer sektörlerin simülasyonu — K/E | Otomatik | KOD KARŞILIĞI / QA AÇIK | 74, 55, 54, 59, 77, 101, 06 |
| 10.03 | Sektör raporu — K/Ö/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 74, 55, 54, 59, 77, 101, 06 |
| 10.04 | Haberci ve emir gecikmesi — K/A/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 74, 55, 54, 59, 77, 101, 06 |
| 10.05 | Komutanın yetkisi ve görevleri — K/A/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 74, 55, 54, 59, 77, 101, 06 |
| 10.06 | Komutan kaybı — K/A/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 74, 55, 54, 59, 77, 101, 06 |
| 10.07 | Yedeklerin otomatik tamamlaması — M/E | Otomatik | KOD KARŞILIĞI / QA AÇIK | 74, 55, 54, 59, 77, 101, 06 |
| 10.08 | Taktik yedekleri savaşa sokma — Ö/A | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 74, 55, 54, 59, 77, 101, 06 |
| 10.09 | Sektörler arası kuvvet aktarımı — Ö/A | Ertele | ERTELENDİ | 74, 55, 54, 59, 77, 101, 06 |
| 10.10 | Genel strateji — Ö/A | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 74, 55, 54, 59, 77, 101, 06 |
| 10.11 | Stratejiden çıkma ve manuel müdahale — Ö/A | Birleştir | KOD KARŞILIĞI / QA AÇIK | 74, 55, 54, 59, 77, 101, 06 |
| 11.01 | Mini harita/alan yönelimi — M/Ö | Koru | KOD KARŞILIĞI / QA AÇIK | 06, 03, 04, 08, 09, 10, 15, 120 |
| 11.02 | Önemli olay bildirimi — Ö/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 03, 04, 08, 09, 10, 15, 120 |
| 11.03 | Seçili grup açıklaması — Ö/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 03, 04, 08, 09, 10, 15, 120 |
| 11.04 | Duraklat/devam — M/E | Koru | KOD KARŞILIĞI / QA AÇIK | 06, 03, 04, 08, 09, 10, 15, 120 |
| 11.05 | Savaş hızı — Ö/A | Ertele | ERTELENDİ | 06, 03, 04, 08, 09, 10, 15, 120 |
| 11.06 | Ayarlar ve kontrol yardımı — M/Ö | Koru | KOD KARŞILIĞI / QA AÇIK | 06, 03, 04, 08, 09, 10, 15, 120 |
| 11.07 | İlk kullanım öğretimi — Ö | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 03, 04, 08, 09, 10, 15, 120 |
| 11.08 | Ses, renk ve metin erişilebilirliği — Ö | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 03, 04, 08, 09, 10, 15, 120 |
| 11.09 | Savaştan ayrılma/yeniden başlatma — M/Ö/A | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 03, 04, 08, 09, 10, 15, 120 |
| 11.10 | Gerçek veri ve açıklama — E/Ö | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 03, 04, 08, 09, 10, 15, 120 |
| 12.01 | Zafer/yenilgi/çekilme ve sebep — K/M/E | Koru | KOD KARŞILIĞI / QA AÇIK | 85, 08, 37, 54, 61, 112, 113, 128 |
| 12.02 | Sektörlere göre sonuç — K/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 85, 08, 37, 54, 61, 112, 113, 128 |
| 12.03 | Kayıp, sağ kalan, yaralı — K/E | Koru | KOD KARŞILIĞI / QA AÇIK | 85, 08, 37, 54, 61, 112, 113, 128 |
| 12.04 | Esirler ve kaderi — K/A/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 85, 08, 37, 54, 61, 112, 113, 128 |
| 12.05 | Karakter sonucu ve komuta boşluğu — K/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 85, 08, 37, 54, 61, 112, 113, 128 |
| 12.06 | Ganimet, altın ve mal — K/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 85, 08, 37, 54, 61, 112, 113, 128 |
| 12.07 | Nam, deneyim ve savaş skoru — K/E | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 85, 08, 37, 54, 61, 112, 113, 128 |
| 12.08 | Savaş sonrası ordu durumu — K/Ö/E | Birleştir | KOD KARŞILIĞI / QA AÇIK | 85, 08, 37, 54, 61, 112, 113, 128 |
| 12.09 | Kampanyaya dönüş ve kayıt — K/Ö/E | Koru | KOD KARŞILIĞI / QA AÇIK | 85, 08, 37, 54, 61, 112, 113, 128 |
| 13.01 | Tüm orduyu seç | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 13.02 | Önceki/sonraki grup | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 13.03 | Karma seçimde türler arası geçiş | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 13.04 | Görünür aynı tür grupları seç | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 13.05 | Emirsiz birlikleri bul | Birleştir | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 13.06 | Hızlı kamera kaydırma | Birleştir | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 13.07 | Kamera yönünü sıfırla | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 13.08 | Taktik genel görünüm | Birleştir | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 13.09 | Kamera noktası kaydet | Ertele | ERTELENDİ | 09, 10, 59, 06 |
| 13.10 | Son olaya odaklan | Birleştir | KOD KARŞILIĞI / QA AÇIK | 09, 10, 59, 06 |
| 14.01 | Yürü/koş | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 77, 78, 59, 06, 99, 100 |
| 14.02 | Düzenli yaklaş / doğrudan hücum | Birleştir | KOD KARŞILIĞI / QA AÇIK | 77, 78, 59, 06, 99, 100 |
| 14.03 | Takibi kes | Birleştir | KOD KARŞILIĞI / QA AÇIK | 77, 78, 59, 06, 99, 100 |
| 14.04 | Sınırlı karşılık | Birleştir | KOD KARŞILIĞI / QA AÇIK | 77, 78, 59, 06, 99, 100 |
| 14.05 | Agresif takip | Birleştir | KOD KARŞILIĞI / QA AÇIK | 77, 78, 59, 06, 99, 100 |
| 14.06 | Kontrollü geri adım | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 77, 78, 59, 06, 99, 100 |
| 14.07 | İleri baskı | Ertele | ERTELENDİ | 77, 78, 59, 06, 99, 100 |
| 14.08 | Menzilli tehdide karşı korun | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 77, 78, 59, 06, 99, 100 |
| 14.09 | Dengeli davranış | Birleştir | KOD KARŞILIĞI / QA AÇIK | 77, 78, 59, 06, 99, 100 |
| 14.10 | Devriye | Ertele | ERTELENDİ | 77, 78, 59, 06, 99, 100 |
| 14.11 | Alanı koru | Birleştir | KOD KARŞILIĞI / QA AÇIK | 77, 78, 59, 06, 99, 100 |
| 14.12 | Bölgeye ateş | Ertele | ERTELENDİ | 77, 78, 59, 06, 99, 100 |
| 14.13 | Birliği savaştan çıkar | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 77, 78, 59, 06, 99, 100 |
| 14.14 | At in/bin | Ertele | ERTELENDİ | 77, 78, 59, 06, 99, 100 |
| 15.01 | Çoklu grup dizilişini kilitle | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 76, 59, 77, 78, 06, 69 |
| 15.02 | Geçici komuta grubu oluştur/çöz | Birleştir | KOD KARŞILIĞI / QA AÇIK | 76, 59, 77, 78, 06, 69 |
| 15.03 | Fareyle cephe çiz | Birleştir | KOD KARŞILIĞI / QA AÇIK | 76, 59, 77, 78, 06, 69 |
| 15.04 | Saf sayısını ayarla | Birleştir | KOD KARŞILIĞI / QA AÇIK | 76, 59, 77, 78, 06, 69 |
| 15.05 | Kısa ileri/geri adım | Birleştir | KOD KARŞILIĞI / QA AÇIK | 76, 59, 77, 78, 06, 69 |
| 15.06 | Küçük açılı dönüş | Birleştir | KOD KARŞILIĞI / QA AÇIK | 76, 59, 77, 78, 06, 69 |
| 15.07 | Kare diziliş | Ertele | ERTELENDİ | 76, 59, 77, 78, 06, 69 |
| 15.08 | Kalkan duvarı | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 76, 59, 77, 78, 06, 69 |
| 15.09 | Avcı alt grubu ayır/geri birleştir | Ertele | ERTELENDİ | 76, 59, 77, 78, 06, 69 |
| 15.10 | Eksilen safları tamamla | Birleştir | KOD KARŞILIĞI / QA AÇIK | 76, 59, 77, 78, 06, 69 |
| 15.11 | Üst komuta grubu oluştur | Ertele | ERTELENDİ | 76, 59, 77, 78, 06, 69 |
| 15.12 | Savunma hattı çiz | Ertele | ERTELENDİ | 76, 59, 77, 78, 06, 69 |
| 16.01 | Mevcut emirleri geçici göster | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 77, 63, 73, 78, 80, 16 |
| 16.02 | Görüş hattını konumdan ölç | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 77, 63, 73, 78, 80, 16 |
| 16.03 | Etkili ateş alanı | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 77, 63, 73, 78, 80, 16 |
| 16.04 | Emir kuyruğunu incele/tek adımı sil | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 77, 63, 73, 78, 80, 16 |
| 16.05 | Yorgunluk nedeni ve dinlenme | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 77, 63, 73, 78, 80, 16 |
| 16.06 | Etkinlik değişimi nedenleri | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 77, 63, 73, 78, 80, 16 |
| 16.07 | Ateş edememe nedeni | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 77, 63, 73, 78, 80, 16 |
| 16.08 | Kanat/arka tehdit uyarısı | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 77, 63, 73, 78, 80, 16 |
| 16.09 | Birlik karşılaştırması | Ertele | ERTELENDİ | 06, 77, 63, 73, 78, 80, 16 |
| 16.10 | Son bilinen düşman konumu | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 77, 63, 73, 78, 80, 16 |
| 16.11 | Saha engeli ve korunma bilgisi | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 77, 63, 73, 78, 80, 16 |
| 16.12 | Tahmini varış | Ertele | ERTELENDİ | 06, 77, 63, 73, 78, 80, 16 |
| 17.01 | Yetkiye göre komuta devral | Birleştir | KOD KARŞILIĞI / QA AÇIK | 55, 75, 44, 61, 59, 16 |
| 17.02 | Birlik komutanına görev devret | Ertele | ERTELENDİ | 55, 75, 44, 61, 59, 16 |
| 17.03 | Keşif görevi | Ertele | ERTELENDİ | 55, 75, 44, 61, 59, 16 |
| 17.04 | Saha ikmalini koru/yenile | Ertele | ERTELENDİ | 55, 75, 44, 61, 59, 16 |
| 17.05 | Komuta taşıyıcısının durumu | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 55, 75, 44, 61, 59, 16 |
| 17.06 | Birlikleri rol bazında dağıt | Birleştir | KOD KARŞILIĞI / QA AÇIK | 55, 75, 44, 61, 59, 16 |
| 17.07 | Konuşlanmayı sıfırla | Birleştir | KOD KARŞILIĞI / QA AÇIK | 55, 75, 44, 61, 59, 16 |
| 17.08 | Hazır grup yerleşimi şablonu | Ertele | ERTELENDİ | 55, 75, 44, 61, 59, 16 |
| 18.01 | Taktik duraklatmada emir hazırla | Ertele | ERTELENDİ | 03, 04, 06, 09, 10 |
| 18.02 | Tuşları yeniden ata | Birleştir | KOD KARŞILIĞI / QA AÇIK | 03, 04, 06, 09, 10 |
| 18.03 | Arayüzü geçici gizle | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 03, 04, 06, 09, 10 |
| 18.04 | Mini haritayı aç/kapat ve ölçekle | Birleştir | KOD KARŞILIĞI / QA AÇIK | 03, 04, 06, 09, 10 |
| 18.05 | Klavye ile menü gezinme | Otomatik | KOD KARŞILIĞI / QA AÇIK | 03, 04, 06, 09, 10 |
| 18.06 | Geçersiz komut nedeni/alternatif | Otomatik | KOD KARŞILIĞI / QA AÇIK | 03, 04, 06, 09, 10 |
| 18.07 | Bağlamsal yardım | Birleştir | KOD KARŞILIĞI / QA AÇIK | 03, 04, 06, 09, 10 |
| 18.08 | Kamera giriş ayarları | Birleştir | KOD KARŞILIĞI / QA AÇIK | 03, 04, 06, 09, 10 |
| 19.01 | Birlik ayrıntı incelemesi | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 59, 55, 57, 58, 60, 63, 71 |
| 19.02 | Komutan adı, rütbesi ve portresi | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 59, 55, 57, 58, 60, 63, 71 |
| 19.03 | Birliğin üst organizasyonu | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 59, 55, 57, 58, 60, 63, 71 |
| 19.04 | Birlik deneyimi ve kıdemi | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 59, 55, 57, 58, 60, 63, 71 |
| 19.05 | Verilen ve alınan kayıplar | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 59, 55, 57, 58, 60, 63, 71 |
| 19.06 | Moral değişiminin yönü | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 59, 55, 57, 58, 60, 63, 71 |
| 19.07 | Doldurma ilerlemesi ve hazır silahlar | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 59, 55, 57, 58, 60, 63, 71 |
| 19.08 | Mevcut arazi koruması | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 59, 55, 57, 58, 60, 63, 71 |
| 19.09 | Saldırı ve savunma özellikleri | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 59, 55, 57, 58, 60, 63, 71 |
| 19.10 | Temel özellik ve anlık etkinlik ayrımı | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 59, 55, 57, 58, 60, 63, 71 |
| 19.11 | Birlik kartı/listesi alternatif erişimi | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 59, 55, 57, 58, 60, 63, 71 |
| 19.12 | Birliklerin kategori ve sektör filtreleri | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 59, 55, 57, 58, 60, 63, 71 |
| 19.13 | Birlik durum metni | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 59, 55, 57, 58, 60, 63, 71 |
| 19.14 | Çoklu seçimin ortak ve farklı özellikleri | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 59, 55, 57, 58, 60, 63, 71 |
| 20.01 | Seçili grubun zemin sınırı | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 76, 77, 78, 55, 73, 118 |
| 20.02 | Hedefin geçici zemin sınırı | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 76, 77, 78, 55, 73, 118 |
| 20.03 | Varışta oluşacak dizilişin hayalet önizlemesi | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 76, 77, 78, 55, 73, 118 |
| 20.04 | Hareket yolu ile doğrudan hedef çizgisi ayrımı | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 76, 77, 78, 55, 73, 118 |
| 20.05 | Yön ve cephe oku | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 76, 77, 78, 55, 73, 118 |
| 20.06 | Ateş yayı ve menzil katmanı | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 76, 77, 78, 55, 73, 118 |
| 20.07 | Komutan etki alanı | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 76, 77, 78, 55, 73, 118 |
| 20.08 | Engel arkasında seçili birliği görme | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 76, 77, 78, 55, 73, 118 |
| 20.09 | Bitki örtüsünü geçici gizleme | Ertele | ERTELENDİ | 06, 76, 77, 78, 55, 73, 118 |
| 20.10 | Sinematik görünüm | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 76, 77, 78, 55, 73, 118 |
| 20.11 | Geçici katman seçenekleri | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 76, 77, 78, 55, 73, 118 |
| 20.12 | Hedefleme sırasında fare işaretçisi değişimi | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 76, 77, 78, 55, 73, 118 |
| 20.13 | Akıllı hedef bilgisi | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 76, 77, 78, 55, 73, 118 |
| 20.14 | Kritik durumun görsel vurgusu | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 76, 77, 78, 55, 73, 118 |
| 21.01 | Kamera görüş alanı ve yönü | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 10, 73, 74, 75, 85, 16 |
| 21.02 | Harita ölçeği ve yakınlaştırma | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 10, 73, 74, 75, 85, 16 |
| 21.03 | Taktik haritaya geçiş ve geri dönüş | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 10, 73, 74, 75, 85, 16 |
| 21.04 | Haritada arazi türlerini ayırt etme | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 10, 73, 74, 75, 85, 16 |
| 21.05 | Hedef noktası durumları | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 10, 73, 74, 75, 85, 16 |
| 21.06 | Zafer/beraberlik koşullarını inceleme | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 10, 73, 74, 75, 85, 16 |
| 21.07 | Hedefin kalan süresi | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 10, 73, 74, 75, 85, 16 |
| 21.08 | Hedef konumuna odaklanma | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 10, 73, 74, 75, 85, 16 |
| 21.09 | Takviye giriş alanı ve geliş durumu | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 10, 73, 74, 75, 85, 16 |
| 21.10 | Sektör haritası ve rapor güncelliği | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 10, 73, 74, 75, 85, 16 |
| 21.11 | Mevzi hakkında bağlamsal açıklama | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 10, 73, 74, 75, 85, 16 |
| 21.12 | Görüş dışı ve bilinmeyen alan ayrımı | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 10, 73, 74, 75, 85, 16 |
| 22.01 | Savaş olayları geçmişi | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 06, 08, 04, 09, 03, 52, 120 |
| 22.02 | Olayın kaynağına gitme | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 08, 04, 09, 03, 52, 120 |
| 22.03 | Bildirim türü ve önem derecesi | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 08, 04, 09, 03, 52, 120 |
| 22.04 | Tekrarlanan olayları birleştirme | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 08, 04, 09, 03, 52, 120 |
| 22.05 | Bildirim ayarları | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 08, 04, 09, 03, 52, 120 |
| 22.06 | Emir kabulü ve başarısızlık sesi | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 08, 04, 09, 03, 52, 120 |
| 22.07 | İşlev açıklaması ve kısayol | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 08, 04, 09, 03, 52, 120 |
| 22.08 | Danışman ve yardım seçenekleri | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 08, 04, 09, 03, 52, 120 |
| 22.09 | Bilgi kaynağı ve güven düzeyi | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 08, 04, 09, 03, 52, 120 |
| 22.10 | İzin verilmeyen eylemin koşulları | Birleştir | KOD KARŞILIĞI / QA AÇIK | 06, 08, 04, 09, 03, 52, 120 |
| 22.11 | Duraklatılmış durum ve bekleyen emirler | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 08, 04, 09, 03, 52, 120 |
| 22.12 | Zaman kontrolü durumunun anlaşılması | Otomatik | KOD KARŞILIĞI / QA AÇIK | 06, 08, 04, 09, 03, 52, 120 |
| 23.01 | Konuşlanma alanı sınırı | Otomatik | KOD KARŞILIĞI / QA AÇIK | 75, 55, 85, 06, 08, 113, 134 |
| 23.02 | Atanmamış birlik ve rol kontrolü | Otomatik | KOD KARŞILIĞI / QA AÇIK | 75, 55, 85, 06, 08, 113, 134 |
| 23.03 | Donanıma göre birlik dağıtım filtresi | Birleştir | KOD KARŞILIĞI / QA AÇIK | 75, 55, 85, 06, 08, 113, 134 |
| 23.04 | Dağıtım oranı ve mevcut kapasite | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 75, 55, 85, 06, 08, 113, 134 |
| 23.05 | Komutan atamasının uygunluk gerekçesi | Otomatik | KOD KARŞILIĞI / QA AÇIK | 75, 55, 85, 06, 08, 113, 134 |
| 23.06 | Hazırlık ekipmanı yerleştirme | Ertele | ERTELENDİ | 75, 55, 85, 06, 08, 113, 134 |
| 23.07 | Sonuç özeti ve ayrıntı ayrımı | Birleştir | KOD KARŞILIĞI / QA AÇIK | 75, 55, 85, 06, 08, 113, 134 |
| 23.08 | Birlik bazında savaş raporu | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 75, 55, 85, 06, 08, 113, 134 |
| 23.09 | Savaş hedeflerinin sonuç dökümü | Birleştir | KOD KARŞILIĞI / QA AÇIK | 75, 55, 85, 06, 08, 113, 134 |
| 23.10 | Savaş başlangıç ve bitiş kaydı | Bağlamsal | KOD KARŞILIĞI / QA AÇIK | 75, 55, 85, 06, 08, 113, 134 |
| 23.11 | Kampanyaya geçiş öncesi sonuç doğrulama | Otomatik | KOD KARŞILIĞI / QA AÇIK | 75, 55, 85, 06, 08, 113, 134 |
| 23.12 | Özel savaş türüne özel bilgi yüzeyi | Ertele | ERTELENDİ | 75, 55, 85, 06, 08, 113, 134 |
| 24.01 | Arayüz ölçeği ve metin okunabilirliği | Birleştir | KOD KARŞILIĞI / QA AÇIK | 04, 03, 06, 09 |
| 24.02 | Bağlamsal bilgiyi açma/kapatma | Birleştir | KOD KARŞILIĞI / QA AÇIK | 04, 03, 06, 09 |
| 24.03 | Seçim ve menü odağı | Otomatik | KOD KARŞILIĞI / QA AÇIK | 04, 03, 06, 09 |
| 24.04 | Menünün ekran dışında kalmaması | Otomatik | KOD KARŞILIĞI / QA AÇIK | 04, 03, 06, 09 |
| 24.05 | Fare üzerinde bekleme ve açık açıklama alternatifi | Birleştir | KOD KARŞILIĞI / QA AÇIK | 04, 03, 06, 09 |
| 24.06 | Renk dışı durum işareti | Otomatik | KOD KARŞILIĞI / QA AÇIK | 04, 03, 06, 09 |
| 24.07 | Kısayol çakışması ve değişiklik bildirimi | Otomatik | KOD KARŞILIĞI / QA AÇIK | 04, 03, 06, 09 |
| 24.08 | Geri dönüş ve menü kapatma davranışı | Otomatik | KOD KARŞILIĞI / QA AÇIK | 04, 03, 06, 09 |
