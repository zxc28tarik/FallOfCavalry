# Fall of Cavalry — AI THINKING CORE / 136 aşamalı bütünsel ayrıştırma

Tarih: 2026-11-29. Kaynak: kullanıcıyla onaylanan 136 ana alanlık sohbet listesi. 136 ana alan, 2314 alt başlık. Numaralar sabittir. Bunlar değerlendirme alanlarıdır; yeni özelliklerin topluca onayı veya mevcut özellik envanteri değildir. Web ve Unity ayrı projelerdir; bu kayıt web deposunda saklanır, Unity uygulama yetkisi vermez. Mevcut AGENTS.md, web-rebuild-v2 ve kullanıcı kararları korunur. Özellikle 3D gibi Unity'ye ait adaylar web 2D kararını geçersiz kılmaz. Gizli entrika/suikast/sabotaj zorunlu değildir; din farkı tek başına otomatik düşmanlık, isyan veya savaş bonusu doğurmaz. Aile, hane, organizasyon, güç çevresi ve devlet ayrı kimliklerdir.

# A — Arayüz, kontroller ve oyuncuyla iletişim

## 01 — Ana başlangıç menüsü

- 01.01 — Menü genel yerleşimi
- 01.02 — Arka plan
- 01.03 — Oyun logosu
- 01.04 — Oyun adı ve tipografisi
- 01.05 — Menü düğmeleri
- 01.06 — Düğme simgeleri
- 01.07 — Düğme üzerine gelme tepkileri
- 01.08 — Düğme tıklama tepkileri
- 01.09 — Menü animasyonları
- 01.10 — Menü müziği
- 01.11 — Menü etkileşim sesleri
- 01.12 — Yeni oyun
- 01.13 — Oyuna devam etme
- 01.14 — Kayıt yükleme
- 01.15 — Ayarlar
- 01.16 — Oyundan çıkma
- 01.17 — Menüden oyuna geçiş
- 01.18 — Menü kamera hareketleri
- 01.19 — Menü renk ve malzeme dili
- 01.20 — Sürüm bilgileri

## 02 — Yeni oyun ve başlangıç

- 02.01 — Başlangıç ekranı
- 02.02 — Başlangıç devleti seçimi
- 02.03 — Başlangıç bölgesi seçimi
- 02.04 — Oyuncu karakteri oluşturma
- 02.05 — Karakter adı
- 02.06 — Karakter görünümü
- 02.07 — Karakter geçmişi
- 02.08 — Başlangıç statları
- 02.09 — Başlangıç ekipmanları
- 02.10 — Başlangıç parası
- 02.11 — Başlangıç askerleri
- 02.12 — Başlangıç ilişkileri
- 02.13 — Zorluk ayarları
- 02.14 — Dünya oluşturma
- 02.15 — İlk oyun anı
- 02.16 — Oyuncuya başlangıç bilgilerinin aktarılması

## 03 — Ayarlar

- 03.01 — Grafik ayarları
- 03.02 — Ekran çözünürlüğü
- 03.03 — Tam ekran ve pencere seçenekleri
- 03.04 — Görüş mesafesi
- 03.05 — Gölge kalitesi
- 03.06 — Model kalitesi
- 03.07 — Efekt kalitesi
- 03.08 — FPS sınırı
- 03.09 — Genel ses seviyesi
- 03.10 — Müzik seviyesi
- 03.11 — Çevre sesleri seviyesi
- 03.12 — Savaş sesleri seviyesi
- 03.13 — Fare hassasiyeti
- 03.14 — Kamera hassasiyeti
- 03.15 — Tuş atamaları
- 03.16 — Arayüz ölçeği
- 03.17 — Dil seçenekleri
- 03.18 — Erişilebilirlik seçenekleri
- 03.19 — Ayarların kaydedilmesi
- 03.20 — Varsayılan ayarlara dönme

## 04 — Genel arayüz sistemi

- 04.01 — Pencereler
- 04.02 — Paneller
- 04.03 — Sekmeler
- 04.04 — Düğmeler
- 04.05 — Simgeler
- 04.06 — Amblemler
- 04.07 — Yazı karakterleri
- 04.08 — Yazı büyüklükleri
- 04.09 — Renk sistemi
- 04.10 — Kenarlıklar
- 04.11 — Arayüz boşlukları
- 04.12 — Kaydırma alanları
- 04.13 — Açılır listeler
- 04.14 — Arama kutuları
- 04.15 — Filtreleme
- 04.16 — Sıralama
- 04.17 — Bilgi baloncukları
- 04.18 — Onay pencereleri
- 04.19 — Hata mesajları
- 04.20 — Uyarılar
- 04.21 — Sayısal değerlerin gösterimi
- 04.22 — Seçili nesnenin belirtilmesi
- 04.23 — Kullanılamayan işlemlerin belirtilmesi
- 04.24 — Pencerelerin açılıp kapanması
- 04.25 — Pencerelerin birbirleriyle ilişkileri
- 04.26 — Görsel bilgi hiyerarşisi
- 04.27 — Farklı ekran boyutlarına uyum
- 04.28 — Arayüz geçişleri

## 05 — Dünya haritası HUD'u

- 05.01 — Tarih göstergesi
- 05.02 — Zaman göstergesi
- 05.03 — Zaman hızlandırma
- 05.04 — Zaman yavaşlatma
- 05.05 — Duraklatma
- 05.06 — Para göstergesi
- 05.07 — Asker sayısı
- 05.08 — Ordu kapasitesi
- 05.09 — Yiyecek miktarı
- 05.10 — Moral göstergesi
- 05.11 — Hareket hızı
- 05.12 — Oyuncu konumu
- 05.13 — Hedef konum
- 05.14 — Aktif görevler
- 05.15 — Bildirimler
- 05.16 — Seçili şehir bilgileri
- 05.17 — Seçili ordu bilgileri
- 05.18 — Seçili kervan bilgileri
- 05.19 — Harita simgeleri
- 05.20 — Harita filtreleri
- 05.21 — Harita görünüm modları
- 05.22 — Dünya haritası hızlı erişim menüleri
- 05.23 — Yakınlaştırmaya göre bilgi yoğunluğu

## 06 — Savaş HUD'u

- 06.01 — Seçili birlik göstergesi
- 06.02 — Birlik seçim alanı
- 06.03 — Çoklu birlik seçimi
- 06.04 — Birlik türü simgeleri
- 06.05 — Birlikteki asker sayısı
- 06.06 — Birlik kayıpları
- 06.07 — Birlik durumu
- 06.08 — Birlik morali
- 06.09 — Birlik mühimmatı
- 06.10 — Aktif emir göstergesi
- 06.11 — Savaş emirleri paneli
- 06.12 — Formasyon seçim paneli
- 06.13 — Hedef işaretleri
- 06.14 — Hareket noktası işaretleri
- 06.15 — Formasyon önizlemesi
- 06.16 — Savaş sektörü bilgileri
- 06.17 — Dost ve düşman ayrımı
- 06.18 — Takviye bilgileri
- 06.19 — Geri çekilme arayüzü
- 06.20 — Savaş bitiş göstergeleri
- 06.21 — Oyuncu karakteri durum göstergeleri
- 06.22 — Savaş alanı bildirimleri

## 07 — Şehir arayüzü

- 07.01 — Şehir ana ekranı
- 07.02 — Şehir genel bilgileri
- 07.03 — Nüfus bilgileri
- 07.04 — Ekonomi ekranı
- 07.05 — Üretim ekranı
- 07.06 — Ticaret ekranı
- 07.07 — Pazar ekranı
- 07.08 — Depo ekranı
- 07.09 — Mahalle ekranları
- 07.10 — Şehir yönetimi ekranı
- 07.11 — Şehir karakterleri ekranı
- 07.12 — Yerel hizip ekranları
- 07.13 — Bina bilgileri
- 07.14 — Asker toplama ekranı
- 07.15 — Garnizon ekranı
- 07.16 — Görev ekranı
- 07.17 — Şehir ilişkileri
- 07.18 — Şehir sorunları
- 07.19 — Yönetici atama arayüzü
- 07.20 — Üretim sorumlusu atama arayüzü
- 07.21 — Şehir raporları
- 07.22 — Şehre giriş ve çıkış

## 08 — Diğer oyun ekranları

- 08.01 — Karakter ekranı
- 08.02 — Envanter ekranı
- 08.03 — Ekipman ekranı
- 08.04 — Ordu yönetimi ekranı
- 08.05 — Asker geliştirme ekranı
- 08.06 — Yoldaş ekranı
- 08.07 — Organizasyon ekranı
- 08.08 — Hizip ekranı
- 08.09 — Aile ekranı
- 08.10 — Diplomasi ekranı
- 08.11 — Devlet ekranı
- 08.12 — Mülk yönetimi ekranı
- 08.13 — Kervan yönetimi ekranı
- 08.14 — Görev günlüğü
- 08.15 — Rapor ekranı
- 08.16 — Karşılaşma ekranı
- 08.17 — Diyalog ekranı
- 08.18 — Savaş öncesi hazırlık ekranı
- 08.19 — Birlik konuşlandırma ekranı
- 08.20 — Savaş sonucu ekranı
- 08.21 — Duraklatma menüsü
- 08.22 — Kayıt ekranı
- 08.23 — Yükleme ekranı

## 09 — Kontroller ve etkileşim

- 09.01 — Fare kontrolleri
- 09.02 — Klavye kontrolleri
- 09.03 — Tekli seçim
- 09.04 — Çoklu seçim
- 09.05 — Alan çizerek seçim
- 09.06 — Nesne seçimini kaldırma
- 09.07 — Sağ tıklama davranışları
- 09.08 — Sol tıklama davranışları
- 09.09 — Çift tıklama davranışları
- 09.10 — Sürükleme işlemleri
- 09.11 — Kısayol tuşları
- 09.12 — Emir verme kontrolleri
- 09.13 — Emir iptal etme
- 09.14 — Dünya haritası kontrolleri
- 09.15 — Savaş kontrolleri
- 09.16 — Şehir içi etkileşim
- 09.17 — Diyalog kontrolleri
- 09.18 — Arayüz ile oyun kontrollerinin çakışmaması
- 09.19 — Kontrol geri bildirimleri

## 10 — Kamera sistemi

- 10.01 — Dünya haritası kamerası
- 10.02 — Şehir kamerası
- 10.03 — Savaş kamerası
- 10.04 — Kamera dönüşü
- 10.05 — Kamera eğimi
- 10.06 — Yakınlaştırma
- 10.07 — Uzaklaştırma
- 10.08 — Kamera hareket hızı
- 10.09 — Kamera yumuşatma
- 10.10 — Kamera sınırları
- 10.11 — Nesne takip etme
- 10.12 — Birliğe odaklanma
- 10.13 — Kamera çarpışmaları
- 10.14 — Savaş sektörleri arasında kamera geçişi
- 10.15 — Kamera konumunun korunması

# B — Dünya, coğrafya ve kampanya haritası

## 11 — Dünya haritasının yapısı

- 11.01 — Dünya sınırları
- 11.02 — Kıtalar
- 11.03 — Coğrafi bölgeler
- 11.04 — Devlet toprakları
- 11.05 — İdari bölgeler
- 11.06 — Siyasi sınırlar
- 11.07 — Denizler
- 11.08 — Göller
- 11.09 — Nehirler
- 11.10 — Dağlar
- 11.11 — Tepeler
- 11.12 — Ovalar
- 11.13 — Vadiler
- 11.14 — Platolar
- 11.15 — Ormanlar
- 11.16 — Çöller
- 11.17 — Bozkırlar
- 11.18 — Kıyılar
- 11.19 — Arazi yükseklikleri
- 11.20 — Coğrafi geçiş noktaları

## 12 — Dünya haritasının görsel tasarımı

- 12.01 — 3D arazi geometrisi
- 12.02 — Arazi renkleri
- 12.03 — Arazi dokuları
- 12.04 — Dağ modelleri
- 12.05 — Kaya modelleri
- 12.06 — Ağaç modelleri
- 12.07 — Bitki örtüsü
- 12.08 — Su yüzeyleri
- 12.09 — Kıyı geçişleri
- 12.10 — Yol görünümleri
- 12.11 — Köprü modelleri
- 12.12 — Şehirlerin harita modelleri
- 12.13 — Köylerin harita modelleri
- 12.14 — Orduların harita modelleri
- 12.15 — Kervanların harita modelleri
- 12.16 — Devlet bayrakları
- 12.17 — Devlet sınırlarının görünümü
- 12.18 — Bölge isimleri
- 12.19 — Şehir isimleri
- 12.20 — Harita ışıklandırması
- 12.21 — Harita gölgeleri
- 12.22 — Atmosfer ve sis
- 12.23 — Uzaklığa göre görsel ayrıntılar

## 13 — Yollar ve ulaşım

- 13.01 — Ana yollar
- 13.02 — Yerel yollar
- 13.03 — Ticaret yolları
- 13.04 — Dağ geçitleri
- 13.05 — Nehir geçitleri
- 13.06 — Köprüler
- 13.07 — Deniz ulaşımı
- 13.08 — Liman bağlantıları
- 13.09 — Güzergâh hesaplama
- 13.10 — Alternatif güzergâhlar
- 13.11 — Araziye göre seyahat hızı
- 13.12 — Yol kullanım avantajları
- 13.13 — Yol engelleri
- 13.14 — Güzergâh güvenliği
- 13.15 — Yolculuk süresi
- 13.16 — Hedef değiştirme
- 13.17 — Yolculuğu durdurma
- 13.18 — Hedefe varış davranışı

## 14 — Dünya üzerindeki varlıklar

- 14.01 — Oyuncu ordusu
- 14.02 — Devlet orduları
- 14.03 — Bağımsız askerî gruplar
- 14.04 — Haydut grupları
- 14.05 — Tüccar kervanları
- 14.06 — Seyahat eden karakterler
- 14.07 — Ulaklar
- 14.08 — Elçiler
- 14.09 — Göçebe topluluklar
- 14.10 — Kamp alanları
- 14.11 — Dünya üzerindeki görev noktaları
- 14.12 — Dünya varlıklarının hareketleri
- 14.13 — Varlıkların birbirini fark etmesi
- 14.14 — Varlıklar arası karşılaşmalar
- 14.15 — Takip ve kaçış
- 14.16 — Dünya varlıklarının kalıcılığı

## 15 — Zaman ve dünya simülasyonu

- 15.01 — Oyun takvimi
- 15.02 — Saat sistemi
- 15.03 — Gün döngüsü
- 15.04 — Gece döngüsü
- 15.05 — Aylar
- 15.06 — Yıllar
- 15.07 — Mevsimler
- 15.08 — Hava koşulları
- 15.09 — Günlük dünya güncellemeleri
- 15.10 — Periyodik ekonomi güncellemeleri
- 15.11 — Karakter güncellemeleri
- 15.12 — Diplomatik gelişmelerin zamanlaması
- 15.13 — Olayların zamanlaması
- 15.14 — Dünya duraklatma davranışı
- 15.15 — Savaş sırasında dünya zamanının durumu
- 15.16 — Uzun süreli kampanya ilerleyişi

## 16 — Dünya bilgisi ve keşif

- 16.01 — Bilinen bölgeler
- 16.02 — Bilinmeyen bölgeler
- 16.03 — Görüş alanı
- 16.04 — Harita keşfi
- 16.05 — Savaş sisi
- 16.06 — Orduların tespit edilmesi
- 16.07 — Kervanların tespit edilmesi
- 16.08 — Şehir bilgilerinin öğrenilmesi
- 16.09 — Bilginin kaynağı
- 16.10 — Bilginin güncelliği
- 16.11 — Eski bilgilerin gösterilmesi
- 16.12 — Oyuncunun bildikleri ile gerçek dünya arasındaki ayrım

# C — Şehirler, yerleşimler ve mülkler

## 17 — Yerleşim türleri

- 17.01 — Büyük şehirler
- 17.02 — Küçük şehirler
- 17.03 — Köyler
- 17.04 — Kaleler
- 17.05 — Limanlar
- 17.06 — Çiftlikler
- 17.07 — Madenler
- 17.08 — Kervansaraylar
- 17.09 — Askerî yerleşimler
- 17.10 — Bağımsız üretim tesisleri
- 17.11 — Göçebe yerleşimleri
- 17.12 — Yerleşimlerin bağlı oldukları idari yapılar

## 18 — Şehirlerin fiziksel tasarımı

- 18.01 — Şehir yerleşim planı
- 18.02 — Şehir büyüklüğü
- 18.03 — Şehir silüeti
- 18.04 — Surlar
- 18.05 — Şehir kapıları
- 18.06 — Kuleler
- 18.07 — İç kale
- 18.08 — Ana caddeler
- 18.09 — Ara sokaklar
- 18.10 — Meydanlar
- 18.11 — Mahalleler
- 18.12 — Konut alanları
- 18.13 — Ticaret alanları
- 18.14 — Üretim alanları
- 18.15 — Askerî alanlar
- 18.16 — Dinî yapılar
- 18.17 — Bahçeler
- 18.18 — Şehir çevresi
- 18.19 — Tarım alanları
- 18.20 — Şehrin coğrafyaya uyumu
- 18.21 — Bölgesel mimari farklılıkları
- 18.22 — Şehir büyüdükçe fiziksel değişim

## 19 — Şehirlerin dokuz işlevsel alanı

- 19.01 — İç kale
- 19.02 — Ticaret
- 19.03 — Han ve kervan
- 19.04 — Konut
- 19.05 — Askerî
- 19.06 — Sağlık
- 19.07 — Üretim ve zanaat
- 19.08 — Gıda tedariki
- 19.09 — Meydan ve kültür
- 19.10 — Alan kapasitesi
- 19.11 — Alan gelişmişlik seviyesi
- 19.12 — Alan boşlukları
- 19.13 — Kullanılabilir bina havuzu
- 19.14 — Aktif binalar
- 19.15 — Kilitli binalar
- 19.16 — Alan ile şehir ekonomisinin ilişkisi
- 19.17 — Alan ile şehir nüfusunun ilişkisi

## 20 — Bina tasarımı

- 20.01 — Bina geometrisi
- 20.02 — Bina boyutları
- 20.03 — Bina katları
- 20.04 — Bina cepheleri
- 20.05 — Çatılar
- 20.06 — Pencereler
- 20.07 — Kapılar
- 20.08 — Balkonlar
- 20.09 — Merdivenler
- 20.10 — Sütunlar
- 20.11 — Kemerler
- 20.12 — Taş yüzeyler
- 20.13 — Ahşap yüzeyler
- 20.14 — Sıva yüzeyleri
- 20.15 — Metal parçalar
- 20.16 — Yapı süslemeleri
- 20.17 — Bina iç mekânları
- 20.18 — Bina dış mekânları
- 20.19 — Bina çevresindeki nesneler
- 20.20 — Bina ışıklandırması
- 20.21 — Bina yaşanmışlık hissi
- 20.22 — Bina hasarı ve yıpranması
- 20.23 — Bina çeşitlendirme sistemi
- 20.24 — Bina kullanımının görsel olarak anlaşılması

## 21 — Şehirdeki işlevsel yapılar

- 21.01 — Yönetim yapıları
- 21.02 — Asker toplama yapıları
- 21.03 — Kışlalar
- 21.04 — Talim alanları
- 21.05 — Cephanelikler
- 21.06 — Pazarlar
- 21.07 — Ticarethaneler
- 21.08 — Hanlar
- 21.09 — Depolar
- 21.10 — Demirci atölyeleri
- 21.11 — Silah üretim atölyeleri
- 21.12 — Zırh üretim atölyeleri
- 21.13 — Dokuma atölyeleri
- 21.14 — Deri işleme atölyeleri
- 21.15 — Marangoz atölyeleri
- 21.16 — Fırınlar
- 21.17 — Değirmenler
- 21.18 — Kasaplar
- 21.19 — Balıkçılık yapıları
- 21.20 — Sağlık yapıları
- 21.21 — Dinî yapılar
- 21.22 — Konutlar

## 22 — Şehir altyapısı

- 22.01 — Su kuyuları
- 22.02 — Çeşmeler
- 22.03 — Sarnıçlar
- 22.04 — Su kanalları
- 22.05 — Yol altyapısı
- 22.06 — Geçiş altyapısı
- 22.07 — Drenaj
- 22.08 — Atık kanalları
- 22.09 — Altyapı hizmet durumları
- 22.10 — Altyapının şehirle işlevsel ilişkileri

## 23 — Şehir nüfusu

- 23.01 — Toplam nüfus
- 23.02 — Sivil nüfus
- 23.03 — Askerî nüfus
- 23.04 — Tüccarlar
- 23.05 — Zanaatkârlar
- 23.06 — İşçiler
- 23.07 — Şehir ileri gelenleri
- 23.08 — Dinî topluluklar
- 23.09 — Aileler
- 23.10 — Mahalle nüfusları
- 23.11 — Nüfusun ihtiyaçları
- 23.12 — Nüfus hareketleri
- 23.13 — Göç
- 23.14 — Nüfus artışı ve azalması
- 23.15 — Şehir içindeki insanların günlük hareketleri
- 23.16 — Şehir kalabalığının görsel temsili

## 24 — Şehir yönetimi

- 24.01 — Şehir sahibi
- 24.02 — Şehir yöneticisi
- 24.03 — Kethüda
- 24.04 — Yerel görevliler
- 24.05 — Görevli atama
- 24.06 — Görevden alma
- 24.07 — Yetki sınırları
- 24.08 — Yönetim kararları
- 24.09 — Bina ve alan kararları
- 24.10 — Şehir serveti
- 24.11 — Şehir düzeni
- 24.12 — Şehir sağlığı
- 24.13 — Şehir güvenliği
- 24.14 — Mahalle ihtiyaçları
- 24.15 — Yerel şikâyetler
- 24.16 — Anlaşmazlıklar
- 24.17 — Uzlaşma süreçleri
- 24.18 — Şehir yönetim raporları
- 24.19 — Uzaktan şehir yönetimi
- 24.20 — Şehir yönetiminin değişmesi

## 25 — Mülkler ve mülkiyet

- 25.01 — Kişisel mülkler
- 25.02 — Hane mülkleri
- 25.03 — Devlete ait mülkler
- 25.04 — Tarım arazileri
- 25.05 — Maden mülkiyeti
- 25.06 — Ticari mülkler
- 25.07 — Üretim mülkleri
- 25.08 — Mülk yöneticileri
- 25.09 — Mülk gelirleri
- 25.10 — Mülk giderleri
- 25.11 — Mülk devri
- 25.12 — Miras yoluyla mülk aktarımı
- 25.13 — Tımar ve dirlik ilişkileri
- 25.14 — Hizmete bağlı tahsisler
- 25.15 — Fetih sonrası mülkiyet değişiklikleri

# D — Ekonomi, üretim ve ticaret

## 26 — Mal sistemi

- 26.01 — Mal kimliği
- 26.02 — Mal kategorileri
- 26.03 — Hammadde
- 26.04 — Ara ürünler
- 26.05 — İşlenmiş ürünler
- 26.06 — Gıda ürünleri
- 26.07 — Tarımsal ürünler
- 26.08 — Maden ürünleri
- 26.09 — Tekstil ürünleri
- 26.10 — Askerî ürünler
- 26.11 — Ticari ürünler
- 26.12 — Hayvanlar
- 26.13 — Ürün miktarı
- 26.14 — Ürün ağırlığı
- 26.15 — Ürün kalitesi
- 26.16 — Referans ürün değeri
- 26.17 — Mal sahipliği
- 26.18 — Mal aktarımı
- 26.19 — Mal tüketimi
- 26.20 — Malın ekonomik dolaşımdan çıkması

## 27 — Üretim sistemi

- 27.01 — Üretim binaları
- 27.02 — Üretim tarifleri
- 27.03 — Hammadde gereksinimleri
- 27.04 — Üretim çıktıları
- 27.05 — Üretim kapasitesi
- 27.06 — Üretim süresi
- 27.07 — Üretim sıklığı
- 27.08 — Üretim zincirleri
- 27.09 — Tarımsal üretim
- 27.10 — Hayvansal üretim
- 27.11 — Madencilik
- 27.12 — Gıda üretimi
- 27.13 — Zanaat üretimi
- 27.14 — Silah üretimi
- 27.15 — Zırh üretimi
- 27.16 — Hammadde eksikliği
- 27.17 — Üretim kesintileri
- 27.18 — Depo kapasitesinden kaynaklanan engeller
- 27.19 — Üretim sorumluları
- 27.20 — Atölye nezaretçileri
- 27.21 — Üretim sorumlularının raporları
- 27.22 — Tedarik gereksinimleri
- 27.23 — Üretimin şehir ekonomisine etkisi

## 28 — Stok ve depolama

- 28.01 — Şehir stokları
- 28.02 — Ticari stoklar
- 28.03 — Üretim stokları
- 28.04 — Askerî stoklar
- 28.05 — Kervan yükleri
- 28.06 — Ordu erzak stokları
- 28.07 — Kişisel envanter
- 28.08 — Depo kapasitesi
- 28.09 — Depoya mal girişi
- 28.10 — Depodan mal çıkışı
- 28.11 — Stok aktarımı
- 28.12 — Stok yetersizliği
- 28.13 — Aşırı stok
- 28.14 — Stok kayıtları
- 28.15 — Stokların sahiplik ve erişim kuralları

## 29 — Arz, talep ve fiyatlandırma

- 29.01 — Şehir arzı
- 29.02 — Nüfus talebi
- 29.03 — Üretim talebi
- 29.04 — Askerî talep
- 29.05 — Ticari talep
- 29.06 — Gıda tüketimi
- 29.07 — Hammadde tüketimi
- 29.08 — Ürün eksikliği
- 29.09 — Fiyat hesaplama
- 29.10 — Fiyat değişimleri
- 29.11 — Şehirler arası fiyat farklılıkları
- 29.12 — Satış fiyatları
- 29.13 — Alış fiyatları
- 29.14 — Savaş kaynaklı ekonomik etkiler
- 29.15 — Tedarik kesintilerinin etkileri
- 29.16 — Fiyat bilgisinin güncelliği

## 30 — Para ve finans

- 30.01 — Para birimleri
- 30.02 — Oyuncunun kişisel serveti
- 30.03 — Karakterlerin kişisel serveti
- 30.04 — Hanedan veya hane serveti
- 30.05 — Devlet hazinesi
- 30.06 — Şehir pazar kasası
- 30.07 — Kervan işletme sermayesi
- 30.08 — Gelir kaynakları
- 30.09 — Gider kaynakları
- 30.10 — Vergiler
- 30.11 — Harçlar
- 30.12 — Maaşlar
- 30.13 — Asker ödemeleri
- 30.14 — Ödenmemiş borçlar
- 30.15 — Ticaret kârı
- 30.16 — Ticaret zararı
- 30.17 — Para transferleri
- 30.18 — Mali işlem kayıtları

## 31 — Ticaret işlemleri

- 31.01 — Mal satın alma
- 31.02 — Mal satma
- 31.03 — Satın alınabilir miktar
- 31.04 — Satılabilir miktar
- 31.05 — Alıcının ödeme kapasitesi
- 31.06 — Satıcının mal kapasitesi
- 31.07 — Taşıma kapasitesi
- 31.08 — Ticaret maliyeti
- 31.09 — Ticaret geliri
- 31.10 — Ticari kazanç hesaplaması
- 31.11 — Şehir içi ticaret
- 31.12 — Şehirler arası ticaret
- 31.13 — Devletler arası ticaret
- 31.14 — Ticaret temsilcileri
- 31.15 — Ticaret izinleri
- 31.16 — Ticaret kısıtlamaları
- 31.17 — Ticaret geçmişi
- 31.18 — Ticari anlaşmalar

## 32 — Tüccarlar ve ticari ağlar

- 32.01 — Küçük tüccarlar
- 32.02 — Büyük tüccarlar
- 32.03 — Tüccar karakterlerinin servetleri
- 32.04 — Tüccarların mülkleri
- 32.05 — Tüccarların malları
- 32.06 — Tüccar bağlantıları
- 32.07 — Tüccar güç çevreleri
- 32.08 — Ticari itibar
- 32.09 — Tüccarlar arası ilişkiler
- 32.10 — Tüccarlar ile şehir yönetimi arasındaki ilişkiler
- 32.11 — Tüccarlar ile devlet arasındaki ilişkiler
- 32.12 — Oyuncunun ticaret ağı
- 32.13 — Ticaret ağı genişlemesi
- 32.14 — Ticaret ağının gerçek ekonomik gücü

## 33 — Kervan sistemi

- 33.01 — Kervan oluşturma
- 33.02 — Kervan kimliği
- 33.03 — Kervan sahibi
- 33.04 — Kervan yöneticisi
- 33.05 — Kervan personeli
- 33.06 — Kervan muhafızları
- 33.07 — Taşıma hayvanları
- 33.08 — Kervan kapasitesi
- 33.09 — Kervan yükü
- 33.10 — Kervan bütçesi
- 33.11 — Başlangıç şehri
- 33.12 — Hedef şehir
- 33.13 — Güzergâh
- 33.14 — Kervan hareket hızı
- 33.15 — Kervanın şehirden ayrılması
- 33.16 — Kervanın şehre ulaşması
- 33.17 — Kervanın mal satın alması
- 33.18 — Kervanın mal satması
- 33.19 — Kervan giderleri
- 33.20 — Kervan kazancı
- 33.21 — Kervan güvenliği
- 33.22 — Kervan karşılaşmaları
- 33.23 — Kervan kayıpları
- 33.24 — Kervan görsel modelleri
- 33.25 — Kervan raporları
- 33.26 — Kervan yönetim zekâsı

# E — Karakterler, insanlar ve toplumsal yapı

## 34 — Karakter kimliği

- 34.01 — Benzersiz karakter kimliği
- 34.02 — Karakter adı
- 34.03 — Karakter yaşı
- 34.04 — Karakter kökeni
- 34.05 — Karakter kültürü
- 34.06 — Karakter dini
- 34.07 — Karakter mezhebi
- 34.08 — Karakter geçmişi
- 34.09 — Karakter unvanı
- 34.10 — Registered Person
- 34.11 — Generated Person
- 34.12 — Named Character
- 34.13 — Karakter oluşturulması
- 34.14 — Karakterin kalıcı hâle gelmesi
- 34.15 — Karakter geçmişinin korunması
- 34.16 — Karakterin dünyadaki mevcut konumu

## 35 — Karakter önem sınıfları

- 35.01 — A sınıfı karakterler
- 35.02 — B sınıfı karakterler
- 35.03 — C sınıfı karakterler
- 35.04 — D sınıfı karakterler
- 35.05 — Karakter öneminin belirlenmesi
- 35.06 — D sınıfından C sınıfına geçiş
- 35.07 — C sınıfından B sınıfına geçiş
- 35.08 — B sınıfından A sınıfına geçiş
- 35.09 — Terfi geçmişi
- 35.10 — Önem sınıfına bağlı hikâye koruması
- 35.11 — Önem sınıfı ile becerilerin birbirinden ayrılması

## 36 — Karakter statları ve kişisel durumları

- 36.01 — Temel karakter statları
- 36.02 — Stat sınırları
- 36.03 — Statların geliştirilmesi
- 36.04 — Karakter deneyimi
- 36.05 — Karakter becerileri
- 36.06 — Temel sadakat
- 36.07 — Güncel sadakat
- 36.08 — Memnuniyet
- 36.09 — Temel itibar
- 36.10 — Güncel sosyal konum
- 36.11 — Kişisel servet
- 36.12 — Karakterin görev yapabilirliği
- 36.13 — Statların oyun sistemlerine etkileri
- 36.14 — Statların oyuncuya sunulması

## 37 — Karakter yaşam döngüsü

- 37.01 — Hayatta olma durumu
- 37.02 — Hafif yaralanma
- 37.03 — Ağır yaralanma
- 37.04 — Kalıcı yaralanma
- 37.05 — Görev yapamaz hâle gelme
- 37.06 — Esir alınma
- 37.07 — Esaret konumu
- 37.08 — Esaretten kurtulma
- 37.09 — İyileşme
- 37.10 — Yaşlanma
- 37.11 — Ölüm
- 37.12 — Karakterin ölümünün görevlerine etkisi
- 37.13 — Karakterin ölümünün mülklerine etkisi
- 37.14 — Karakterin ölümünün ilişkilerine etkisi
- 37.15 — Ölen karakterin geçmiş kayıtları

## 38 — Karakter ilişkileri

- 38.01 — İki karakter arasındaki ilişkiler
- 38.02 — Dostluk
- 38.03 — Düşmanlık
- 38.04 — Güven
- 38.05 — Saygı
- 38.06 — Kişisel anlaşmazlıklar
- 38.07 — Ticari ilişkiler
- 38.08 — Askerî ilişkiler
- 38.09 — Siyasi ilişkiler
- 38.10 — Aile ilişkileri
- 38.11 — Oyuncuyla ilişkiler
- 38.12 — İlişkilerin değişim nedenleri
- 38.13 — İlişkilerin diğer sistemlere etkileri
- 38.14 — İlişki geçmişi
- 38.15 — İlişkilerin görsel sunumu

## 39 — Karakter davranışları

- 39.01 — Kişisel hedefler
- 39.02 — Günlük davranışlar
- 39.03 — Çalışma davranışları
- 39.04 — Görev davranışları
- 39.05 — Ticari kararlar
- 39.06 — Askerî kararlar
- 39.07 — Siyasi kararlar
- 39.08 — Seyahat kararları
- 39.09 — İlişki tepkileri
- 39.10 — Oyuncu kararlarına tepki
- 39.11 — Anlaşmazlık davranışları
- 39.12 — Uzlaşma davranışları
- 39.13 — Yetkilerine uygun karar verme
- 39.14 — Karakterin bildiklerine göre hareket etmesi
- 39.15 — Karakterlerin bağımsız faaliyetleri

## 40 — Aile sistemi

- 40.01 — Aile kimliği
- 40.02 — Aile üyeleri
- 40.03 — Kan bağı
- 40.04 — Evlilik bağı
- 40.05 — Aile reisi
- 40.06 — Aile devamlılığı
- 40.07 — Aile serveti
- 40.08 — Aile mülkleri
- 40.09 — Aile itibarı
- 40.10 — Aile onuru
- 40.11 — Aile ilişkileri
- 40.12 — Aile üyelerinin ölümü
- 40.13 — Aile reisinin değişmesi
- 40.14 — Miras
- 40.15 — Aile ve hane üyeliğinin ayrılması

## 41 — Hane ve hanedan yapıları

- 41.01 — Hane kimliği
- 41.02 — Hane üyeleri
- 41.03 — Hane lideri
- 41.04 — Hane serveti
- 41.05 — Hane mülkleri
- 41.06 — Hane siyasi konumu
- 41.07 — Hanedan devamlılığı
- 41.08 — Liderlik devri
- 41.09 — Halef belirleme
- 41.10 — Özel mülk mirası
- 41.11 — Devlet görevlerinin mirastan ayrılması
- 41.12 — Hizmete bağlı mülk tahsisleri
- 41.13 — Hanenin dağılması
- 41.14 — Hanenin tarihsel kaydının korunması

## 42 — Yoldaşlar ve yakın çevre

- 42.01 — Yoldaş bulma
- 42.02 — Yoldaş edinme
- 42.03 — Yoldaş ilişkileri
- 42.04 — Yoldaş yetenekleri
- 42.05 — Yoldaş ekipmanları
- 42.06 — Yoldaşların oyuncuyla seyahat etmesi
- 42.07 — Yoldaşların görevlendirilmesi
- 42.08 — Yoldaşların komutan olması
- 42.09 — Yoldaşların yönetici olması
- 42.10 — Yoldaşların ticari görevlere atanması
- 42.11 — Yoldaşların diplomatik görevlere atanması
- 42.12 — Yoldaşların başka konumlarda bulunması
- 42.13 — Yoldaşların yaralanması
- 42.14 — Yoldaşların esir düşmesi
- 42.15 — Yoldaşların organizasyondan ayrılması

## 43 — Oyuncu organizasyonu

- 43.01 — Oyuncunun yakın grubu — Party
- 43.02 — Hane halkı — Household
- 43.03 — Ordu — Army
- 43.04 — Yerleşimler — Settlements
- 43.05 — Mülkler — Estates
- 43.06 — Üretim — Production
- 43.07 — Ticaret — Trade
- 43.08 — Diplomasi — Diplomacy
- 43.09 — Organizasyon üyeliği
- 43.10 — Üyelik türleri
- 43.11 — Üyeliğin başlatılması
- 43.12 — Üyeliğin sonlandırılması
- 43.13 — Karakterin birden fazla kola üyeliği
- 43.14 — Organizasyon hiyerarşisi
- 43.15 — Organizasyonun büyümesi
- 43.16 — Organizasyonun dağılması
- 43.17 — Organizasyonun oyuncuya sunulması

## 44 — Görevlendirme ve yetki sistemi

- 44.01 — Görev kimliği
- 44.02 — Görev türü
- 44.03 — Görevlendirilen karakter
- 44.04 — Görev hedefi
- 44.05 — Görevin başlangıç zamanı
- 44.06 — Görevin durumu
- 44.07 — Yetki türü
- 44.08 — Yetki kapsamı
- 44.09 — Yardımcı yönetici
- 44.10 — Yönetici
- 44.11 — Tam yetkili temsilci
- 44.12 — Fiziksel bulunma gereksinimi
- 44.13 — Uzaktan görev yapabilme
- 44.14 — Birden fazla göreve atanma
- 44.15 — Görev çakışmaları
- 44.16 — Görev devri
- 44.17 — Görev iptali
- 44.18 — Görevlinin bağımsız karar sınırları

# F — Siyaset, devletler ve diplomasi

## 45 — Devletler

- 45.01 — Devlet kimliği
- 45.02 — Devlet adı
- 45.03 — Devlet bayrağı
- 45.04 — Devlet amblemi
- 45.05 — Devlet kültürü
- 45.06 — Devlet dinî profili
- 45.07 — Devlet yönetim yapısı
- 45.08 — Devlet başkanı
- 45.09 — Devlet görevlileri
- 45.10 — Devlet toprakları
- 45.11 — Devlet şehirleri
- 45.12 — Devlet nüfusu
- 45.13 — Devlet hazinesi
- 45.14 — Devlet ekonomisi
- 45.15 — Devlet orduları
- 45.16 — Devletin askerî gücü
- 45.17 — Devletin siyasi gücü
- 45.18 — Toprak kazanımı
- 45.19 — Toprak kaybı
- 45.20 — Devletin yıkılması
- 45.21 — Yeni devlet oluşumu
- 45.22 — Devletlerin alternatif tarih içerisindeki gelişimi

## 46 — Devlet yönetimi

- 46.01 — Hükümdarlık
- 46.02 — Bölgesel yönetim
- 46.03 — Şehir yönetimi
- 46.04 — Askerî yetkiler
- 46.05 — İdari yetkiler
- 46.06 — Mali yetkiler
- 46.07 — Diplomatik yetkiler
- 46.08 — Görev dağılımı
- 46.09 — Unvanlar
- 46.10 — Makamlar
- 46.11 — Devlet hizmeti
- 46.12 — Atamalar
- 46.13 — Görevden almalar
- 46.14 — Vergi toplama
- 46.15 — Devlet harcamaları
- 46.16 — Devlet politikaları
- 46.17 — Yönetim kararlarının uygulanması

## 47 — Hizipler ve yerel güç çevreleri

- 47.01 — Tüccar güç çevreleri
- 47.02 — Askerî güç çevreleri
- 47.03 — Dinî güç çevreleri
- 47.04 — Lonca ve zanaatkâr çevreleri
- 47.05 — Şehir ileri gelenleri
- 47.06 — Himaye ve hane çevreleri
- 47.07 — Aşiret ve göçebe çevreleri
- 47.08 — Güç çevresi liderleri
- 47.09 — Güç çevresi üyeleri
- 47.10 — Alt güç çevreleri
- 47.11 — Çoklu üyelik
- 47.12 — Üyelerden kaynaklanan nüfuz
- 47.13 — Gerçek ekonomik güç
- 47.14 — Gerçek askerî güç
- 47.15 — Güç çevrelerinin tutumları
- 47.16 — Siyasi baskı
- 47.17 — Oyuncuyla ilişkiler
- 47.18 — Devletle ilişkiler

## 48 — İç siyaset

- 48.01 — Yerel güç dengeleri
- 48.02 — Şehir ileri gelenlerinin beklentileri
- 48.03 — Tüccarların beklentileri
- 48.04 — Askerî çevrelerin beklentileri
- 48.05 — Yönetim kararlarına verilen tepkiler
- 48.06 — Yerel memnuniyetsizlik
- 48.07 — Yerel anlaşmazlıklar
- 48.08 — Çıkar farklılıkları
- 48.09 — Talepler
- 48.10 — Müzakereler
- 48.11 — Uzlaşma
- 48.12 — Siyasi baskı oluşumu
- 48.13 — İsyan hazırlığı için güç ve gerekçe değerlendirmesi
- 48.14 — Yerel siyasetin ekonomik etkileri
- 48.15 — Yerel siyasetin yönetim üzerindeki etkileri

## 49 — Din ve mezhep

- 49.01 — Din kimliği
- 49.02 — Mezhep kimliği
- 49.03 — Din ve mezhep ilişkisi
- 49.04 — Karakterlerin dinî aidiyetleri
- 49.05 — Karakterlerin mezhep aidiyetleri
- 49.06 — Şehirlerin dinî profilleri
- 49.07 — Bölgelerin dinî profilleri
- 49.08 — Devletlerin dinî profilleri
- 49.09 — Dinî topluluklar
- 49.10 — Dinî kurumlar
- 49.11 — Dinî politikalar
- 49.12 — Tanınma durumları
- 49.13 — Hoşgörü ve kısıtlama durumları
- 49.14 — Yerel uygulama farklılıkları
- 49.15 — Dinî bağlamın olaylarla ilişkisi

## 50 — Diplomatik ilişkiler

- 50.01 — Devletler arası ilişkiler
- 50.02 — Diplomatik ilişki durumları
- 50.03 — İlişkileri değiştiren nedenler
- 50.04 — Diplomatik eylemler
- 50.05 — Diplomatik teklifler
- 50.06 — Teklif kabulü
- 50.07 — Teklif reddi
- 50.08 — Diplomatik müzakere
- 50.09 — İttifaklar
- 50.10 — Barış anlaşmaları
- 50.11 — Ticaret anlaşmaları
- 50.12 — Geçiş anlaşmaları
- 50.13 — Anlaşma şartları
- 50.14 — Anlaşmaların uygulanması
- 50.15 — Anlaşmaların sona ermesi
- 50.16 — Diplomatik ilişki geçmişi

## 51 — Elçiler, ulaklar ve haberleşme

- 51.01 — Elçi seçimi
- 51.02 — Elçi atama
- 51.03 — Elçinin yetkileri
- 51.04 — Elçinin görevi
- 51.05 — Mesaj oluşturma
- 51.06 — Mesajın kaynağı
- 51.07 — Mesajın alıcısı
- 51.08 — Mesajın gönderilmesi
- 51.09 — Elçinin seyahati
- 51.10 — Ulağın seyahati
- 51.11 — Mesajın ulaşması
- 51.12 — Mesajın teslim edilmesi
- 51.13 — Mesajlara cevap verilmesi
- 51.14 — Haberleşme gecikmesi
- 51.15 — Görevin tamamlanması

## 52 — Raporlar ve bilgi sistemi

- 52.01 — Rapor kaynağı
- 52.02 — Rapor konusu
- 52.03 — Gözlem türü
- 52.04 — Bilginin kesinliği
- 52.05 — Raporun ayrıntı düzeyi
- 52.06 — Rapor kalitesi
- 52.07 — Gözlem zamanı
- 52.08 — Gönderilme zamanı
- 52.09 — Ulaşma zamanı
- 52.10 — Bilginin eskimesi
- 52.11 — Şehir raporları
- 52.12 — Ekonomi raporları
- 52.13 — Üretim raporları
- 52.14 — Ticaret raporları
- 52.15 — Askerî raporlar
- 52.16 — Diplomatik raporlar
- 52.17 — Karakterlerin bildikleri
- 52.18 — Oyuncunun bildikleri
- 52.19 — Gerçek oyun durumunun raporlardan ayrılması

## 53 — Devletler arası savaş ve strateji

- 53.01 — Savaş nedenleri
- 53.02 — Savaş ilanı
- 53.03 — Savaş hedefleri
- 53.04 — Savaşa katılan taraflar
- 53.05 — Müttefiklerin katılımı
- 53.06 — Ordu seferberliği
- 53.07 — Sefer hedefleri
- 53.08 — Şehirlerin askerî önemi
- 53.09 — Bölgelerin askerî önemi
- 53.10 — Toprak savunması
- 53.11 — Şehir kuşatmaları
- 53.12 — Toprak işgali
- 53.13 — Savaşın ekonomik etkileri
- 53.14 — Savaşın siyasi etkileri
- 53.15 — Savaşın diplomatik etkileri
- 53.16 — Savaşın sona ermesi
- 53.17 — Barış şartları
- 53.18 — Savaş sonrası dünya değişimleri

# G — Ordular, askerî organizasyon ve lojistik

## 54 — Ordu sistemi

- 54.01 — Ordu kimliği
- 54.02 — Ordu adı
- 54.03 — Ordu sahibi
- 54.04 — Ordu kontrol yetkisi
- 54.05 — Ordu komutanı
- 54.06 — Ordu üyeleri
- 54.07 — Ordu büyüklüğü
- 54.08 — Ordu kapasitesi
- 54.09 — Ordu içerisindeki birlik grupları
- 54.10 — Ordu konumu
- 54.11 — Ordu hareket hızı
- 54.12 — Ordu hedefleri
- 54.13 — Orduların birleşmesi
- 54.14 — Orduların ayrılması
- 54.15 — Ordunun dağıtılması
- 54.16 — Ordunun dünya üzerindeki görsel temsili
- 54.17 — Ordu geçmişi

## 55 — Komuta yapısı

- 55.01 — Başkomutan
- 55.02 — Ordu komutanları
- 55.03 — Birlik komutanları
- 55.04 — Alt birlik komutanları
- 55.05 — Komuta hiyerarşisi
- 55.06 — Komutan atama
- 55.07 — Komutan değiştirme
- 55.08 — Komutan yetkileri
- 55.09 — Komutanın fiziksel konumu
- 55.10 — Komutanın askerleriyle ilişkisi
- 55.11 — Komutan yaralanması
- 55.12 — Komutan ölümü
- 55.13 — Komuta devri
- 55.14 — Komutanın savaş sırasındaki davranışı

## 56 — Asker temini

- 56.01 — Asker temin kaynakları
- 56.02 — Şehirlerden asker toplama
- 56.03 — Yerleşimlerden asker toplama
- 56.04 — Gönüllü askerler
- 56.05 — Hizmete bağlı askerler
- 56.06 — Tımarlı askerler
- 56.07 — Paralı askerler
- 56.08 — Mevcut askerî kurumlardan temin
- 56.09 — Temin yetkisi
- 56.10 — Temin edilebilir asker sayısı
- 56.11 — Asker temin maliyeti
- 56.12 — Asker temin kayıtları
- 56.13 — Askerlerin kökeni
- 56.14 — Askerlerin orduya katılması
- 56.15 — Temin kaynaklarının yenilenmesi

## 57 — Asker sınıfları

- 57.01 — Hafif piyade
- 57.02 — Ağır piyade
- 57.03 — Kılıçlı piyade
- 57.04 — Mızraklı piyade
- 57.05 — Kalkanlı piyade
- 57.06 — Okçu
- 57.07 — Ateşli silahlı piyade
- 57.08 — Hafif süvari
- 57.09 — Ağır süvari
- 57.10 — Mızraklı süvari
- 57.11 — Kılıçlı süvari
- 57.12 — Atlı okçu
- 57.13 — Topçu
- 57.14 — Özel askerî sınıflar
- 57.15 — Devletlere özgü asker tipleri
- 57.16 — Bölgelere özgü asker tipleri
- 57.17 — Asker sınıfının savaş rolü
- 57.18 — Asker sınıfının ekipman izinleri
- 57.19 — Asker sınıfları arasındaki avantaj ve dezavantajlar

## 58 — Bireysel asker yapısı

- 58.01 — Asker kimliği
- 58.02 — Bağlı olduğu birlik
- 58.03 — Asker sınıfı
- 58.04 — Asker temin kaynağı
- 58.05 — Asker deneyimi
- 58.06 — Asker eğitimi
- 58.07 — Asker ekipmanları
- 58.08 — Asker sağlık durumu
- 58.09 — Asker yaşam durumu
- 58.10 — Asker yaralanması
- 58.11 — Asker ölümü
- 58.12 — Askerin esir düşmesi
- 58.13 — Askerin birlikten ayrılması
- 58.14 — Asker geçmişinin korunması
- 58.15 — Kampanyadaki asker ile savaştaki asker arasındaki bağlantı

## 59 — Birlik grupları

- 59.01 — Birlik kimliği
- 59.02 — Birlik adı
- 59.03 — Birlik türü
- 59.04 — Birlik mevcudu
- 59.05 — Birlik komutanı
- 59.06 — Birlik askerleri
- 59.07 — Birlik deneyimi
- 59.08 — Birlik eğitimi
- 59.09 — Birlik ekipman dağılımı
- 59.10 — Birlik morali
- 59.11 — Birlik disiplini
- 59.12 — Birlik yorgunluğu
- 59.13 — Birliklerin birleştirilmesi
- 59.14 — Birliklerin bölünmesi
- 59.15 — Askerlerin birlikler arasında aktarılması
- 59.16 — Birliklerin yeniden düzenlenmesi

## 60 — Asker eğitimi ve gelişimi

- 60.01 — Temel eğitim
- 60.02 — Savaş deneyimi
- 60.03 — Silah kullanma becerisi
- 60.04 — Yakın dövüş becerisi
- 60.05 — Menzilli savaş becerisi
- 60.06 — Binicilik
- 60.07 — Formasyon disiplini
- 60.08 — Birlik koordinasyonu
- 60.09 — Eğitim alanları
- 60.10 — Eğitmenler
- 60.11 — Eğitim süresi
- 60.12 — Eğitim maliyeti
- 60.13 — Asker sınıfı değişimleri
- 60.14 — Asker terfileri
- 60.15 — Eğitimin savaş davranışına etkisi

## 61 — Ordu lojistiği

- 61.01 — Asker yiyecekleri
- 61.02 — Hayvan yemleri
- 61.03 — Mühimmat
- 61.04 — Yedek ekipmanlar
- 61.05 — Taşıma kapasitesi
- 61.06 — Erzak tüketimi
- 61.07 — Erzak satın alma
- 61.08 — Şehirden orduya mal aktarımı
- 61.09 — Kervandan orduya mal aktarımı
- 61.10 — Ordu stokları
- 61.11 — Erzak eksikliği
- 61.12 — Tedarik kaynakları
- 61.13 — Tedarik kesintileri
- 61.14 — Kamp kurma
- 61.15 — Dinlenme
- 61.16 — Ordu bakım gereksinimleri
- 61.17 — Sefer lojistiği
- 61.18 — Lojistik raporları

## 62 — Askerî finans ve maaşlar

- 62.01 — Asker maaşları
- 62.02 — Komutan ödemeleri
- 62.03 — Paralı asker sözleşmeleri
- 62.04 — Ödeme tarihleri
- 62.05 — Ödeme kaynakları
- 62.06 — Ödenen miktarlar
- 62.07 — Ödenmemiş maaşlar
- 62.08 — Birlik bakım giderleri
- 62.09 — Ekipman giderleri
- 62.10 — Sefer giderleri
- 62.11 — Ordu bütçesi
- 62.12 — Askerî finans kayıtları

## 63 — Moral, disiplin ve yorgunluk

- 63.01 — Ordu morali
- 63.02 — Birlik morali
- 63.03 — Bireysel moral değerlendirmesi
- 63.04 — Moral değişim nedenleri
- 63.05 — Kampanya morali
- 63.06 — Savaş morali
- 63.07 — Askerî disiplin
- 63.08 — Emirlere uyum
- 63.09 — Formasyon disiplininin korunması
- 63.10 — Fiziksel yorgunluk
- 63.11 — Seyahat yorgunluğu
- 63.12 — Savaş yorgunluğu
- 63.13 — Dinlenme ile toparlanma
- 63.14 — Muharebeye hazır olma
- 63.15 — Moral bozulması
- 63.16 — Birliğin dağılması
- 63.17 — Yeniden toparlanma

# H — Silahlar, zırhlar, ekipmanlar ve atlar

## 64 — Silah türleri

- 64.01 — Kılıçlar
- 64.02 — Palalar
- 64.03 — Mızraklar
- 64.04 — Uzun mızraklar
- 64.05 — Süvari mızrakları
- 64.06 — Baltalar
- 64.07 — Topuzlar
- 64.08 — Hançerler
- 64.09 — Yaylar
- 64.10 — Tüfekler
- 64.11 — Tabancalar
- 64.12 — Fırlatılabilir silahlar
- 64.13 — Toplar
- 64.14 — Silahların dönemsel farklılıkları
- 64.15 — Silahların bölgesel farklılıkları
- 64.16 — Silah kullanım biçimleri

## 65 — Silahların görsel parçaları

- 65.01 — Ana gövde
- 65.02 — Bıçak geometrisi
- 65.03 — Silah ucu
- 65.04 — Sap
- 65.05 — Kabza
- 65.06 — El koruyucusu
- 65.07 — Kın
- 65.08 — Ahşap parçalar
- 65.09 — Metal parçalar
- 65.10 — Deri parçalar
- 65.11 — Bağlantı parçaları
- 65.12 — Mekanik görsel ayrıntılar
- 65.13 — Yay gövdesi
- 65.14 — Yay kirişi
- 65.15 — Ok modelleri
- 65.16 — Ateşli silah modelleri
- 65.17 — Silah süslemeleri
- 65.18 — Silah aşınma görünümü
- 65.19 — Silah malzeme kalitesi
- 65.20 — Silahın eldeki konumu
- 65.21 — Silahın vücuttaki taşıma konumu

## 66 — Silahların mekanik özellikleri

- 66.01 — Hasar türü
- 66.02 — Saldırı türü
- 66.03 — Saldırı menzili
- 66.04 — Saldırı süresi
- 66.05 — Saldırı hazırlığı
- 66.06 — Saldırı sonrası toparlanma
- 66.07 — Silah ağırlığı
- 66.08 — Silah kullanım gereksinimleri
- 66.09 — At üzerinde kullanılabilirlik
- 66.10 — Kalkanla kullanılabilirlik
- 66.11 — Mühimmat gereksinimleri
- 66.12 — Silah değiştirme
- 66.13 — Ekipman uyumluluğu
- 66.14 — Silahın ekonomik değeri
- 66.15 — Silahın üretim bağlantısı

## 67 — Zırh ve kıyafet türleri

- 67.01 — İç kıyafet katmanı
- 67.02 — Kumaş zırhlar
- 67.03 — Deri zırhlar
- 67.04 — Zincir zırhlar
- 67.05 — Plakalı zırhlar
- 67.06 — Gövde zırhları
- 67.07 — Ek zırh katmanları
- 67.08 — Omuz korumaları
- 67.09 — Kol korumaları
- 67.10 — Bacak korumaları
- 67.11 — Miğferler
- 67.12 — Başlıklar
- 67.13 — Eldivenler
- 67.14 — Ayakkabılar
- 67.15 — Çizmeler
- 67.16 — Kemerler
- 67.17 — Kaftanlar
- 67.18 — Pelerinler
- 67.19 — At zırhları
- 67.20 — Kültürel kıyafet farklılıkları

## 68 — Zırhların mekanik özellikleri

- 68.01 — Zırh koruması
- 68.02 — Korunan vücut bölgesi
- 68.03 — Zırh ağırlığı
- 68.04 — Zırh katmanları
- 68.05 — Hareket üzerindeki etkiler
- 68.06 — Hasar türlerine karşı koruma
- 68.07 — Zırh uyumluluğu
- 68.08 — Asker sınıfı kısıtlamaları
- 68.09 — Zırh kalitesi
- 68.10 — Zırhın ekonomik değeri
- 68.11 — Zırh üretimi

## 69 — Kalkanlar

- 69.01 — Kalkan türleri
- 69.02 — Kalkan biçimleri
- 69.03 — Kalkan boyutları
- 69.04 — Kalkan malzemeleri
- 69.05 — Kalkan desenleri
- 69.06 — Kalkan amblemleri
- 69.07 — Kalkan tutuşu
- 69.08 — Kalkan taşıma konumu
- 69.09 — Kalkanla savunma
- 69.10 — Kalkan koruma alanı
- 69.11 — Kalkan ve silah uyumluluğu
- 69.12 — Kalkan animasyonları
- 69.13 — Kalkanın hasar geri bildirimi

## 70 — Atlar ve binekler

- 70.01 — At kimliği
- 70.02 — At türleri
- 70.03 — At boyutu
- 70.04 — At hızı
- 70.05 — At ivmelenmesi
- 70.06 — At dayanıklılığı
- 70.07 — At sağlığı
- 70.08 — At hareket kabiliyeti
- 70.09 — Atın dönüş davranışı
- 70.10 — Atın durması
- 70.11 — Atın yeniden hızlanması
- 70.12 — At yaralanması
- 70.13 — At ölümü
- 70.14 — Süvarinin attan düşmesi
- 70.15 — At ile süvari arasındaki bağlantı
- 70.16 — At ekipmanları
- 70.17 — Eyer
- 70.18 — Dizgin
- 70.19 — Üzengi
- 70.20 — At örtüleri
- 70.21 — At zırhı
- 70.22 — Atların ekonomik değeri

## 71 — Ekipman yönetimi

- 71.01 — Ekipman tanımı
- 71.02 — Benzersiz ekipman örneği
- 71.03 — Ekipman sahibi
- 71.04 — Ekipman edinme
- 71.05 — Ekipman satın alma
- 71.06 — Ekipman dağıtma
- 71.07 — Ekipman değiştirme
- 71.08 — Ana silah yuvası
- 71.09 — İkincil silah yuvası
- 71.10 — Yan silah yuvası
- 71.11 — Fırlatma silahı yuvası
- 71.12 — Mühimmat yuvası
- 71.13 — Özel ekipman yuvası
- 71.14 — Zırh katmanları
- 71.15 — Kalkan yuvası
- 71.16 — Binek yuvası
- 71.17 — Ekipman üretim kalitesi
- 71.18 — Ekipman uyumluluğu
- 71.19 — Askerin ekipmanlarının kalıcılığı
- 71.20 — Ekipmanların savaş sonrası durumu

# I — Savaş ve taktiksel oynanış

## 72 — Savaşın başlatılması

- 72.01 — Savaş nedenleri
- 72.02 — Savaşa giren taraflar
- 72.03 — Saldıran taraf
- 72.04 — Savunan taraf
- 72.05 — Savaş türü
- 72.06 — Savaş konumu
- 72.07 — Katılan ordular
- 72.08 — Katılan komutanlar
- 72.09 — Katılan asker grupları
- 72.10 — Savaş başlangıç koşulları
- 72.11 — Kampanya durumunun savaşa aktarılması
- 72.12 — Savaş öncesi taraf bilgilerinin sunulması
- 72.13 — Savaşa girmeden geri çekilme

## 73 — Savaş alanı tasarımı

- 73.01 — Savaş alanı boyutları
- 73.02 — Savaş alanı sınırları
- 73.03 — Arazi geometrisi
- 73.04 — Yükseklik farklılıkları
- 73.05 — Tepeler
- 73.06 — Vadiler
- 73.07 — Ormanlar
- 73.08 — Açık alanlar
- 73.09 — Kayalıklar
- 73.10 — Nehirler
- 73.11 — Geçiş noktaları
- 73.12 — Yollar
- 73.13 — Doğal engeller
- 73.14 — Yapay engeller
- 73.15 — Görüş alanları
- 73.16 — Hareket alanları
- 73.17 — Orduların başlangıç bölgeleri
- 73.18 — Savaş alanı çevre detayları
- 73.19 — Savaş alanının dünya coğrafyasıyla ilişkisi
- 73.20 — Farklı arazilerin taktiksel değeri

## 74 — Savaş sektörleri

- 74.01 — Sektör kimliği
- 74.02 — Sektör sayısı
- 74.03 — Merkez sektörü
- 74.04 — Sağ sektör
- 74.05 — Sol sektör
- 74.06 — Sektörlerin fiziksel sınırları
- 74.07 — Sektörler arası mesafeler
- 74.08 — Sektörlerdeki asker dağılımı
- 74.09 — Sektörlerin savaş durumu
- 74.10 — Sektörler arası birlik aktarımı
- 74.11 — Sektörler arası takviye
- 74.12 — Sektör sonuçları
- 74.13 — Sektörlerin genel savaş sonucuyla ilişkisi
- 74.14 — Sektör görüntüleme ve kamera geçişi

## 75 — Savaş öncesi konuşlandırma

- 75.01 — Birliklerin listelenmesi
- 75.02 — Birlik seçimi
- 75.03 — Konuşlandırma bölgeleri
- 75.04 — Birlik konumu belirleme
- 75.05 — Birlik yönü belirleme
- 75.06 — Başlangıç formasyonu
- 75.07 — Birlikler arası mesafe
- 75.08 — Sektörlere asker yerleştirme
- 75.09 — Yedek birlikler
- 75.10 — Konuşlandırma önizlemesi
- 75.11 — Geçersiz konuşlandırma kontrolü
- 75.12 — Konuşlandırmanın onaylanması
- 75.13 — Konuşlandırmadan aktif savaşa geçiş

## 76 — Formasyonlar

- 76.01 — Hat dizilişi
- 76.02 — Çift hat
- 76.03 — Derin hat
- 76.04 — Kol dizilişi
- 76.05 — Kama dizilişi
- 76.06 — Kare diziliş
- 76.07 — Sıkı diziliş
- 76.08 — Gevşek diziliş
- 76.09 — Dağınık diziliş
- 76.10 — Formasyon genişliği
- 76.11 — Formasyon derinliği
- 76.12 — Askerler arası boşluk
- 76.13 — Sıra düzeni
- 76.14 — Formasyon yönü
- 76.15 — Formasyon değiştirme
- 76.16 — Formasyon dönüşü
- 76.17 — Hareket sırasında formasyonu koruma
- 76.18 — Savaş sırasında formasyonu koruma
- 76.19 — Bozulan formasyonu yeniden kurma
- 76.20 — Ölen askerlerin oluşturduğu boşluklar
- 76.21 — Arazinin formasyona etkisi
- 76.22 — Formasyonun savaş üzerindeki etkisi

## 77 — Savaş emirleri

- 77.01 — Belirlenen noktaya hareket
- 77.02 — İlerleme
- 77.03 — Durma
- 77.04 — Konumu koruma
- 77.05 — Saldırma
- 77.06 — Belirli hedefe saldırma
- 77.07 — Geri çekilme
- 77.08 — Yeniden toplanma
- 77.09 — Hücum
- 77.10 — Savunmaya geçme
- 77.11 — Formasyonu koruma
- 77.12 — Formasyon değiştirme
- 77.13 — Yön değiştirme
- 77.14 — Ateş serbest
- 77.15 — Ateşi durdurma
- 77.16 — Uygun birliklerle atış yapıp geri çekilme
- 77.17 — Komutanı takip etme
- 77.18 — Birden fazla birliğe ortak emir
- 77.19 — Emirlerin iptal edilmesi
- 77.20 — Çakışan emirler
- 77.21 — Emrin tamamlanması
- 77.22 — Emrin gerçekleştirilememesi

## 78 — Asker hareketleri

- 78.01 — Yürüme
- 78.02 — Koşma
- 78.03 — Hızlanma
- 78.04 — Yavaşlama
- 78.05 — Durma
- 78.06 — Dönme
- 78.07 — Yan hareket
- 78.08 — Geri hareket
- 78.09 — Hedefe yaklaşma
- 78.10 — Engel aşma davranışı
- 78.11 — Diğer askerlerden kaçınma
- 78.12 — Askerler arasındaki mesafe
- 78.13 — Sıkışma durumları
- 78.14 — Eğimli arazide hareket
- 78.15 — Formasyon içindeki konumu takip etme
- 78.16 — Yaralı asker hareketi
- 78.17 — Kaçan asker hareketi

## 79 — Yakın dövüş

- 79.01 — Rakip belirleme
- 79.02 — Rakibe yönelme
- 79.03 — Saldırı mesafesine yaklaşma
- 79.04 — Saldırı hazırlığı
- 79.05 — Savurma saldırısı
- 79.06 — Saplama saldırısı
- 79.07 — Saldırı zamanlaması
- 79.08 — Saldırı temas kontrolü
- 79.09 — Vuruş
- 79.10 — Iskalama
- 79.11 — Saldırı engelleme
- 79.12 — Kalkanla savunma
- 79.13 — Silahla savunma
- 79.14 — Karşı saldırı davranışı
- 79.15 — Saldırı sonrası toparlanma
- 79.16 — Hedef değiştirme
- 79.17 — Birden fazla rakiple etkileşim
- 79.18 — Hasar hesaplama
- 79.19 — Vuruş tepkileri

## 80 — Menzilli savaş

- 80.01 — Menzilli hedef seçimi
- 80.02 — Hedef görüş kontrolü
- 80.03 — Atış hazırlığı
- 80.04 — Nişan alma davranışı
- 80.05 — Atış
- 80.06 — Mermi veya ok hareketi
- 80.07 — Menzil kontrolü
- 80.08 — İsabet kontrolü
- 80.09 — Mühimmat tüketimi
- 80.10 — Yeniden doldurma animasyonu
- 80.11 — Atış sıklığı
- 80.12 — Hareket hâlinde atış
- 80.13 — Atış için durma
- 80.14 — Toplu atış
- 80.15 — Mühimmat tükenmesi
- 80.16 — Yakın tehdide karşı davranış
- 80.17 — Menzilli birliğin yakın dövüşe geçmesi

## 81 — Süvari savaşı

- 81.01 — Süvari hareketi
- 81.02 — Süvari hızlanması
- 81.03 — Süvari dönüşleri
- 81.04 — Atlı formasyon
- 81.05 — Süvari hücumu
- 81.06 — Hücum başlangıcı
- 81.07 — Hücum sırasında hedef seçimi
- 81.08 — Hücum teması
- 81.09 — Hücum sonrası hareket
- 81.10 — Süvarilerin yeniden toplanması
- 81.11 — At üstünde kılıç kullanımı
- 81.12 — At üstünde mızrak kullanımı
- 81.13 — At üstünde menzilli silah kullanımı
- 81.14 — Süvari-piyade etkileşimi
- 81.15 — Süvari-süvari etkileşimi
- 81.16 — Süvari ve arazi ilişkisi
- 81.17 — Attan düşme davranışı
- 81.18 — Binicisiz at davranışı

## 82 — Savaş fiziği ve çarpışmalar

- 82.01 — Asker-asker çarpışması
- 82.02 — Asker-at çarpışması
- 82.03 — At-at çarpışması
- 82.04 — Silah-asker teması
- 82.05 — Silah-kalkan teması
- 82.06 — Silah-çevre teması
- 82.07 — Mermi-nesne teması
- 82.08 — Arazi temasları
- 82.09 — Engel temasları
- 82.10 — Askerlerin birbirinin içine geçmesini önleme
- 82.11 — Çarpışma tepkileri
- 82.12 — Düşme fiziği
- 82.13 — Ölü askerlerin fiziksel durumu
- 82.14 — Fizik hesaplamalarının kararlılığı

## 83 — Savaş dengesi

- 83.01 — Piyade-piyade dengesi
- 83.02 — Piyade-süvari dengesi
- 83.03 — Süvari-süvari dengesi
- 83.04 — Menzilli-yakın dövüş dengesi
- 83.05 — Zırhlı-zırhsız asker dengesi
- 83.06 — Eğitimli-eğitimsiz asker dengesi
- 83.07 — Sayısal üstünlük
- 83.08 — Konumsal üstünlük
- 83.09 — Arazi avantajları
- 83.10 — Formasyon avantajları
- 83.11 — Hareket avantajları
- 83.12 — Yorgunluk etkileri
- 83.13 — Moral etkileri
- 83.14 — Oyuncu kararlarının savaş üzerindeki ağırlığı
- 83.15 — Her durumda üstün olan stratejilerin denetlenmesi
- 83.16 — Savaş süresi ve temposu

## 84 — Kuşatma savaşları

- 84.01 — Kuşatmanın başlaması
- 84.02 — Kuşatma alanı
- 84.03 — Kale savunması
- 84.04 — Şehir surları
- 84.05 — Şehir kapıları
- 84.06 — Savunma kuleleri
- 84.07 — Savunmacı birliklerin yerleşimi
- 84.08 — Saldıran birliklerin yerleşimi
- 84.09 — Kuşatma araçları
- 84.10 — Kuşatma topları
- 84.11 — Savunma yapılarının hasar durumları
- 84.12 — Sur ve kapı geçişleri
- 84.13 — Şehir içi savaş alanları
- 84.14 — Garnizon davranışları
- 84.15 — Kuşatma lojistiği
- 84.16 — Kuşatmanın sona ermesi

## 85 — Savaşın sona ermesi

- 85.01 — Zafer koşulları
- 85.02 — Yenilgi koşulları
- 85.03 — Geri çekilme
- 85.04 — Teslim olma
- 85.05 — Savaşın durdurulması
- 85.06 — Tarafların kayıpları
- 85.07 — Ölen askerler
- 85.08 — Yaralanan askerler
- 85.09 — Esir alınan askerler
- 85.10 — Esir alınan karakterler
- 85.11 — Kaybedilen ekipmanlar
- 85.12 — Elde edilen ganimetler
- 85.13 — Kazanılan deneyim
- 85.14 — Savaş sonucu raporu
- 85.15 — Sonucun ordu durumuna aktarılması
- 85.16 — Sonucun karakterlere aktarılması
- 85.17 — Sonucun dünya haritasına aktarılması
- 85.18 — Sonucun siyasete ve ekonomiye aktarılması
- 85.19 — Kampanyaya dönüş

# J — Asker, karakter ve çevre modelleri

## 86 — İnsan anatomisi ve modelleri

- 86.01 — Genel vücut oranları
- 86.02 — Baş
- 86.03 — Yüz
- 86.04 — Gözler
- 86.05 — Burun
- 86.06 — Ağız
- 86.07 — Kulaklar
- 86.08 — Çene
- 86.09 — Boyun
- 86.10 — Gövde
- 86.11 — Omuzlar
- 86.12 — Üst kollar
- 86.13 — Ön kollar
- 86.14 — Dirsekler
- 86.15 — Eller
- 86.16 — Parmaklar
- 86.17 — Kalça
- 86.18 — Üst bacaklar
- 86.19 — Dizler
- 86.20 — Alt bacaklar
- 86.21 — Ayaklar
- 86.22 — Eklem bağlantıları
- 86.23 — Vücut çeşitliliği
- 86.24 — Yaşa bağlı görünüm farklılıkları
- 86.25 — Boy ve yapısal farklılıklar

## 87 — Karakter yüzleri ve kimlik görünümü

- 87.01 — Yüz geometrileri
- 87.02 — Yüz oranları
- 87.03 — Ten renkleri
- 87.04 — Saç biçimleri
- 87.05 — Saç renkleri
- 87.06 — Sakallar
- 87.07 — Bıyıklar
- 87.08 — Kaşlar
- 87.09 — Yüz ifadeleri
- 87.10 — Yaşlılık ayrıntıları
- 87.11 — Yara izleri
- 87.12 — Karakter portreleri
- 87.13 — Karakterlerin görsel olarak birbirinden ayırt edilmesi
- 87.14 — Önemli karakterlerin özgün görünümleri

## 88 — Asker görünüm sistemi

- 88.01 — Piyade silüeti
- 88.02 — Süvari silüeti
- 88.03 — Okçu silüeti
- 88.04 — Tüfekli asker silüeti
- 88.05 — Komutan silüeti
- 88.06 — Hafif ve ağır asker görünüm farkları
- 88.07 — Devletlere özgü üniformalar
- 88.08 — Kültürlere özgü kıyafetler
- 88.09 — Asker ekipmanlarının görünür olması
- 88.10 — Askerler arası görsel çeşitlilik
- 88.11 — Birlik içi görsel tutarlılık
- 88.12 — Renk dağılımları
- 88.13 — Kumaş ayrıntıları
- 88.14 — Metal ayrıntıları
- 88.15 — Zırh bağlantıları
- 88.16 — Taşınan aksesuarlar
- 88.17 — Uzak mesafeden asker sınıfının anlaşılması
- 88.18 — Asker modellerinin ekipman sistemiyle bütünleşmesi

## 89 — At anatomisi ve modelleri

- 89.01 — At gövdesi
- 89.02 — Baş
- 89.03 — Burun
- 89.04 — Kulaklar
- 89.05 — Boyun
- 89.06 — Yele
- 89.07 — Ön bacaklar
- 89.08 — Arka bacaklar
- 89.09 — Diz ve eklem bağlantıları
- 89.10 — Toynaklar
- 89.11 — Kuyruk
- 89.12 — Kas yapısının görünümü
- 89.13 — At renkleri
- 89.14 — At çeşitliliği
- 89.15 — At vücudunun orantıları
- 89.16 — Eyerin modele bağlantısı
- 89.17 — Binicinin modele bağlantısı

## 90 — Sivil insan modelleri

- 90.01 — Şehir sakinleri
- 90.02 — Köylüler
- 90.03 — Tüccarlar
- 90.04 — Zanaatkârlar
- 90.05 — İşçiler
- 90.06 — Din görevlileri
- 90.07 — Devlet görevlileri
- 90.08 — Yöneticiler
- 90.09 — Elçiler
- 90.10 — Kervan personeli
- 90.11 — Sivil kıyafetler
- 90.12 — Mesleğe özgü aksesuarlar
- 90.13 — Ekonomik konuma bağlı görsel farklılıklar
- 90.14 — Bölgesel görünüm farklılıkları

## 91 — Çevre nesneleri

- 91.01 — Sandıklar
- 91.02 — Fıçılar
- 91.03 — Çuvallar
- 91.04 — Sepetler
- 91.05 — Masalar
- 91.06 — Sandalyeler
- 91.07 — Tezgâhlar
- 91.08 — Pazar tenteleri
- 91.09 — Arabalar
- 91.10 — Taşıma araçları
- 91.11 — Üretim araçları
- 91.12 — Tarım araçları
- 91.13 — Lambalar ve fenerler
- 91.14 — Meşaleler
- 91.15 — Çitler
- 91.16 — Kapılar
- 91.17 — Bayraklar
- 91.18 — Tabelalar
- 91.19 — Askerî çadırlar
- 91.20 — Kamp nesneleri
- 91.21 — Molozlar
- 91.22 — Dekoratif çevre ayrıntıları

## 92 — Doğal çevre nesneleri

- 92.01 — Yapraklı ağaçlar
- 92.02 — İğne yapraklı ağaçlar
- 92.03 — Kurak bölge ağaçları
- 92.04 — Çalılar
- 92.05 — Çimenler
- 92.06 — Tarımsal bitkiler
- 92.07 — Küçük taşlar
- 92.08 — Büyük kayalar
- 92.09 — Kaya oluşumları
- 92.10 — Kütükler
- 92.11 — Dallar
- 92.12 — Toprak yüzey detayları
- 92.13 — Çamur yüzeyleri
- 92.14 — Kum yüzeyleri
- 92.15 — Kar yüzeyleri
- 92.16 — Nesnelerin doğal dağılımı

# K — Animasyon ve hareket kalitesi

## 93 — İnsan iskelet ve animasyon sistemi

- 93.01 — İnsan iskelet yapısı
- 93.02 — Kemik hiyerarşisi
- 93.03 — Eklem hareket sınırları
- 93.04 — Modelin iskelete bağlanması
- 93.05 — El bağlantı noktaları
- 93.06 — Silah bağlantı noktaları
- 93.07 — Kalkan bağlantı noktaları
- 93.08 — Zırh ve kıyafet bağlantıları
- 93.09 — Ayakların zemine uyumu
- 93.10 — Vücut ağırlığının aktarılması
- 93.11 — Animasyon geçişleri
- 93.12 — Animasyon katmanları
- 93.13 — Animasyon ile oyun hareketinin uyumu

## 94 — Temel insan animasyonları

- 94.01 — Boşta bekleme
- 94.02 — Nefes alma
- 94.03 — Yürüme
- 94.04 — Koşma
- 94.05 — Hızlanma
- 94.06 — Yavaşlama
- 94.07 — Durma
- 94.08 — Sağa dönme
- 94.09 — Sola dönme
- 94.10 — Geri yürüme
- 94.11 — Yan yürüme
- 94.12 — Eğilme
- 94.13 — Oturma
- 94.14 — Ayağa kalkma
- 94.15 — Eşya taşıma
- 94.16 — Yaralı yürüme
- 94.17 — Yorgun hareket

## 95 — Savaş animasyonları

- 95.01 — Silah hazır tutuşu
- 95.02 — Kılıç savurma
- 95.03 — Kılıç saplama
- 95.04 — Mızrak saldırısı
- 95.05 — Balta saldırısı
- 95.06 — Topuz saldırısı
- 95.07 — Kalkan kaldırma
- 95.08 — Kalkan indirme
- 95.09 — Savunma hareketleri
- 95.10 — Silah çekme
- 95.11 — Silah kınına koyma
- 95.12 — Silah değiştirme
- 95.13 — Yay germe
- 95.14 — Ok bırakma
- 95.15 — Tüfekle nişan alma
- 95.16 — Tüfek atış animasyonu
- 95.17 — Yeniden doldurma animasyonu
- 95.18 — Vuruş alma tepkileri
- 95.19 — Denge kaybetme
- 95.20 — Düşme
- 95.21 — Ölüm animasyonları
- 95.22 — Savaş animasyonlarının birbirine geçişleri

## 96 — At animasyonları

- 96.01 — Atın boşta durması
- 96.02 — Baş hareketleri
- 96.03 — Kulak hareketleri
- 96.04 — Kuyruk hareketleri
- 96.05 — Yürüme
- 96.06 — Tırıs
- 96.07 — Dörtnal
- 96.08 — Hızlanma
- 96.09 — Yavaşlama
- 96.10 — Durma
- 96.11 — Dönme
- 96.12 — Şahlanma
- 96.13 — Tökezleme
- 96.14 — Yaralanma tepkisi
- 96.15 — Düşme
- 96.16 — Ölüm
- 96.17 — Araziye göre ayak konumlandırma
- 96.18 — Yürüyüş biçimleri arasındaki geçişler

## 97 — Süvari animasyonları

- 97.01 — At üzerinde boşta duruş
- 97.02 — At üzerinde yürüme hareketi
- 97.03 — At üzerinde tırıs hareketi
- 97.04 — At üzerinde dörtnal hareketi
- 97.05 — Binicinin gövde salınımı
- 97.06 — Bacakların ata uyumu
- 97.07 — Ayakların üzengiye uyumu
- 97.08 — Ellerin dizginlere uyumu
- 97.09 — Atlı kılıç saldırısı
- 97.10 — Atlı mızrak saldırısı
- 97.11 — Atlı yay animasyonu
- 97.12 — At üzerinde savunma
- 97.13 — At üzerinde vuruş alma
- 97.14 — Ata binme
- 97.15 — Attan inme
- 97.16 — Attan düşme
- 97.17 — At ve insan animasyonlarının eş zamanlı çalışması

## 98 — Şehir ve çevre animasyonları

- 98.01 — Kapı açılmaları
- 98.02 — Kapı kapanmaları
- 98.03 — Şehir insanlarının yürüyüşleri
- 98.04 — Tüccar hareketleri
- 98.05 — İşçi hareketleri
- 98.06 — Zanaatkâr çalışma animasyonları
- 98.07 — Tarımsal çalışma animasyonları
- 98.08 — Kervan hareketleri
- 98.09 — Tekerlek dönüşleri
- 98.10 — Hayvan hareketleri
- 98.11 — Bayrak dalgalanmaları
- 98.12 — Kumaş hareketleri
- 98.13 — Ağaç ve bitki hareketleri
- 98.14 — Su hareketleri
- 98.15 — Ateş hareketleri
- 98.16 — Duman hareketleri

# L — Yapay zekâ ve bağımsız oyun davranışları

## 99 — Bireysel asker zekâsı

- 99.01 — Çevre algılama
- 99.02 — Dost-düşman ayrımı
- 99.03 — Hedef seçimi
- 99.04 — Hedef önceliklendirme
- 99.05 — Hedef takibi
- 99.06 — Hedef değiştirme
- 99.07 — Hareket kararı
- 99.08 — Saldırı kararı
- 99.09 — Savunma kararı
- 99.10 — Emir takibi
- 99.11 — Formasyon konumunu koruma
- 99.12 — Sıkışmadan kurtulma
- 99.13 — Tehlikeye tepki
- 99.14 — Geri çekilme kararı
- 99.15 — Moral bozulmasına tepki
- 99.16 — Gereksiz kararsızlığı önleme
- 99.17 — Davranışlar arasındaki geçişler

## 100 — Birlik zekâsı

- 100.01 — Birlik hedefleri
- 100.02 — Birlik hareketi
- 100.03 — Birlik formasyonu
- 100.04 — Birlik yönü
- 100.05 — Birlik hedef seçimi
- 100.06 — Formasyonu koruyarak savaşma
- 100.07 — Birlik koordinasyonu
- 100.08 — Birliklerin birbirini engellememesi
- 100.09 — Destek davranışı
- 100.10 — Birlikler arası mesafenin korunması
- 100.11 — Ortak saldırı davranışı
- 100.12 — Savunma davranışı
- 100.13 — Geri çekilme davranışı
- 100.14 — Yeniden toplanma
- 100.15 — Eksilen askerlerin oluşturduğu boşlukları yönetme

## 101 — Savaş komutanı zekâsı

- 101.01 — Savaş alanını değerlendirme
- 101.02 — Dost kuvvetleri değerlendirme
- 101.03 — Düşman kuvvetlerini değerlendirme
- 101.04 — Mevcut asker sınıflarını değerlendirme
- 101.05 — Araziyi değerlendirme
- 101.06 — Konuşlandırma kararı
- 101.07 — Saldırı kararı
- 101.08 — Savunma kararı
- 101.09 — Sektör yönetimi
- 101.10 — Formasyon seçimi
- 101.11 — Birliklere emir verme
- 101.12 — Yedek birlik kullanımı
- 101.13 — Değişen savaş durumuna tepki
- 101.14 — Kayıpları değerlendirme
- 101.15 — Savaştan çekilme kararı
- 101.16 — Komutanlar arası koordinasyon

## 102 — Kampanya ve ordu zekâsı

- 102.01 — Dünya üzerindeki hedefleri seçme
- 102.02 — Güzergâh seçme
- 102.03 — Tehlikeleri değerlendirme
- 102.04 — Hedef takibi
- 102.05 — Tehditlerden uzaklaşma
- 102.06 — Şehir ziyaretleri
- 102.07 — Asker temin etme
- 102.08 — Erzak tedarik etme
- 102.09 — Orduyu dinlendirme
- 102.10 — Orduyu güçlendirme
- 102.11 — Karşılaşmalara tepki
- 102.12 — Savaşlara katılma
- 102.13 — Sefer hedeflerini takip etme
- 102.14 — Değişen kampanya durumuna uyum sağlama

## 103 — Şehir yönetim zekâsı

- 103.01 — Şehir ihtiyaçlarını belirleme
- 103.02 — Gıda durumunu değerlendirme
- 103.03 — Ekonomik durumu değerlendirme
- 103.04 — Üretim sorunlarını belirleme
- 103.05 — Tedarik kararları
- 103.06 — Depo kararları
- 103.07 — Üretim kararları
- 103.08 — Şehir gelişim kararları
- 103.09 — Yerel sorunlara tepki
- 103.10 — Karakterlere görev verme
- 103.11 — Yerel anlaşmazlıkları yönetme
- 103.12 — Şehir güvenliği kararları
- 103.13 — Oyuncuya rapor verme

## 104 — Tüccar ve kervan zekâsı

- 104.01 — Şehir fiyatlarını değerlendirme
- 104.02 — Ticaret fırsatlarını belirleme
- 104.03 — Mal satın alma kararı
- 104.04 — Mal satma kararı
- 104.05 — Kervan kapasitesini değerlendirme
- 104.06 — Ticaret bütçesini yönetme
- 104.07 — Ticaret güzergâhı seçme
- 104.08 — Yolculuk riskini değerlendirme
- 104.09 — Şehir taleplerini değerlendirme
- 104.10 — Değişen fiyatlara tepki
- 104.11 — Tedarik görevlerini yerine getirme
- 104.12 — Kervan kayıplarına tepki
- 104.13 — Ticaret kararlarını mevcut bilgilerle verme

## 105 — Siyasi ve diplomatik zekâ

- 105.01 — Devlet hedefleri
- 105.02 — Devletlerin tehdit değerlendirmesi
- 105.03 — Diplomatik fırsat değerlendirmesi
- 105.04 — Anlaşma yapma kararı
- 105.05 — Anlaşma teklifine cevap
- 105.06 — Savaş kararı
- 105.07 — Barış kararı
- 105.08 — Yerel güç dengelerine tepki
- 105.09 — Karakter ve makam atamaları
- 105.10 — Devlet bütçesi kararları
- 105.11 — Askerî yatırım kararları
- 105.12 — Ekonomik yatırım kararları
- 105.13 — Oyuncunun yükselişine verilen tepkiler
- 105.14 — Bilgi gecikmesinin kararlar üzerindeki etkisi

# M — Görevler, karşılaşmalar ve kampanya ilerleyişi

## 106 — Karşılaşmalar

- 106.01 — Karşılaşmanın oluşması
- 106.02 — Karşılaşmanın tarafları
- 106.03 — Haydut karşılaşmaları
- 106.04 — Tüccar karşılaşmaları
- 106.05 — Kervan karşılaşmaları
- 106.06 — Askerî karşılaşmalar
- 106.07 — Kaçak asker karşılaşmaları
- 106.08 — Yaralı karakter karşılaşmaları
- 106.09 — Dost karakter karşılaşmaları
- 106.10 — Düşman karakter karşılaşmaları
- 106.11 — Karşılaşma seçenekleri
- 106.12 — Diyalogla çözüm
- 106.13 — Ticaretle çözüm
- 106.14 — Savaşla çözüm
- 106.15 — Karşılaşmadan uzaklaşma
- 106.16 — Karşılaşma sonuçlarının dünyaya aktarılması
- 106.17 — Karşılaşma çeşitliliği

## 107 — Görev sistemi

- 107.01 — Görev oluşturma
- 107.02 — Görev sahibi
- 107.03 — Görevi veren karakter
- 107.04 — Görev hedefleri
- 107.05 — Görev gereksinimleri
- 107.06 — Görev kabul etme
- 107.07 — Görev reddetme
- 107.08 — Görev ilerlemesi
- 107.09 — Görev aşamaları
- 107.10 — Görev süresi
- 107.11 — Görev başarısı
- 107.12 — Görev başarısızlığı
- 107.13 — Görev ödülleri
- 107.14 — Görev sonuçları
- 107.15 — Görevlerin ilişkiler üzerindeki etkileri
- 107.16 — Görevlerin ekonomi üzerindeki etkileri
- 107.17 — Görevlerin siyaset üzerindeki etkileri

## 108 — Görev türleri

- 108.01 — Askerî görevler
- 108.02 — Şehir görevleri
- 108.03 — Mahalle görevleri
- 108.04 — Üretim görevleri
- 108.05 — Hammadde tedarik görevleri
- 108.06 — Ticaret görevleri
- 108.07 — Kervan görevleri
- 108.08 — Diplomatik görevler
- 108.09 — Haber ulaştırma görevleri
- 108.10 — Muhafızlık görevleri
- 108.11 — Karakterlere yardım görevleri
- 108.12 — Anlaşmazlık çözme görevleri
- 108.13 — Yerel uzlaşma görevleri
- 108.14 — Çok aşamalı görevler
- 108.15 — Dünya durumundan doğan görevler

## 109 — Sözleşmeler

- 109.01 — Sözleşme kimliği
- 109.02 — Sözleşme tarafları
- 109.03 — Askerî hizmet sözleşmeleri
- 109.04 — Paralı asker sözleşmeleri
- 109.05 — Ticari sözleşmeler
- 109.06 — Hizmet şartları
- 109.07 — Ödeme şartları
- 109.08 — Sözleşme süresi
- 109.09 — Sözleşmenin kabul edilmesi
- 109.10 — Sözleşmenin yerine getirilmesi
- 109.11 — Sözleşme ihlali
- 109.12 — Sözleşmenin sona ermesi

## 110 — Diyalog sistemi

- 110.01 — Diyalog başlatma
- 110.02 — Konuşulan karakter
- 110.03 — Karakter hitap biçimleri
- 110.04 — Diyalog metinleri
- 110.05 — Oyuncu cevapları
- 110.06 — Koşula bağlı cevaplar
- 110.07 — İlişkilere bağlı konuşmalar
- 110.08 — Görevlere bağlı konuşmalar
- 110.09 — Ticari konuşmalar
- 110.10 — Siyasi konuşmalar
- 110.11 — Diplomatik konuşmalar
- 110.12 — Diyalog sonuçları
- 110.13 — Diyalog tekrarlarının önlenmesi
- 110.14 — Diyalogların dönemsel dil bütünlüğü

## 111 — Dünya olayları

- 111.01 — Olay oluşturma koşulları
- 111.02 — Yerel olaylar
- 111.03 — Bölgesel olaylar
- 111.04 — Devlet düzeyindeki olaylar
- 111.05 — Ekonomik olaylar
- 111.06 — Askerî olaylar
- 111.07 — Karakter olayları
- 111.08 — Siyasi olaylar
- 111.09 — Olaylara oyuncu müdahalesi
- 111.10 — Olayların sonuçları
- 111.11 — Birbirini tetikleyen olaylar
- 111.12 — Olayların geçmiş kayıtları
- 111.13 — Olayların tekrar sıklığı

## 112 — Oyuncunun yükselişi

- 112.01 — Sipahi olarak başlangıç
- 112.02 — Askerî hizmet
- 112.03 — Kişisel itibar kazanma
- 112.04 — Servet biriktirme
- 112.05 — Asker toplama
- 112.06 — Yoldaş edinme
- 112.07 — Organizasyon oluşturma
- 112.08 — Ticari güç kazanma
- 112.09 — Mülk edinme
- 112.10 — Siyasi nüfuz kazanma
- 112.11 — Beylik düzeyine yükselme
- 112.12 — Toprak yönetme
- 112.13 — Büyük ordular yönetme
- 112.14 — Bağımsız siyasi güç oluşturma
- 112.15 — Hükümdarlığa yükselme
- 112.16 — Devlet yönetme
- 112.17 — Devlet genişletme
- 112.18 — Küresel hâkimiyet hedefi

## 113 — Kampanya devamlılığı ve son oyun

- 113.01 — Kampanyanın başlangıç dengesi
- 113.02 — Erken oyun
- 113.03 — Orta oyun
- 113.04 — Geç oyun
- 113.05 — Güç arttıkça değişen sorumluluklar
- 113.06 — Büyük organizasyonların yönetimi
- 113.07 — Güç kaybı
- 113.08 — Mülk kaybı
- 113.09 — Yenilgiden sonra toparlanma
- 113.10 — Alternatif tarih oluşumu
- 113.11 — Uzun kampanyalarda ekonomik denge
- 113.12 — Uzun kampanyalarda siyasi denge
- 113.13 — Kampanya başarı koşulları
- 113.14 — Kampanya başarısızlık koşulları
- 113.15 — Oyunun yeniden oynanabilirliği
- 113.16 — Oyuncuya ait kampanya geçmişi

# N — Görsel kalite, sanat ve atmosfer

## 114 — Genel sanat yönetimi

- 114.01 — Oyunun görsel kimliği
- 114.02 — Gerçekçilik seviyesi
- 114.03 — Stilizasyon seviyesi
- 114.04 — Dönemsel görsel doğruluk
- 114.05 — Genel renk paleti
- 114.06 — Kültürel görsel farklılıklar
- 114.07 — Mimari görsel dil
- 114.08 — Askerî görsel dil
- 114.09 — Sivil görsel dil
- 114.10 — Arayüz görsel dili
- 114.11 — Dünya, şehir ve savaş görsellerinin bütünlüğü
- 114.12 — Görsel ayrıntı standardı
- 114.13 — Uzak mesafeden okunabilirlik
- 114.14 — Özgünlük

## 115 — Malzeme ve yüzeyler

- 115.01 — Demir
- 115.02 — Çelik
- 115.03 — Bronz
- 115.04 — Altın
- 115.05 — Ahşap
- 115.06 — Deri
- 115.07 — Kumaş
- 115.08 — Taş
- 115.09 — Tuğla
- 115.10 — Sıva
- 115.11 — Toprak
- 115.12 — Su
- 115.13 — Malzeme renkleri
- 115.14 — Pürüzlülük
- 115.15 — Yüzey yansıması
- 115.16 — Yüzey derinlik hissi
- 115.17 — Yıpranma ve yaşanmışlık
- 115.18 — Malzemelerin farklı ışıklardaki görünümü

## 116 — Işıklandırma

- 116.01 — Güneş ışığı
- 116.02 — Ortam ışığı
- 116.03 — Işık yönü
- 116.04 — Işık şiddeti
- 116.05 — Işık rengi
- 116.06 — Dinamik gölgeler
- 116.07 — Sabit gölgeler
- 116.08 — İnsan gölgeleri
- 116.09 — At gölgeleri
- 116.10 — Bina gölgeleri
- 116.11 — Gece ışıklandırması
- 116.12 — Şehir içi ışıklandırma
- 116.13 — İç mekân ışıklandırması
- 116.14 — Meşale ve ateş ışıkları
- 116.15 — Gölge kalitesi
- 116.16 — Işık ve malzeme uyumu

## 117 — Atmosfer ve hava

- 117.01 — Gökyüzü
- 117.02 — Bulutlar
- 117.03 — Açık hava
- 117.04 — Kapalı hava
- 117.05 — Sis
- 117.06 — Yağmur
- 117.07 — Kar
- 117.08 — Rüzgâr
- 117.09 — Toz
- 117.10 — Gün doğumu
- 117.11 — Gün batımı
- 117.12 — Gece atmosferi
- 117.13 — Mevsimsel atmosfer
- 117.14 — Bölgesel atmosfer
- 117.15 — Hava koşulları arasındaki geçişler

## 118 — Görsel efektler

- 118.01 — Silah temas efektleri
- 118.02 — Metal kıvılcımları
- 118.03 — Ateşli silah efektleri
- 118.04 — Duman
- 118.05 — Ateş
- 118.06 — Top efektleri
- 118.07 — Mermi izleri
- 118.08 — Ok hareketlerinin görünümü
- 118.09 — Toz kaldırma
- 118.10 — At hareketlerinin çevre efektleri
- 118.11 — Su sıçramaları
- 118.12 — Vuruş geri bildirimleri
- 118.13 — Yaralanma efektleri
- 118.14 — Bina hasar efektleri
- 118.15 — Yıkılma efektleri
- 118.16 — Efekt yoğunluğu
- 118.17 — Efekt süreleri
- 118.18 — Efektlerin savaş okunabilirliğine etkisi

# O — Ses ve müzik

## 119 — Müzik sistemi

- 119.01 — Ana menü müziği
- 119.02 — Dünya haritası müziği
- 119.03 — Şehir müziği
- 119.04 — Bölgesel müzikler
- 119.05 — Kültürel müzikler
- 119.06 — Savaş hazırlığı müziği
- 119.07 — Savaş müziği
- 119.08 — Zafer müziği
- 119.09 — Yenilgi müziği
- 119.10 — Gerilim müziği
- 119.11 — Müzikler arası geçiş
- 119.12 — Müzik tekrarları
- 119.13 — Oyun durumuna göre müzik seçimi

## 120 — Savaş sesleri

- 120.01 — Kılıç savurma sesleri
- 120.02 — Kılıç temas sesleri
- 120.03 — Mızrak sesleri
- 120.04 — Kalkan sesleri
- 120.05 — Zırh temas sesleri
- 120.06 — Metal çarpışmaları
- 120.07 — Yay sesleri
- 120.08 — Ok sesleri
- 120.09 — Tüfek sesleri
- 120.10 — Top sesleri
- 120.11 — Asker adımları
- 120.12 — At nalı sesleri
- 120.13 — Asker bağırışları
- 120.14 — Komutan sesleri
- 120.15 — Emir sesleri
- 120.16 — Yaralanma sesleri
- 120.17 — Ölüm sesleri
- 120.18 — Savaş kalabalığının genel sesi
- 120.19 — Uzak savaş sesleri
- 120.20 — Ses yoğunluğunun asker sayısına uyumu

## 121 — Şehir ve çevre sesleri

- 121.01 — Pazar kalabalığı
- 121.02 — İnsan konuşmaları
- 121.03 — Şehir adımları
- 121.04 — Demirci sesleri
- 121.05 — Atölye sesleri
- 121.06 — Değirmen sesleri
- 121.07 — Hayvan sesleri
- 121.08 — Araba sesleri
- 121.09 — Su sesleri
- 121.10 — Rüzgâr
- 121.11 — Yağmur
- 121.12 — Kuş sesleri
- 121.13 — Orman sesleri
- 121.14 — Kamp sesleri
- 121.15 — Ateş sesleri
- 121.16 — Gece ortam sesleri
- 121.17 — Bölgesel ses farklılıkları

## 122 — Ses mühendisliği

- 122.01 — Ses konumlandırma
- 122.02 — Mesafeye göre ses azalması
- 122.03 — Sağ-sol ses dağılımı
- 122.04 — Ses önceliklendirme
- 122.05 — Ses karıştırma
- 122.06 — Ses yüksekliği dengesi
- 122.07 — Aynı anda çalan seslerin yönetimi
- 122.08 — Tekrarlanan ses çeşitliliği
- 122.09 — Ses ile animasyon eş zamanlılığı
- 122.10 — Ses ile mekanik davranış eş zamanlılığı
- 122.11 — Arayüz sesleri
- 122.12 — Bildirim sesleri
- 122.13 — Ses performansı

# P — Teknik sistemler ve optimizasyon

## 123 — Oyun durumları ve ekran geçişleri

- 123.01 — Start
- 123.02 — World Map
- 123.03 — City
- 123.04 — Encounter
- 123.05 — Deploy
- 123.06 — Battle
- 123.07 — Aftermath
- 123.08 — Companion
- 123.09 — Organization
- 123.10 — Pause
- 123.11 — Loading
- 123.12 — Durumlar arası geçiş kuralları
- 123.13 — Geçiş sırasında verilerin korunması
- 123.14 — Geçiş sırasında girdilerin yönetilmesi
- 123.15 — Geçiş sırasında oluşabilecek hataların yönetimi

## 124 — Oyun motoru ve temel mimari

- 124.01 — Oyun döngüsü
- 124.02 — Dünya güncelleme döngüsü
- 124.03 — Savaş güncelleme döngüsü
- 124.04 — Grafik güncelleme döngüsü
- 124.05 — Fizik güncellemeleri
- 124.06 — Animasyon güncellemeleri
- 124.07 — Yapay zekâ güncellemeleri
- 124.08 — Zaman yönetimi
- 124.09 — Nesne yönetimi
- 124.10 — Veri yönetimi
- 124.11 — Kimlik yönetimi
- 124.12 — Sistemler arası iletişim
- 124.13 — Oyun olaylarının yönetimi
- 124.14 — Simülasyon ile görsel sunumun ayrılması
- 124.15 — Tekrar üretilebilir simülasyon sonuçları
- 124.16 — Web mimarisi
- 124.17 — Unity mimarisi

## 125 — Grafik optimizasyonu

- 125.01 — Model poligon sayıları
- 125.02 — Asker model ayrıntı seviyeleri
- 125.03 — At model ayrıntı seviyeleri
- 125.04 — Bina model ayrıntı seviyeleri
- 125.05 — Çevre model ayrıntı seviyeleri
- 125.06 — Uzak nesnelerin sadeleştirilmesi
- 125.07 — Görünmeyen nesnelerin çizilmemesi
- 125.08 — Kamera dışında kalan nesnelerin yönetimi
- 125.09 — Tekrarlanan nesnelerin toplu çizimi
- 125.10 — Çizim çağrılarının azaltılması
- 125.11 — Malzeme sayılarının yönetimi
- 125.12 — Doku boyutları
- 125.13 — Gölge maliyetleri
- 125.14 — Işık maliyetleri
- 125.15 — Efekt maliyetleri
- 125.16 — Şehir çizim performansı
- 125.17 — Dünya haritası çizim performansı
- 125.18 — Büyük savaşların çizim performansı

## 126 — İşlemci optimizasyonu

- 126.01 — Asker yapay zekâsı maliyeti
- 126.02 — Birlik yapay zekâsı maliyeti
- 126.03 — Savaş komutanı zekâsı maliyeti
- 126.04 — Dünya hareket hesaplamaları
- 126.05 — Güzergâh hesaplamaları
- 126.06 — Çarpışma hesaplamaları
- 126.07 — Hedef arama hesaplamaları
- 126.08 — Animasyon hesaplamaları
- 126.09 — Ekonomi hesaplamaları
- 126.10 — Karakter simülasyonu
- 126.11 — Diplomasi simülasyonu
- 126.12 — Gereksiz güncellemelerin önlenmesi
- 126.13 — Güncelleme sıklıklarının yönetimi
- 126.14 — Hesaplamaların zamana dağıtılması
- 126.15 — Büyük veri kümelerinin işlenmesi

## 127 — Bellek ve kaynak yönetimi

- 127.01 — Bellek kullanımı
- 127.02 — Model belleği
- 127.03 — Doku belleği
- 127.04 — Animasyon belleği
- 127.05 — Ses belleği
- 127.06 — Dünya veri belleği
- 127.07 — Karakter veri belleği
- 127.08 — Asker veri belleği
- 127.09 — Tekrarlanan kaynakların paylaşılması
- 127.10 — Nesnelerin yeniden kullanılması
- 127.11 — Kullanılmayan kaynakların temizlenmesi
- 127.12 — Bellek sızıntılarının önlenmesi
- 127.13 — Uzun kampanyalarda bellek kararlılığı

## 128 — Kayıt ve yükleme

- 128.01 — Yeni kayıt oluşturma
- 128.02 — Manuel kayıt
- 128.03 — Otomatik kayıt
- 128.04 — Kayıt yuvaları
- 128.05 — Dünya durumunun kaydı
- 128.06 — Karakterlerin kaydı
- 128.07 — Şehirlerin kaydı
- 128.08 — Orduların kaydı
- 128.09 — Askerlerin kaydı
- 128.10 — Ekipmanların kaydı
- 128.11 — Ekonominin kaydı
- 128.12 — Ticaretin kaydı
- 128.13 — Siyasi durumun kaydı
- 128.14 — Diplomatik durumun kaydı
- 128.15 — Görevlerin kaydı
- 128.16 — Oyun ayarlarının kaydı
- 128.17 — Kayıt sürümleri
- 128.18 — Eski kayıtların yeni sürüme aktarılması
- 128.19 — Bozuk kayıtların tespit edilmesi
- 128.20 — Yükleme sonrası dünya tutarlılığı

## 129 — İçerik geliştirme altyapısı

- 129.01 — Devlet tanımları
- 129.02 — Bölge tanımları
- 129.03 — Şehir tanımları
- 129.04 — Karakter tanımları
- 129.05 — Asker tanımları
- 129.06 — Silah tanımları
- 129.07 — Zırh tanımları
- 129.08 — At tanımları
- 129.09 — Bina tanımları
- 129.10 — Mal tanımları
- 129.11 — Üretim tarifleri
- 129.12 — Görev tanımları
- 129.13 — Karşılaşma tanımları
- 129.14 — Olay tanımları
- 129.15 — Tarihsel içerik verileri
- 129.16 — İçerik düzenleme araçları
- 129.17 — İçerik doğrulama
- 129.18 — Yeni içerik ekleme kolaylığı

# R — Test, kalite ve oyunun bütünlüğü

## 130 — İşlevsel testler

- 130.01 — Menü testleri
- 130.02 — HUD testleri
- 130.03 — Kontrol testleri
- 130.04 — Dünya haritası testleri
- 130.05 — Şehir testleri
- 130.06 — Ekonomi testleri
- 130.07 — Üretim testleri
- 130.08 — Ticaret testleri
- 130.09 — Kervan testleri
- 130.10 — Karakter testleri
- 130.11 — Aile testleri
- 130.12 — Organizasyon testleri
- 130.13 — Siyaset testleri
- 130.14 — Diplomasi testleri
- 130.15 — Ordu testleri
- 130.16 — Asker testleri
- 130.17 — Ekipman testleri
- 130.18 — Savaş testleri
- 130.19 — Yapay zekâ testleri
- 130.20 — Kayıt ve yükleme testleri

## 131 — Görsel kalite testleri

- 131.01 — İnsan anatomisi kontrolü
- 131.02 — At anatomisi kontrolü
- 131.03 — Asker ekipman hizası
- 131.04 — Silah ve el bağlantısı
- 131.05 — Zırhların modelle uyumu
- 131.06 — At ve süvari bağlantısı
- 131.07 — Animasyon bağlantıları
- 131.08 — Bina görselleri
- 131.09 — Şehir bütünlüğü
- 131.10 — Dünya haritası bütünlüğü
- 131.11 — Malzeme kalitesi
- 131.12 — Işıklandırma kalitesi
- 131.13 — Savaş sektörlerinin görünümü
- 131.14 — Arayüz okunabilirliği
- 131.15 — Farklı kamera mesafelerinde görsel kalite
- 131.16 — Gerçek oyun ekran görüntüsüyle doğrulama

## 132 — Performans testleri

- 132.01 — Ana menü performansı
- 132.02 — Dünya haritası performansı
- 132.03 — Küçük şehir performansı
- 132.04 — Büyük şehir performansı
- 132.05 — Küçük savaş performansı
- 132.06 — Büyük savaş performansı
- 132.07 — Süvari savaşları performansı
- 132.08 — Piyade savaşları performansı
- 132.09 — Karma savaşlar performansı
- 132.10 — Kuşatma performansı
- 132.11 — Ortalama FPS
- 132.12 — Düşük FPS noktaları
- 132.13 — Kare süreleri
- 132.14 — Grafik işlemci yükü
- 132.15 — İşlemci yükü
- 132.16 — Bellek tüketimi
- 132.17 — Yükleme süreleri
- 132.18 — Uzun süreli performans kararlılığı

## 133 — Oynanış kalitesi testleri

- 133.01 — İlk oyuncu deneyimi
- 133.02 — Oyunun anlaşılabilirliği
- 133.03 — Kontrol kolaylığı
- 133.04 — Kontrol hissiyatı
- 133.05 — Savaş hissiyatı
- 133.06 — Savaş temposu
- 133.07 — Taktiksel derinlik
- 133.08 — Stratejik derinlik
- 133.09 — Ticari kararların anlamlılığı
- 133.10 — Siyasi kararların anlamlılığı
- 133.11 — Karakter sisteminin oyuncuya katkısı
- 133.12 — Şehir yönetiminin oyuncuya katkısı
- 133.13 — Oyuncunun özgürlük hissi
- 133.14 — Oyunun zorluğu
- 133.15 — Oyuncuya sunulan geri bildirimler
- 133.16 — Tekrarlayan ve sıkıcı işlemler
- 133.17 — Gereksiz karmaşıklık
- 133.18 — Oyunun uzun vadeli eğlence potansiyeli

## 134 — Sistemler arası bütünlük

- 134.01 — Dünya ve şehir ilişkisi
- 134.02 — Şehir ve ekonomi ilişkisi
- 134.03 — Ekonomi ve üretim ilişkisi
- 134.04 — Üretim ve ticaret ilişkisi
- 134.05 — Ticaret ve kervan ilişkisi
- 134.06 — Ticaret ve ordu ilişkisi
- 134.07 — Ekonomi ve ekipman ilişkisi
- 134.08 — Karakter ve organizasyon ilişkisi
- 134.09 — Karakter ve aile ilişkisi
- 134.10 — Karakter ve şehir ilişkisi
- 134.11 — Karakter ve ordu ilişkisi
- 134.12 — Siyaset ve ekonomi ilişkisi
- 134.13 — Diplomasi ve ticaret ilişkisi
- 134.14 — Diplomasi ve savaş ilişkisi
- 134.15 — Ordu ve savaş ilişkisi
- 134.16 — Asker ve ekipman ilişkisi
- 134.17 — Animasyon ve savaş mekaniği ilişkisi
- 134.18 — Savaş ve kampanya ilişkisi
- 134.19 — Yapay zekâ ve dünya simülasyonu ilişkisi
- 134.20 — Arayüz ve gerçek oyun verileri ilişkisi

## 135 — Tarihsel içerik

- 135.01 — 1650 dönemi dünya yapısı
- 135.02 — Tarihsel devletler
- 135.03 — Tarihsel sınırlar
- 135.04 — Tarihsel şehirler
- 135.05 — Tarihsel karakterler
- 135.06 — Tarihsel asker sınıfları
- 135.07 — Tarihsel askerî kurumlar
- 135.08 — Tarihsel silahlar
- 135.09 — Tarihsel zırhlar
- 135.10 — Tarihsel kıyafetler
- 135.11 — Tarihsel mimari
- 135.12 — Tarihsel üretim yöntemleri
- 135.13 — Tarihsel ticaret malları
- 135.14 — Tarihsel ticaret yolları
- 135.15 — Tarihsel yönetim yapıları
- 135.16 — Tarihsel unvanlar
- 135.17 — Kültürel farklılıklar
- 135.18 — Tarihsel gerçekçilik ile oynanış arasındaki denge

## 136 — Paketleme ve yayınlama

- 136.01 — Web sürümü
- 136.02 — İndirilebilir HTML sürümü
- 136.03 — Masaüstü Unity sürümü
- 136.04 — Oyun kurulum yapısı
- 136.05 — Başlatma davranışı
- 136.06 — Sürüm numaralandırması
- 136.07 — Güncelleme sistemi
- 136.08 — Sistem gereksinimleri
- 136.09 — Cihaz uyumluluğu
- 136.10 — Demo sürümü
- 136.11 — Yayıncıya sunulacak sürüm
- 136.12 — Hata raporlama
- 136.13 — Sürüm testleri
- 136.14 — Yayın öncesi bütünlük denetimi

