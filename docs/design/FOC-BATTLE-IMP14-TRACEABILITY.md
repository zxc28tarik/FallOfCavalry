# IMP-14 — 247 karar izlenebilirlik matrisi

Kaynak: ana envanter ve KISS 3.1/3.2. Uygulama eşlemesi yalnız kod kapsamına işaret eder; tamamlanmış doğrulama değildir. Açık olanlar özellikle korunur. KISS kararları aynen aktarılır; uygulamada karşılığı bulunamayanlar açık, ertelenenler ertelenmiş. Kalıcı sayaç, birlik üstü ikon ve büyük emir konsolu geri getirilmez.

| ID | İşlev | KISS kararı | Uygulama karşılığı / durum |
|---|---|---|---|
| 01.01 | Savaşın nedeni ve tarafları — K/Ö | Koru | Kod karşılığı (kısmi/QA açık): 11: gerçek test tarafları ve bağımsız karşılaşma bağlamı; kampanya nedeni yok |
| 01.02 | Savaş hedefi ve bitiş koşulu — Ö/A | Birleştir | Kod karşılığı (kısmi/QA açık): 12: gerçek toplam eşik |
| 01.03 | Kendi ordusunun mevcudu ve bileşimi — K/M | Bağlamsal | Kod karşılığı (kısmi/QA açık): 11: gerçek dost grup listesi |
| 01.04 | Bilinen düşman gücü — Ö/A | Bağlamsal | Kod karşılığı (kısmi/QA açık): 11: bilinmiyor, keşif yok |
| 01.05 | Araziyi keşfetme — Ö | Birleştir | Kod karşılığı (kısmi/QA açık): 08/11: mevcut taktik harita hazırlıkta sektör ve taslak dost konumlarıyla çalışır; keşif/3D inceleme ayrı |
| 01.06 | Başlangıçtaki silah ve erzak durumu — K/A | Bağlamsal | Kod karşılığı (kısmi/QA açık): 11: gerçek başlangıç silah listesi; erzak ve mühimmat miktarı açık |
| 01.07 | Çatışmaya girme veya vazgeçme — Ö/A | Koru | Kod karşılığı (kısmi/QA açık): 11: hazırlıktan onaylı vazgeçme, savaşı başlatmaz ve hazırlığa dönüş; kampanya sonucu yok |
| 01.08 | Hazır olma ve geçiş — K/M/E | Koru | Kod karşılığı (kısmi/QA açık): 11: hazır kontrolü |
| 02.01 | Sektör sayısı — K/A | Koru | Kod karşılığı (kısmi/QA açık): 11: sabit üç sektör açıklaması; değişken sektör sayısı açık |
| 02.02 | Sektöre grup atama — K/E | Koru | Kod karşılığı (kısmi/QA açık): 11: sektör atama |
| 02.03 | Başlangıç mevzisi — K/Ö | Koru | Kod karşılığı (kısmi/QA açık): 11: X/Z yerleşimi |
| 02.04 | Başlangıç yönü ve dizilişi — K/Ö | Birleştir | Kod karşılığı (kısmi/QA açık): 11: yön/diziliş |
| 02.05 | Yedek atama — K/M/E | Koru | Kod karşılığı (kısmi/QA açık): 11: taktik yedek ayrımı |
| 02.06 | Ordu komutanı — K/E | Birleştir | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Gerçek saha askeri kimliğiyle hazırlık ve savaş içi ordu taşıyıcısı; kampanya CharacterId açık |
| 02.07 | Sektör komutanı — K/E | Birleştir | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Gerçek saha askeriyle hazırlık ve savaş içi sektör ataması; kampanya CharacterId açık |
| 02.08 | Birlik lideri, keşif/rapor ve moral taşıyıcı — K/A | Ertele | Ertelendi — Özel rol atamaları; gerçek rol ve yetki kararı bekler. |
| 02.09 | Konuşlanmayı değiştirme/geri alma — Ö | Birleştir | Kod karşılığı (kısmi/QA açık): 11: sıfırlama |
| 03.01 | Kamera hareketi — M | Koru | Kod karşılığı (kısmi/QA açık): mevcut kamera |
| 03.02 | Yakınlaştırma ve döndürme — M | Koru | Kod karşılığı (kısmi/QA açık): mevcut kamera |
| 03.03 | Gruba odaklanma — M/Ö | Bağlamsal | Kod karşılığı (kısmi/QA açık): 07/13: seçili grup merkezi odak |
| 03.04 | Tek grup seçme — K/E | Koru | Kod karşılığı (kısmi/QA açık): 02: grup seçimi |
| 03.05 | Birden fazla grup seçme — Ö/E | Koru | Kod karşılığı (kısmi/QA açık): 02: çoklu seçim |
| 03.06 | Seçimi temizleme — Ö/M | Koru | Kod karşılığı (kısmi/QA açık): 02/06: seçim/iptal |
| 03.07 | Kontrol grupları — M/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): 02: kontrol grupları |
| 03.08 | Birlik türüne göre bulma/seçme — Ö | Birleştir | Kod karşılığı (kısmi/QA açık): 07: tür filtresi ve seçme |
| 03.09 | Düşmanı inceleme ve yanlış seçimi engelleme — Ö/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): 02/07: ekran izdüşümüyle tıklanan rakip türü/donanımı, dost emir seçimine katılmaz; örtülme testi açık |
| 04.01 | İlerle — M/E | Koru | Kod karşılığı (kısmi/QA açık): 03/04/06: hareket |
| 04.02 | Saldır/Odaklan — K/E | Koru | Kod karşılığı (kısmi/QA açık): 03/06: gerçek hedef |
| 04.03 | Konumu koru — K/M/E | Koru | Kod karşılığı (kısmi/QA açık): 03: tut |
| 04.04 | Saldırarak ilerle — M/E | Birleştir | Kod karşılığı (kısmi/QA açık): 03: saldırarak ilerle |
| 04.05 | Geri çekil — K/M/E | Koru | Kod karşılığı (kısmi/QA açık): 03: geri çekil; güvenli rota eksik |
| 04.06 | Toplan — M/E | Koru | Kod karşılığı (kısmi/QA açık): 03/04: toplan |
| 04.07 | Taciz et, uzaktan vur — K/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): 03: yalnız menzilli grupta taciz, hedefe göre yaklaşma ve uzaklaşma |
| 04.08 | Dur/emri iptal et — Ö | Birleştir | Kod karşılığı (kısmi/QA açık): 03: tut ile iptal |
| 04.09 | Takip veya destek — Ö/A | Ertele | Ertelendi — Dost takip/destek; gerçek takip mekanizması onayı bekler. |
| 05.01 | Mesafeden tut — K/E | Birleştir | Kod karşılığı (kısmi/QA açık): 03: taciz ile gerçek menzil bandını koruma |
| 05.02 | Yakın savaşa hazırlan — K/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Yakın silahlı grupta konum koru ve ilk yakın saldırı hazırlık bonusu; silah değişimi yok |
| 05.03 | Serbest ateş — K/M/E | Birleştir | Kod karşılığı (kısmi/QA açık): 03: ateş politikası |
| 05.04 | Ateşi kes — M/E | Birleştir | Kod karşılığı (kısmi/QA açık): 03: ateş politikası |
| 05.05 | Toplu ateş — Ö/A | Ertele | Ertelendi — Toplu ateş; gerçek salvo/doldurma mekanizması bekler. |
| 05.06 | At-geri çekil — K/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): 03: yalnız atlı menzilli için at ve geri çekil davranışı; mevcut dost donanımında uygun grup yok, QA açık |
| 05.07 | Süvari karşıtı mızrak — K/M/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): 03: gerçek mızraklı piyade ile süvariye karşı hazırlık, mevcut karşı hasar sistemi |
| 05.08 | Süvari hücumu — M/E/Ö | Bağlamsal | Kod karşılığı (kısmi/QA açık): 03: atlı yakın dövüşe özel hücum yaklaşımı; doğal denge QA açık |
| 05.09 | Hücumdan ayrıl, yeniden toplan — Ö | Birleştir | Kod karşılığı (kısmi/QA açık): 03: saldırıyı iptal edip yeniden toplanma, otomatik çekilme+toplanma sırası açık |
| 05.10 | Özel ekipman kullanımı — K/A | Ertele | Ertelendi — Özel ekipman; mekanik ve arketip bazında sonra. |
| 06.01 | Hat — K/M/E | Koru | Kod karşılığı (kısmi/QA açık): 04: hat |
| 06.02 | Kol — K/M/E | Koru | Kod karşılığı (kısmi/QA açık): 04: kol |
| 06.03 | Kama — K/M/E | Koru | Kod karşılığı (kısmi/QA açık): 04: kama |
| 06.04 | Gevşek/Seyrek — K/M/E | Koru | Kod karşılığı (kısmi/QA açık): 04: gevşek |
| 06.05 | Dağınık/Avcı — K/M/E | Koru | Kod karşılığı (kısmi/QA açık): 04: dağınık |
| 06.06 | Çember — K/M/E | Koru | Kod karşılığı (kısmi/QA açık): 04: çember |
| 06.07 | Grubun yüzünü çevirme — Ö/E | Birleştir | Kod karşılığı (kısmi/QA açık): 04/06: yön belirleme, ortak hedef önizlemesi; grup merkezleri veya mevcut hedef merkezleri korunur |
| 06.08 | Cephe genişliği ve aralık — Ö/A | Birleştir | Kod karşılığı (kısmi/QA açık): 04/07: diziliş aralığı ve hat saf ayarı, sınır doğrulama; sürüklemeli cephe açık |
| 06.09 | Dizilişi hareket boyunca koruma — E | Otomatik | Kod karşılığı (kısmi/QA açık): 04: düz hareket/toplanmada ortak varış temposu; savaş temasında tam düzen garantisi yok |
| 06.10 | Karma grup/çoklu grup düzeni — K/Ö/E | Otomatik | Kod karşılığı (kısmi/QA açık): 04: ayrı bloklar |
| 07.01 | Sağ tık bağlamsal kontrol — kullanıcı kararı/E | Koru | Kod karşılığı (kısmi/QA açık): 05: iki kategori |
| 07.02 | Zemin hedefi ve rota — Ö/M/E | Birleştir | Kod karşılığı (kısmi/QA açık): 06: zemin hedefi, rota eksik |
| 07.03 | Düşman hedefi — Ö/E | Birleştir | Kod karşılığı (kısmi/QA açık): 06: hedef |
| 07.04 | Hedef önizleme ve geçerlilik — Ö | Otomatik | Kod karşılığı (kısmi/QA açık): 06: gerçek slot |
| 07.05 | İptal ve yanlış komutu düzeltme — Ö | Koru | Kod karşılığı (kısmi/QA açık): 06: iptal |
| 07.06 | Emir durumu — Ö/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): 07: emir bilgisi |
| 07.07 | Emir sırası — Ö/A | Bağlamsal | Kod karşılığı (kısmi/QA açık): 03/07: tek gruba en fazla 8 hareket hedefi, gerçek sırayla yürütme; diğer emir türleri açık |
| 07.08 | Komut çakışması önceliği — E/Ö | Otomatik | Kod karşılığı (kısmi/QA açık): 03/04/09: diziliş değişimi manuel öncelik alır, ateş ve hareket ayrı, saldırı/çekilmede yön değişimi reddedilir; tüm çakışmalar QA açık |
| 07.09 | Kısayol ve geri bildirim — M/Ö | Birleştir | Kod karşılığı (kısmi/QA açık): 13: güncel atama kaynağından menü ipucu ve açık yardım |
| 08.01 | Grup kimliği ve mevcut savaşçılar — K/M/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): 07: gerçek mevcut |
| 08.02 | Sağlık ve kayıp durumu — K/M | Bağlamsal | Kod karşılığı (kısmi/QA açık): 07: sağlık ve kayıp |
| 08.03 | Moral — K/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Kayıp, yorgunluk, temas ve lider desteğiyle grup morali |
| 08.04 | Sarsılma, kaçma, bozgun — K/E/A | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Sarsılma ve bozgun eşiği; sınırdan kaçış, yeniden katılma yok |
| 08.05 | Silah ve aktif ekipman — K/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): 07: silah |
| 08.06 | Menzil ve görüş hattı — M/E | Birleştir | Kod karşılığı (kısmi/QA açık): 07: menzil; görüş eksik |
| 08.07 | Mühimmat ve doldurma — K/A/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): 07: gerçek saldırı bekleme süresi ilerleme yüzdesi; mühimmat stok sistemi yok |
| 08.08 | Zırh ve karşılaşma uyumu — K/M/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): 07: zırh listesi |
| 08.09 | Hız, yorgunluk ve hücum hazırlığı — M/Ö/A | Bağlamsal | Kod karşılığı (kısmi/QA açık): 07: anlık hareket/hücum durumu ve motorla aynı hız hesabı; yorgunluk açık |
| 08.10 | Sıkışma, diziliş bozulması ve yeniden oluşma — M/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): 04: gerçek konuma göre yumuşak ayrışma, çakışan nokta ve sınır koruması; düzen bozulma raporu açık |
| 09.01 | Yükseklik — M/E | Birleştir | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Render ve simülasyon aynı yükseklik kaynağı; yükselti hasar etkisi |
| 09.02 | Yol, açık alan, engebe — M/E | Birleştir | Kod karşılığı (kısmi/QA açık): 07: hareket çarpanı |
| 09.03 | Orman ve görüş — Ö/A | Birleştir | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: İsteğe bağlı gerçek ağaç geometrisi, gövde çarpışması, görüş engeli ve orman hareketi |
| 09.04 | Nehir, köprü, geçit — Ö/A | Birleştir | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: İsteğe bağlı nehir ve gerçek köprü geçidi; geçilemez su ve köprüye yönelme |
| 09.05 | Harita sınırı ve güvenli çıkış — Ö/E | Otomatik | Kod karşılığı (kısmi/QA açık): 06: sınır |
| 09.06 | Birlikler arası fiziksel engel — M/E | Otomatik | Kod karşılığı (kısmi/QA açık): 04: uzamsal komşu ayrışması ve sektör sınırı; sert çarpışma/engel rotası açık |
| 09.07 | Kuşatma ve özel savaş hedefleri — Ö/A | Ertele | Ertelendi — Özel savaş türü; kapsamı onaylanmadan yeni arayüz yok. |
| 10.01 | Aktif sektör seçme/değiştirme — K/M/E | Koru | Kod karşılığı (kısmi/QA açık): 09: sektör geçişi |
| 10.02 | Diğer sektörlerin simülasyonu — K/E | Otomatik | Kod karşılığı (kısmi/QA açık): 09: ortak zaman |
| 10.03 | Sektör raporu — K/Ö/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): 09: dost raporu |
| 10.04 | Haberci ve emir gecikmesi — K/A/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Uzak sektör emri savaş saatine göre gecikmeli ve alıcı kaybında başarısız; fiziksel haberci yok |
| 10.05 | Komutanın yetkisi ve görevleri — K/A/E | Birleştir | Kod karşılığı (kısmi/QA açık): 09: mevcut oyuncu/otomatik sektör planı yetki ve görev ayrımı; karakter komutanı yok |
| 10.06 | Komutan kaybı — K/A/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Saha komuta taşıyıcısı kaybı/çekilmesiyle komuta boşluğu ve uzak emir ret/iptali |
| 10.07 | Yedeklerin otomatik tamamlaması — M/E | Otomatik | Kod karşılığı (kısmi/QA açık): 09: kapasite yedeği |
| 10.08 | Taktik yedekleri savaşa sokma — Ö/A | Bağlamsal | Kod karşılığı (kısmi/QA açık): 09: kendi sektörü yedek çıkarma |
| 10.09 | Sektörler arası kuvvet aktarımı — Ö/A | Ertele | Ertelendi — Sektörler arası transfer; hareket/zaman/yetki mekanizması bekler. |
| 10.10 | Genel strateji — Ö/A | Bağlamsal | Kod karşılığı (kısmi/QA açık): 09: savunma/ilerleme |
| 10.11 | Stratejiden çıkma ve manuel müdahale — Ö/A | Birleştir | Kod karşılığı (kısmi/QA açık): 09: manuel öncelik |
| 11.01 | Mini harita/alan yönelimi — M/Ö | Koru | Kod karşılığı (kısmi/QA açık): 08: isteğe bağlı harita |
| 11.02 | Önemli olay bildirimi — Ö/E | Birleştir | Kod karşılığı (kısmi/QA açık): 10: olay |
| 11.03 | Seçili grup açıklaması — Ö/E | Birleştir | Kod karşılığı (kısmi/QA açık): 07: seçili grup tür/sektör/emir/diziliş |
| 11.04 | Duraklat/devam — M/E | Koru | Kod karşılığı (kısmi/QA açık): 13: pause |
| 11.05 | Savaş hızı — Ö/A | Ertele | Ertelendi — Hız seçimi; ortak zaman ve mekanik doğrulanana kadar. |
| 11.06 | Ayarlar ve kontrol yardımı — M/Ö | Koru | Kod karşılığı (kısmi/QA açık): 13: yardım |
| 11.07 | İlk kullanım öğretimi — Ö | Bağlamsal | Kod karşılığı (kısmi/QA açık): 13: isteğe bağlı kısa savaş rehberi; ilk kullanım otomasyonu açık |
| 11.08 | Ses, renk ve metin erişilebilirliği — Ö | Birleştir | Kod karşılığı (kısmi/QA açık): 13: ses/metin |
| 11.09 | Savaştan ayrılma/yeniden başlatma — M/Ö/A | Bağlamsal | Kod karşılığı (kısmi/QA açık): 12: çekilme/yeniden başlat |
| 11.10 | Gerçek veri ve açıklama — E/Ö | Otomatik | Kod karşılığı (kısmi/QA açık): 07–12: gerçek veri, bilinmeyen açık |
| 12.01 | Zafer/yenilgi/çekilme ve sebep — K/M/E | Koru | Kod karşılığı (kısmi/QA açık): 12: sonuç |
| 12.02 | Sektörlere göre sonuç — K/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): 12: sektör dökümü |
| 12.03 | Kayıp, sağ kalan, yaralı — K/E | Koru | Kod karşılığı (kısmi/QA açık): 12: kayıp/kalan; yaralı ayrımı yok |
| 12.04 | Esirler ve kaderi — K/A/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Sahada izole bozgun askerinin esir düşmesi; gerçek esir listesi ve tut/serbest bırak kararı; kampanya fidye/takas/hapis açık |
| 12.05 | Karakter sonucu ve komuta boşluğu — K/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Saha komuta taşıyıcısı durum kaydı; kampanya karakter sonucu açık |
| 12.06 | Ganimet, altın ve mal — K/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Kontrol edilen sahada ölü düşmanın gerçek silah/zırh kaydı; yerel tekil sonuç envanteri, kampanya hazinesi/altın aktarımı açık |
| 12.07 | Nam, deneyim ve savaş skoru — K/E | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Gerçek isabet ve etkisiz bırakmaya bağlı savaş katkısı; kampanya namı/deneyimi açık |
| 12.08 | Savaş sonrası ordu durumu — K/Ö/E | Birleştir | Kod karşılığı (kısmi/QA açık): 12: kalan ordu |
| 12.09 | Kampanyaya dönüş ve kayıt — K/Ö/E | Koru | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Benzersiz savaş ID ve gerçek sonuç JSON dışa aktarımı; kampanya tüketicisi açık |
| 13.01 | Tüm orduyu seç | Bağlamsal | Kod karşılığı (kısmi/QA açık): 13: aktif yetkili sektör tüm seçim |
| 13.02 | Önceki/sonraki grup | Bağlamsal | Kod karşılığı (kısmi/QA açık): 13: önceki/sonraki grup |
| 13.03 | Karma seçimde türler arası geçiş | Bağlamsal | Kod karşılığı (kısmi/QA açık): 07: karma seçimde tür filtresi, bütün grup korunur |
| 13.04 | Görünür aynı tür grupları seç | Bağlamsal | Kod karşılığı (kısmi/QA açık): 07: aktif sektör, ekran izdüşümü içindeki aynı tür dost gruplar; örtülme testi yok |
| 13.05 | Emirsiz birlikleri bul | Birleştir | Kod karşılığı (kısmi/QA açık): 07: henüz açık hareket/savunma emri almamış gruplar filtresi; açık savunma emri emirsiz sayılmaz |
| 13.06 | Hızlı kamera kaydırma | Birleştir | Kod karşılığı (kısmi/QA açık): 13: Shift + kamera hareketi 1,75 kat |
| 13.07 | Kamera yönünü sıfırla | Bağlamsal | Kod karşılığı (kısmi/QA açık): 13: ayarlarda yön/eğim sıfırlama, konum ve zoom korunur |
| 13.08 | Taktik genel görünüm | Birleştir | Kod karşılığı (kısmi/QA açık): 08: geniş harita |
| 13.09 | Kamera noktası kaydet | Ertele | Ertelendi — Kamera konumu kaydetme; sektör ve grup odak yeterliliği test edilir. |
| 13.10 | Son olaya odaklan | Birleştir | Kod karşılığı (kısmi/QA açık): 10: olay odak |
| 14.01 | Yürü/koş | Bağlamsal | Kod karşılığı (kısmi/QA açık): 03/07: normal, yürüyüş ve koşu tempo çarpanı; yorgunluk modeli yok |
| 14.02 | Düzenli yaklaş / doğrudan hücum | Birleştir | Kod karşılığı (kısmi/QA açık): 03: düzenli yaklaşmada ortak tempo ve şok hücumu kapalı, süvari hücumu farklı; temas dizilişi QA açık |
| 14.03 | Takibi kes | Birleştir | Kod karşılığı (kısmi/QA açık): 03/07: takibi kes ve konumu koru, hareket ve takip hedefi iptal |
| 14.04 | Sınırlı karşılık | Birleştir | Kod karşılığı (kısmi/QA açık): 03/07: 4 m sınırında takip, hedef uzaklaşınca geri dön |
| 14.05 | Agresif takip | Birleştir | Kod karşılığı (kısmi/QA açık): 03/07: isteğe bağlı 12 m sınırlı agresif takip |
| 14.06 | Kontrollü geri adım | Bağlamsal | Kod karşılığı (kısmi/QA açık): 03: 2 m cepheyi koruyan yarım hızlı geri adım; ayrı geri yürüme animasyonu yok |
| 14.07 | İleri baskı | Ertele | Ertelendi — İleri baskı; hat teması fiziği doğrulanmadan ekleme. |
| 14.08 | Menzilli tehdide karşı korun | Bağlamsal | Kod karşılığı (kısmi/QA açık): 03: gerçek kalkan donanımına bağlı sabit cephe koruması ve yönlü hasar azaltımı; doğal denge açık |
| 14.09 | Dengeli davranış | Birleştir | Kod karşılığı (kısmi/QA açık): 03/07: dengeli varsayılan takip yok, özel duruş sıfırlanır |
| 14.10 | Devriye | Ertele | Ertelendi — Devriye; iki noktalı görev ihtiyacı ve motoru sonra. |
| 14.11 | Alanı koru | Birleştir | Kod karşılığı (kısmi/QA açık): 03/07: 8 m hareket sınırı ile alan koruma; ayrı hedef bölgeleri açık |
| 14.12 | Bölgeye ateş | Ertele | Ertelendi — Bölgeye ateş; gerçek alan atışı ve ekipman kararı bekler. |
| 14.13 | Birliği savaştan çıkar | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Sınır yönünde fiziksel çekilme; sağ kalanlar tekrar yedek olmaz |
| 14.14 | At in/bin | Ertele | Ertelendi — Attan in/bin; gerçek at ve kimlik yönetimi bekler. |
| 15.01 | Çoklu grup dizilişini kilitle | Bağlamsal | Kod karşılığı (kısmi/QA açık): 04/07: seçili çoklu grup düzenini kilitle/çöz, göreli hedef konumları korunur ve düz hareket ortak tempo |
| 15.02 | Geçici komuta grubu oluştur/çöz | Birleştir | Kod karşılığı (kısmi/QA açık): 02/07: mevcut kontrol grubu sistemi içinde kaydet/seç/çöz, asker ve grup kimliği korunur |
| 15.03 | Fareyle cephe çiz | Birleştir | Kod karşılığı (kısmi/QA açık): 04/06: tek hat grubunda sağ fare sürükleme ile cephe/yön/saf, gerçek hedef önizlemesi |
| 15.04 | Saf sayısını ayarla | Birleştir | Kod karşılığı (kısmi/QA açık): 04/07: hat dizilişinde 1–4 saf ayarı |
| 15.05 | Kısa ileri/geri adım | Birleştir | Kod karşılığı (kısmi/QA açık): 03/07: cephe yönünde 2 m ileri/geri kısa hareket, sınır denetimi |
| 15.06 | Küçük açılı dönüş | Birleştir | Kod karşılığı (kısmi/QA açık): 04/06: ortak yön belirleme aracı ile küçük açı dahil serbest dönüş |
| 15.07 | Kare diziliş | Ertele | Ertelendi — Kare; çemberle mekanik farkı ve tarihsel uygunluk kanıtlanana kadar. |
| 15.08 | Kalkan duvarı | Bağlamsal | Kod karşılığı (kısmi/QA açık): 03/04: yalnız kalkanlı piyadede iki saflı düzen ve sabit cephe koruması; mevcut dost kadrosunda uygun piyade yok, görsel animasyon açık |
| 15.09 | Avcı alt grubu ayır/geri birleştir | Ertele | Ertelendi — Avcı ayır/birleştir; kalıcı kimlik/organizasyon kararı bekler. |
| 15.10 | Eksilen safları tamamla | Birleştir | Kod karşılığı (kısmi/QA açık): 04/09: aynı gruptaki kapasite yedeğini boş yerle sınırlı kat ve safı yeniden oluştur; taktik yedek değişmez |
| 15.11 | Üst komuta grubu oluştur | Ertele | Ertelendi — Üst komuta grubu; gerçek organizasyon/kimlik yetkisi bekler. |
| 15.12 | Savunma hattı çiz | Ertele | Ertelendi — Çoklu savunma hattı; ortak grup planlama ve slot motoru doğrulanınca. |
| 16.01 | Mevcut emirleri geçici göster | Bağlamsal | Kod karşılığı (kısmi/QA açık): 08: isteğe bağlı haritada aktif hedef doğrultuları |
| 16.02 | Görüş hattını konumdan ölç | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Mevcut gerçek yükseklik örnekleminden seçili konum görüş hattı ve menzilli saldırı kontrolü |
| 16.03 | Etkili ateş alanı | Birleştir | Kod karşılığı (kısmi/QA açık): 08: temel silah menzili katmanı; etkili görüş/engel alanı açık |
| 16.04 | Emir kuyruğunu incele/tek adımı sil | Birleştir | Kod karşılığı (kısmi/QA açık): 07: gerçek bekleyen hareket hedefleri listesi ve tek adım silme |
| 16.05 | Yorgunluk nedeni ve dinlenme | Birleştir | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Hareket/çatışma/hücum ve dinlenme yorgunluğu; hız ve saldırı etkisi |
| 16.06 | Etkinlik değişimi nedenleri | Birleştir | Kod karşılığı (kısmi/QA açık): 07: gerçek arazi/tempo/hücum/mızrak/kalkan/geri adım nedenleri |
| 16.07 | Ateş edememe nedeni | Otomatik | Kod karşılığı (kısmi/QA açık): 07: gerçek ateş politikası, intikal, hedef, menzil, bekleme süresi |
| 16.08 | Kanat/arka tehdit uyarısı | Bağlamsal | Kod karşılığı (kısmi/QA açık): 10/13: gerçek kanat/arka isabeti uyarısı, grup başına 8 sn sınırlama |
| 16.09 | Birlik karşılaştırması | Ertele | Ertelendi — Ayrı karşılaştırma ekranı; temel bilgi yetersiz kalırsa değerlendir. |
| 16.10 | Son bilinen düşman konumu | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Saha gözlem mesafesi ve yükseklik görüşünden son konum ile kayıt yaşı |
| 16.11 | Saha engeli ve korunma bilgisi | Birleştir | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Geçilemez nehir/ağaç gövdesi, yönlü kısmi arazi koruması ve harita/konum açıklaması |
| 16.12 | Tahmini varış | Ertele | Ertelendi — Varış tahmini; rota/hız hesabı doğrulanmadan sayı yok. |
| 17.01 | Yetkiye göre komuta devral | Birleştir | Kod karşılığı (kısmi/QA açık): 09: seçili dost grupları gerçek manuel öncelikle devral; karakter yetkisi açık |
| 17.02 | Birlik komutanına görev devret | Ertele | Ertelendi — Komutana görev devri; yetki ve otomasyon kuralı bekler. |
| 17.03 | Keşif görevi | Ertele | Ertelendi — Keşif görevi; gerçek keşif/rapor sistemi bekler. |
| 17.04 | Saha ikmalini koru/yenile | Ertele | Ertelendi — Saha ikmali; onaylı lojistik sistemi bekler. |
| 17.05 | Komuta taşıyıcısının durumu | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Gerçek asker kimliği, görevde/kayıp/çekilme durumu; kampanya karakteri değil |
| 17.06 | Birlikleri rol bazında dağıt | Birleştir | Kod karşılığı (kısmi/QA açık): 11: hazırlıkta piyade/süvari ve donanım filtresi, gerçek grup kimliği |
| 17.07 | Konuşlanmayı sıfırla | Birleştir | Kod karşılığı (kısmi/QA açık): 11: onaylı tüm konuşlanma sıfırlama |
| 17.08 | Hazır grup yerleşimi şablonu | Ertele | Ertelendi — Şablonlar; temel hazırlık doğrulandıktan sonra değerlendir. |
| 18.01 | Taktik duraklatmada emir hazırla | Ertele | Ertelendi — Taktik duraklatma emirleri; simülasyon ve kuyruk sözleşmesi bekler. |
| 18.02 | Tuşları yeniden ata | Birleştir | Kod karşılığı (kısmi/QA açık): 13: tuş atama ve sıfırlama |
| 18.03 | Arayüzü geçici gizle | Bağlamsal | Kod karşılığı (kısmi/QA açık): 13: geçici HUD gizleme, Esc ile dönüş |
| 18.04 | Mini haritayı aç/kapat ve ölçekle | Birleştir | Kod karşılığı (kısmi/QA açık): 08: harita aç/kapat/genişlet |
| 18.05 | Klavye ile menü gezinme | Otomatik | Kod karşılığı (kısmi/QA açık): 05: menü klavye |
| 18.06 | Geçersiz komut nedeni/alternatif | Otomatik | Kod karşılığı (kısmi/QA açık): 06: gerçek ret nedeni ve alternatif Türkçe, bekleyen hedef korunur |
| 18.07 | Bağlamsal yardım | Birleştir | Kod karşılığı (kısmi/QA açık): 13: kısa savaş rehberi ve hedef bağlamı; kapsamlı yardım açık |
| 18.08 | Kamera giriş ayarları | Birleştir | Kod karşılığı (kısmi/QA açık): 13: kamera hassasiyeti; kenar kaydırma yok |
| 19.01 | Birlik ayrıntı incelemesi | Birleştir | Kod karşılığı (kısmi/QA açık): 07: grup ayrıntısı |
| 19.02 | Komutan adı, rütbesi ve portresi | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Mevcut taşıyıcı asker ID ve rol; gerçek karakter adı/rütbe/portre açık |
| 19.03 | Birliğin üst organizasyonu | Birleştir | Kod karşılığı (kısmi/QA açık): 07: aktif sektör bilgisi; üst komuta kimliği açık |
| 19.04 | Birlik deneyimi ve kıdemi | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Savaş içi katkı/deneyim puanı; kalıcı kıdem açık |
| 19.05 | Verilen ve alınan kayıplar | Bağlamsal | Kod karşılığı (kısmi/QA açık): 07: alınan kayıp; verilen eksik |
| 19.06 | Moral değişiminin yönü | Birleştir | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Moral değişim yönü ve değerinin bağlamsal gösterimi |
| 19.07 | Doldurma ilerlemesi ve hazır silahlar | Birleştir | Kod karşılığı (kısmi/QA açık): 07: gerçek saldırı cooldown, mühimmat ayrı eksik |
| 19.08 | Mevcut arazi koruması | Birleştir | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Ağaç yakınındaki gerçek asker sayısı ve yönlü menzilli hasar azaltımı |
| 19.09 | Saldırı ve savunma özellikleri | Birleştir | Kod karşılığı (kısmi/QA açık): 07: temel hasar/menzil; savunma etkisi eksik |
| 19.10 | Temel özellik ve anlık etkinlik ayrımı | Birleştir | Kod karşılığı (kısmi/QA açık): 07: temel hasar/menzil ve anlık hareket/ateş durumu; etkinlik hesabı açık |
| 19.11 | Birlik kartı/listesi alternatif erişimi | Bağlamsal | Kod karşılığı (kısmi/QA açık): 07: grup listesi |
| 19.12 | Birliklerin kategori ve sektör filtreleri | Birleştir | Kod karşılığı (kısmi/QA açık): 07: tür ve sektör filtresi; komutan eksik |
| 19.13 | Birlik durum metni | Birleştir | Kod karşılığı (kısmi/QA açık): 07: emir özeti |
| 19.14 | Çoklu seçimin ortak ve farklı özellikleri | Otomatik | Kod karşılığı (kısmi/QA açık): 07: farklı değerler |
| 20.01 | Seçili grubun zemin sınırı | Otomatik | Kod karşılığı (kısmi/QA açık): 02: seçim sınırı |
| 20.02 | Hedefin geçici zemin sınırı | Otomatik | Kod karşılığı (kısmi/QA açık): 06: geçici hedef |
| 20.03 | Varışta oluşacak dizilişin hayalet önizlemesi | Otomatik | Kod karşılığı (kısmi/QA açık): 06: slot önizleme |
| 20.04 | Hareket yolu ile doğrudan hedef çizgisi ayrımı | Otomatik | Kod karşılığı (kısmi/QA açık): 06/08: kesikli doğrudan hedef doğrultusu, rota olmadığı açıklanır |
| 20.05 | Yön ve cephe oku | Otomatik | Kod karşılığı (kısmi/QA açık): 06: gerçek grupYaw ile geçici cephe oku |
| 20.06 | Ateş yayı ve menzil katmanı | Bağlamsal | Kod karşılığı (kısmi/QA açık): 08: temel silah menzili; gerçek ateş yayı/görüş açık |
| 20.07 | Komutan etki alanı | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: 18 m komuta desteği moral toparlanmasına etki eder; isteğe bağlı harita etki alanı |
| 20.08 | Engel arkasında seçili birliği görme | Bağlamsal | Kod karşılığı (kısmi/QA açık): 06/07: isteğe bağlı 4 sn seçili dost grup zemin sınırı ekran üstünde, gerçek model silueti/örtülme testi açık |
| 20.09 | Bitki örtüsünü geçici gizleme | Ertele | Ertelendi — Bitki gizleme; kamera/görüş ayrımı doğrulanana kadar. |
| 20.10 | Sinematik görünüm | Birleştir | Kod karşılığı (kısmi/QA açık): 13: HUD gizleme ve Esc dönüş |
| 20.11 | Geçici katman seçenekleri | Birleştir | Kod karşılığı (kısmi/QA açık): 08: geçici emir, menzil, hareket arazisi katmanları |
| 20.12 | Hedefleme sırasında fare işaretçisi değişimi | Otomatik | Kod karşılığı (kısmi/QA açık): 06: hedef geçerliliği imleç ve metin, iptalde sıfırla |
| 20.13 | Akıllı hedef bilgisi | Birleştir | Kod karşılığı (kısmi/QA açık): 06: geçerli hedef ve ret gerekçesi; engel/menzil ayrıntısı açık |
| 20.14 | Kritik durumun görsel vurgusu | Otomatik | Kod karşılığı (kısmi/QA açık): 06/13: gerçek konumlu kritik olay 2.6 sn geçici zemin vurgusu, kalıcı simge yok |
| 21.01 | Kamera görüş alanı ve yönü | Otomatik | Kod karşılığı (kısmi/QA açık): 08: kamera yönü |
| 21.02 | Harita ölçeği ve yakınlaştırma | Birleştir | Kod karşılığı (kısmi/QA açık): 08: 1/2/4 ölçek, harita tıklaması doğru dünya koordinatı |
| 21.03 | Taktik haritaya geçiş ve geri dönüş | Birleştir | Kod karşılığı (kısmi/QA açık): 08: genişlet/kapat |
| 21.04 | Haritada arazi türlerini ayırt etme | Bağlamsal | Kod karşılığı (kısmi/QA açık): 08: gerçek hareket bölgeleri (yol/engebe/çayır), diğer coğrafya açık |
| 21.05 | Hedef noktası durumları | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: İsteğe bağlı merkez kontrol hedefi: boş/dost/rakip/çekişmeli gerçek durum |
| 21.06 | Zafer/beraberlik koşullarını inceleme | Birleştir | Kod karşılığı (kısmi/QA açık): 08/12: hazırlık ve haritada aynı gerçek sonuç eşiği metni |
| 21.07 | Hedefin kalan süresi | Bağlamsal | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: İsteğe bağlı 180 sn hedef; savaş saati ve gerçek zaman sınırı sonucu |
| 21.08 | Hedef konumuna odaklanma | Birleştir | Kod karşılığı (kısmi/QA açık): 08: kamera odak |
| 21.09 | Takviye giriş alanı ve geliş durumu | Bağlamsal | Kod karşılığı (kısmi/QA açık): 09: gerçek yaşayan taktik ve kapasite yedeği sayıları; dış takviye rotası ve geliş zamanı yok |
| 21.10 | Sektör haritası ve rapor güncelliği | Birleştir | Kod karşılığı (kısmi/QA açık): 09: rapor yaşı |
| 21.11 | Mevzi hakkında bağlamsal açıklama | Birleştir | Kod karşılığı (kısmi/QA açık): 07/08: harita tıklamasında gerçek arazi hız etkisi ve koordinat, korunma/görüş açık |
| 21.12 | Görüş dışı ve bilinmeyen alan ayrımı | Otomatik | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Harita gözlem katmanında son bilinen ve canlı gözlem ayrımı; 3D sis/örtülme ve bilinmeyen alan maskesi açık |
| 22.01 | Savaş olayları geçmişi | Bağlamsal | Kod karşılığı (kısmi/QA açık): 10: geçmiş |
| 22.02 | Olayın kaynağına gitme | Birleştir | Kod karşılığı (kısmi/QA açık): 10: odak |
| 22.03 | Bildirim türü ve önem derecesi | Otomatik | Kod karşılığı (kısmi/QA açık): 10: önem |
| 22.04 | Tekrarlanan olayları birleştirme | Otomatik | Kod karşılığı (kısmi/QA açık): 10: tekrar birleştir |
| 22.05 | Bildirim ayarları | Birleştir | Kod karşılığı (kısmi/QA açık): 13: bildirim tercihi |
| 22.06 | Emir kabulü ve başarısızlık sesi | Otomatik | Kod karşılığı (kısmi/QA açık): 03/06: kabul sesi ve gerçek ret için ayrı düşen ses |
| 22.07 | İşlev açıklaması ve kısayol | Birleştir | Kod karşılığı (kısmi/QA açık): 13: kısayol yardım |
| 22.08 | Danışman ve yardım seçenekleri | Birleştir | Kod karşılığı (kısmi/QA açık): 13: isteğe bağlı kısa rehber; ayrı danışman mekanizması yok |
| 22.09 | Bilgi kaynağı ve güven düzeyi | Otomatik | Kod karşılığı (kısmi/QA açık): 09: kaynak/yaş |
| 22.10 | İzin verilmeyen eylemin koşulları | Birleştir | Kod karşılığı (kısmi/QA açık): 06: ret nedeni |
| 22.11 | Duraklatılmış durum ve bekleyen emirler | Otomatik | Kod karşılığı (kısmi/QA açık): 13: pause |
| 22.12 | Zaman kontrolü durumunun anlaşılması | Otomatik | Kod karşılığı (kısmi/QA açık): 13: duraklatma kontrolünde gerçek durum, aria-pressed ve açıklama |
| 23.01 | Konuşlanma alanı sınırı | Otomatik | Kod karşılığı (kısmi/QA açık): 11: gerçek X/Z sınırı metni ve doğrulama; zemin katmanı açık |
| 23.02 | Atanmamış birlik ve rol kontrolü | Otomatik | Kod karşılığı (kısmi/QA açık): 11: atama doğrulama |
| 23.03 | Donanıma göre birlik dağıtım filtresi | Birleştir | Kod karşılığı (kısmi/QA açık): 11: gerçek donanım filtresi |
| 23.04 | Dağıtım oranı ve mevcut kapasite | Bağlamsal | Kod karşılığı (kısmi/QA açık): 11: tüm sektör saha kapasitesi ve iki ayrı yedek sayısı |
| 23.05 | Komutan atamasının uygunluk gerekçesi | Otomatik | Kod karşılığı (kısmi/QA açık): IMP-15/son paket: Yaşayan sahadaki dost asker, tek komuta rolü ve geçersiz atama ret; gerçek karakter yetkisi açık |
| 23.06 | Hazırlık ekipmanı yerleştirme | Ertele | Ertelendi — Savunma ekipmanı; onaylı özel mekanik yoksa ekleme. |
| 23.07 | Sonuç özeti ve ayrıntı ayrımı | Birleştir | Kod karşılığı (kısmi/QA açık): 12: özette isteğe bağlı açılır sektör/birlik ayrıntısı |
| 23.08 | Birlik bazında savaş raporu | Bağlamsal | Kod karşılığı (kısmi/QA açık): 12: dost grup bazında son mevcut/kayıp; diğer rapor ölçüleri açık |
| 23.09 | Savaş hedeflerinin sonuç dökümü | Birleştir | Kod karşılığı (kısmi/QA açık): 12: sonuç nedeni ve gerçek eşik açıklaması aynı yerde |
| 23.10 | Savaş başlangıç ve bitiş kaydı | Bağlamsal | Kod karşılığı (kısmi/QA açık): 12: süre |
| 23.11 | Kampanyaya geçiş öncesi sonuç doğrulama | Otomatik | Kod karşılığı (kısmi/QA açık): 12: tek sonuç; kampanya bağlantısı yok |
| 23.12 | Özel savaş türüne özel bilgi yüzeyi | Ertele | Ertelendi — Özel tür araçları; gerçek mekanik kararı bekler. |
| 24.01 | Arayüz ölçeği ve metin okunabilirliği | Birleştir | Kod karşılığı (kısmi/QA açık): 13: panel metin ölçeği |
| 24.02 | Bağlamsal bilgiyi açma/kapatma | Birleştir | Kod karşılığı (kısmi/QA açık): 07/13: bağlamsal ayrıntı tercihi, kalıcı kayıt ve gerçek panel etkisi |
| 24.03 | Seçim ve menü odağı | Otomatik | Kod karşılığı (kısmi/QA açık): 05/06: tıklama ayrımı |
| 24.04 | Menünün ekran dışında kalmaması | Otomatik | Kod karşılığı (kısmi/QA açık): 05: menü sınırı |
| 24.05 | Fare üzerinde bekleme ve açık açıklama alternatifi | Birleştir | Kod karşılığı (kısmi/QA açık): 13: aynı eylem açıklaması fare başlığı ve açık klavye ayar metninde |
| 24.06 | Renk dışı durum işareti | Otomatik | Kod karşılığı (kısmi/QA açık): 06: metin/şekil |
| 24.07 | Kısayol çakışması ve değişiklik bildirimi | Otomatik | Kod karşılığı (kısmi/QA açık): 13: gerçek tuş çakışması ve açıklama |
| 24.08 | Geri dönüş ve menü kapatma davranışı | Otomatik | Kod karşılığı (kısmi/QA açık): 05/06: kapat/iptal |
