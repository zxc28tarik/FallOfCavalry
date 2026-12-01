# CORE ikinci tur — yürütme merkezi

2026-11-30. İlk tur kaynak SHA: 4cd502ef4f1a27f309d61e54b56db65f2868d46a. Başlangıç main: d90821617cbc0c42796b2f2bf214eb2e401099f7. [Ana prompt](../SECOND-PASS-PROMPT.md), [MASTER](../MASTER.md), [ilk tur kapanışı](../FIRST-PASS-CLOSURE.md).

## Başlangıç durumu

- [P2-00 başlangıç denetimi](P2-00-BASELINE.md): kısmi kaynak ve takip bütünlüğü kanıtı, runtime/CI kabulü açık.
- [TRACKER.csv](TRACKER.csv): 2314 özgün alt karar; 136 ana başlık; her ID tekil. Başlangıçta tümü PLANNED. İlk tur teknik DONE kayıtları ikinci tur kabulü değildir.
- [01 çalışma sırası](01-MENU-PACKAGES.md): gerçek bağımlılıkları incelemeden kesinleşmeyen başlangıç paketleri.
- Paket kolonunda 2309 başlangıç çalışma birimi vardır; 01 için ilişkili işler gruplandı, 02–136 için tekil ID varsayılanı kullanıldı. Bu bir ön ayrıştırmadır; ilgili kaynaklar incelendiğinde paketler gerekçeli birleştirilebilir veya bölünebilir. 2314 işin tamamına ayrıntılı tasarım yapılmış sayılmaz.

## Statüler ve kanıt

PLANNED, IN_PROGRESS, VERIFY_PENDING, BLOCKED, DONE, OUT_OF_SCOPE. DONE için sonuç alanı NEW_IMPLEMENTATION veya VERIFIED_EXISTING; OUT_OF_SCOPE için gerekçe. Her satırın acceptance, evidence, commit, blocker, record alanları gerektiğinde doldurulur. Ortak kod birden çok özgün alt karara katkı sağlasa bile ayrı kabul gerekir. Başlangıçta boş kanıt alanları, henüz değerlendirilmemiş kararlardır.

Her pakette karar kaydı, birinci CORE geçişinin sonucu, gerçek uygulama, gözlenen ikinci geçiş, test/kanıt, etkilenen bağımlılıklar ve sonraki iş tutulur. Dosya sayısı ilerleme değildir. Tracker ve MASTER arasındaki kimlik/başlık eşitliğini değişiklikten sonra kontrol et. Kullanıcı onayı gerektiren kapılar korunur.

## Sonraki iş

[P2-01.01 — Menü genel yerleşimi](P2-01.01.md) ve [P2-01.02 — Arka plan](P2-01.02.md): VERIFY_PENDING. İkisi de gerçek CSS uygulaması ve izole Chromium kanıtı içeriyor. P2-00 ve bu iki paketin exact CI/tam oyun Chromium kabulü açık. [P2-01.03-01.04 — logo ve tipografi](P2-01.03-01.04.md) de VERIFY_PENDING; altı viewport izole kanıtı. Sıradaki bağımsız paket P2-01.05-01.06 (düğmeler ve simgeler); nihai art onay kapıları korunur.

## Ana başlık envanteri

| ID | Ana başlık | Alt karar | İlk tur durumu (tarihsel) | İkinci tur DONE |
|---|---|---:|---|---:|
| 01 | Ana başlangıç menüsü | 20 | DONE | 0 |
| 02 | Yeni oyun ve başlangıç | 16 | DONE | 0 |
| 03 | Ayarlar | 20 | DONE | 0 |
| 04 | Genel arayüz sistemi | 28 | DONE | 0 |
| 05 | Dünya haritası HUD'u | 23 | DONE | 0 |
| 06 | Savaş HUD'u | 22 | DONE | 0 |
| 07 | Şehir arayüzü | 22 | DONE | 0 |
| 08 | Diğer oyun ekranları | 23 | DONE | 0 |
| 09 | Kontroller ve etkileşim | 19 | DONE | 0 |
| 10 | Kamera sistemi | 15 | DONE | 0 |
| 11 | Dünya haritasının yapısı | 20 | DONE | 0 |
| 12 | Dünya haritasının görsel tasarımı | 23 | DONE | 0 |
| 13 | Yollar ve ulaşım | 18 | DONE | 0 |
| 14 | Dünya üzerindeki varlıklar | 16 | DONE | 0 |
| 15 | Zaman ve dünya simülasyonu | 16 | DONE | 0 |
| 16 | Dünya bilgisi ve keşif | 12 | DONE | 0 |
| 17 | Yerleşim türleri | 12 | DONE | 0 |
| 18 | Şehirlerin fiziksel tasarımı | 22 | DONE | 0 |
| 19 | Şehirlerin dokuz işlevsel alanı | 17 | DONE | 0 |
| 20 | Bina tasarımı | 24 | DONE | 0 |
| 21 | Şehirdeki işlevsel yapılar | 22 | DONE | 0 |
| 22 | Şehir altyapısı | 10 | DONE | 0 |
| 23 | Şehir nüfusu | 16 | DONE | 0 |
| 24 | Şehir yönetimi | 20 | DONE | 0 |
| 25 | Mülkler ve mülkiyet | 15 | DONE | 0 |
| 26 | Mal sistemi | 20 | DONE | 0 |
| 27 | Üretim sistemi | 23 | DONE | 0 |
| 28 | Stok ve depolama | 15 | DONE | 0 |
| 29 | Arz, talep ve fiyatlandırma | 16 | DONE | 0 |
| 30 | Para ve finans | 18 | DONE | 0 |
| 31 | Ticaret işlemleri | 18 | DONE | 0 |
| 32 | Tüccarlar ve ticari ağlar | 14 | DONE | 0 |
| 33 | Kervan sistemi | 26 | DONE | 0 |
| 34 | Karakter kimliği | 16 | DONE | 0 |
| 35 | Karakter önem sınıfları | 11 | BLOCKED | 0 |
| 36 | Karakter statları ve kişisel durumları | 14 | DONE | 0 |
| 37 | Karakter yaşam döngüsü | 15 | DONE | 0 |
| 38 | Karakter ilişkileri | 15 | BLOCKED | 0 |
| 39 | Karakter davranışları | 15 | DONE | 0 |
| 40 | Aile sistemi | 15 | BLOCKED | 0 |
| 41 | Hane ve hanedan yapıları | 14 | BLOCKED | 0 |
| 42 | Yoldaşlar ve yakın çevre | 15 | BLOCKED | 0 |
| 43 | Oyuncu organizasyonu | 17 | BLOCKED | 0 |
| 44 | Görevlendirme ve yetki sistemi | 18 | BLOCKED | 0 |
| 45 | Devletler | 22 | DONE | 0 |
| 46 | Devlet yönetimi | 17 | DONE | 0 |
| 47 | Hizipler ve yerel güç çevreleri | 18 | BLOCKED | 0 |
| 48 | İç siyaset | 15 | DONE | 0 |
| 49 | Din ve mezhep | 15 | BLOCKED | 0 |
| 50 | Diplomatik ilişkiler | 16 | DONE | 0 |
| 51 | Elçiler, ulaklar ve haberleşme | 15 | BLOCKED | 0 |
| 52 | Raporlar ve bilgi sistemi | 19 | DONE | 0 |
| 53 | Devletler arası savaş ve strateji | 18 | DONE | 0 |
| 54 | Ordu sistemi | 17 | DONE | 0 |
| 55 | Komuta yapısı | 14 | BLOCKED | 0 |
| 56 | Asker temini | 15 | DONE | 0 |
| 57 | Asker sınıfları | 19 | DONE | 0 |
| 58 | Bireysel asker yapısı | 15 | DONE | 0 |
| 59 | Birlik grupları | 16 | DONE | 0 |
| 60 | Asker eğitimi ve gelişimi | 15 | BLOCKED | 0 |
| 61 | Ordu lojistiği | 18 | DONE | 0 |
| 62 | Askerî finans ve maaşlar | 12 | DONE | 0 |
| 63 | Moral, disiplin ve yorgunluk | 17 | IN_PROGRESS | 0 |
| 64 | Silah türleri | 16 | BLOCKED | 0 |
| 65 | Silahların görsel parçaları | 21 | BLOCKED | 0 |
| 66 | Silahların mekanik özellikleri | 15 | BLOCKED | 0 |
| 67 | Zırh ve kıyafet türleri | 20 | IN_PROGRESS | 0 |
| 68 | Zırhların mekanik özellikleri | 11 | BLOCKED | 0 |
| 69 | Kalkanlar | 13 | BLOCKED | 0 |
| 70 | Atlar ve binekler | 22 | IN_PROGRESS | 0 |
| 71 | Ekipman yönetimi | 20 | BLOCKED | 0 |
| 72 | Savaşın başlatılması | 13 | IN_PROGRESS | 0 |
| 73 | Savaş alanı tasarımı | 20 | BLOCKED | 0 |
| 74 | Savaş sektörleri | 14 | IN_PROGRESS | 0 |
| 75 | Savaş öncesi konuşlandırma | 13 | IN_PROGRESS | 0 |
| 76 | Formasyonlar | 22 | BLOCKED | 0 |
| 77 | Savaş emirleri | 22 | BLOCKED | 0 |
| 78 | Asker hareketleri | 17 | IN_PROGRESS | 0 |
| 79 | Yakın dövüş | 19 | IN_PROGRESS | 0 |
| 80 | Menzilli savaş | 17 | BLOCKED | 0 |
| 81 | Süvari savaşı | 18 | BLOCKED | 0 |
| 82 | Savaş fiziği ve çarpışmalar | 14 | BLOCKED | 0 |
| 83 | Savaş dengesi | 16 | BLOCKED | 0 |
| 84 | Kuşatma savaşları | 16 | BLOCKED | 0 |
| 85 | Savaşın sona ermesi | 19 | IN_PROGRESS | 0 |
| 86 | İnsan anatomisi ve modelleri | 25 | BLOCKED | 0 |
| 87 | Karakter yüzleri ve kimlik görünümü | 14 | BLOCKED | 0 |
| 88 | Asker görünüm sistemi | 18 | IN_PROGRESS | 0 |
| 89 | At anatomisi ve modelleri | 17 | BLOCKED | 0 |
| 90 | Sivil insan modelleri | 14 | BLOCKED | 0 |
| 91 | Çevre nesneleri | 22 | BLOCKED | 0 |
| 92 | Doğal çevre nesneleri | 16 | IN_PROGRESS | 0 |
| 93 | İnsan iskelet ve animasyon sistemi | 13 | IN_PROGRESS | 0 |
| 94 | Temel insan animasyonları | 17 | BLOCKED | 0 |
| 95 | Savaş animasyonları | 22 | IN_PROGRESS | 0 |
| 96 | At animasyonları | 18 | BLOCKED | 0 |
| 97 | Süvari animasyonları | 17 | BLOCKED | 0 |
| 98 | Şehir ve çevre animasyonları | 16 | BLOCKED | 0 |
| 99 | Bireysel asker zekâsı | 17 | BLOCKED | 0 |
| 100 | Birlik zekâsı | 15 | BLOCKED | 0 |
| 101 | Savaş komutanı zekâsı | 16 | BLOCKED | 0 |
| 102 | Kampanya ve ordu zekâsı | 14 | IN_PROGRESS | 0 |
| 103 | Şehir yönetim zekâsı | 13 | BLOCKED | 0 |
| 104 | Tüccar ve kervan zekâsı | 13 | IN_PROGRESS | 0 |
| 105 | Siyasi ve diplomatik zekâ | 14 | BLOCKED | 0 |
| 106 | Karşılaşmalar | 17 | IN_PROGRESS | 0 |
| 107 | Görev sistemi | 17 | IN_PROGRESS | 0 |
| 108 | Görev türleri | 15 | IN_PROGRESS | 0 |
| 109 | Sözleşmeler | 12 | BLOCKED | 0 |
| 110 | Diyalog sistemi | 14 | BLOCKED | 0 |
| 111 | Dünya olayları | 13 | IN_PROGRESS | 0 |
| 112 | Oyuncunun yükselişi | 18 | BLOCKED | 0 |
| 113 | Kampanya devamlılığı ve son oyun | 16 | BLOCKED | 0 |
| 114 | Genel sanat yönetimi | 14 | BLOCKED | 0 |
| 115 | Malzeme ve yüzeyler | 18 | BLOCKED | 0 |
| 116 | Işıklandırma | 16 | IN_PROGRESS | 0 |
| 117 | Atmosfer ve hava | 15 | IN_PROGRESS | 0 |
| 118 | Görsel efektler | 18 | BLOCKED | 0 |
| 119 | Müzik sistemi | 13 | IN_PROGRESS | 0 |
| 120 | Savaş sesleri | 20 | BLOCKED | 0 |
| 121 | Şehir ve çevre sesleri | 17 | BLOCKED | 0 |
| 122 | Ses mühendisliği | 13 | IN_PROGRESS | 0 |
| 123 | Oyun durumları ve ekran geçişleri | 15 | IN_PROGRESS | 0 |
| 124 | Oyun motoru ve temel mimari | 17 | IN_PROGRESS | 0 |
| 125 | Grafik optimizasyonu | 18 | BLOCKED | 0 |
| 126 | İşlemci optimizasyonu | 15 | IN_PROGRESS | 0 |
| 127 | Bellek ve kaynak yönetimi | 13 | IN_PROGRESS | 0 |
| 128 | Kayıt ve yükleme | 20 | IN_PROGRESS | 0 |
| 129 | İçerik geliştirme altyapısı | 18 | IN_PROGRESS | 0 |
| 130 | İşlevsel testler | 20 | IN_PROGRESS | 0 |
| 131 | Görsel kalite testleri | 16 | BLOCKED | 0 |
| 132 | Performans testleri | 18 | IN_PROGRESS | 0 |
| 133 | Oynanış kalitesi testleri | 18 | BLOCKED | 0 |
| 134 | Sistemler arası bütünlük | 20 | BLOCKED | 0 |
| 135 | Tarihsel içerik | 18 | BLOCKED | 0 |
| 136 | Paketleme ve yayınlama | 14 | IN_PROGRESS | 0 |
