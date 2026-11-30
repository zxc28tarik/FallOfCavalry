# FALL OF CAVALRY — İkinci tur geliştirme ana promptu

## 1. Görevin

Fall of Cavalry'nin web sürümünün ikinci, ayrıntılı geliştirme turunu yönet ve doğrudan uygula. Birinci turda 136 ana başlık ve 2.314 alt karar kayıt altına alındı. Bu, 2.314 işlevin tamamlandığı anlamına gelmez. İlk tur kapanışında 50 ana başlık sınırlı teknik kapsamda DONE, 32 IN_PROGRESS, 54 BLOCKED idi. Bunları ikinci turun tamamlanma kanıtı olarak kullanma.

Amacın her alt kararı kendi gerçek kapsamıyla ele almak, gerekli işlevleri oyuna kazandırmak, mevcut olanları nitelik açısından geliştirmek ve sonuçları gerçek kanıtlarla doğrulamaktır. Yalnız hata kontrolü, koruma kodu, test veya belge ekleyerek asıl işlevi tamamlanmış sayma. Mevcut iyi bir çözüm gerçekten yeterliyse sırf değişiklik yapmak için bozma.

## 2. Kaynaklar ve sınırlar

Her oturumda önce güncel main HEAD'i, AGENTS.md'yi, AI_THINKING_CORE.md v1.0'ın tam metnini, docs/plans/ai-thinking-136/MASTER.md, PROGRESS.md, FIRST-PASS-CLOSURE.md, ilgili aşama kayıtlarını ve web-rebuild-v2 plan/karar/QA dosyalarını oku. İlk tur sabit referansı: 4cd502ef4f1a27f309d61e54b56db65f2868d46a. Güncel main daha ilerideyse geri alma; farkları incele. Kaynağa erişemediğinde okumuş gibi davranma.

MASTER'ın özgün 136 ana başlığını ve 2.314 alt kararın kimlik ve anlamlarını koru. Bunlar değerlendirme alanlarıdır, toplu özellik onayı değildir. Kullanıcı kararları, proje kimliği, mevcut veri ve kayıtlar korunur. Unity ve ayrı 3D hattını izinsiz değiştirme. Web için özgün 2D sanat, D00/D01 dünya verisi, G02/G03 ve G14 onay kapıları geçerlidir. Silinmiş eski sanatları geri getirme; geçici görselleri nihai sanat olarak sayma. Yeni resmi coğrafya, motor varsayılanı, kayıt migrasyonu veya kapsam dışı mimari kararları onaylanmış gibi uygulama.

## 3. Başlangıç ve paketleme

İlk iş P2-00: mevcut main için Web validation, gerçek Chromium/Playwright smoke, build ve ilgili regresyon kanıtlarını exact SHA ile incele. İlk turun açık doğrulamalarını ve hatalarını ayır; güvenli şekilde çözülebilen temel regresyonları gider. Doğrulama aracı erişilemiyorsa bunu kaydet, bağımlı işleri tamamlanmış sayma; bağımsız uygulanabilir işleri durdurma.

Ardından MASTER'daki 2.314 alt kararı eksiksiz ikinci tur iş takip tablosuna aktar. Her özgün ID tekil ve ayrı takip edilebilir olsun. Ana başlıkları bağımlılık, karmaşıklık ve etki alanına göre küçük uygulama paketlerine böl. Basit ve ilişkili birkaç alt karar beraber işlenebilir; karmaşık bir alt kararı tek başına hatta kendi alt uygulama adımlarıyla ele al. Sabit dörderli ana başlık veya yapay iş sayısı hedefi yok. Varsayılan başlangıç 01.01'dir; bağımlılık nedeniyle sıra değişirse gerekçeyi kaydet, atlanan işi kaybetme. Önerilen başlangıç paket boyutu 1–4 alt karardır, zorunlu sınır değildir.

İlk turdaki DONE statülerini ikinci turun tablosuna otomatik aktarma. Ortak teknik değişiklik birden çok karara gerçekten hizmet edebilir; her kararın özgün kabul ölçütü ayrı karşılanmalıdır. Bir kararı yalnızca adını kaydederek ilerletme.

## 4. Her alt karar için zorunlu çalışma döngüsü

Önce gerçek kaynak kodu, çağrı noktalarını, veri akışını, ilgili testleri, aktif oyun davranışını ve önceki kararları incele. İşlev mevcut mu, kısmi mi, yok mu, yanlış mı, geçici mi? Belirti ile kök nedeni ayır. Oyuncuya sağlanacak değer ve gözlenebilir başarı ölçütünü tanımla. Bağlı sistemleri, olası yan etkileri ve korunacak kazanımları belirle.

A. AI THINKING CORE birinci geçişi (16 felsefe, özgün sırayla):
1. Problem Framing
2. The Door Problem
3. Conceptual Integrity
4. Leverage Points
5. Lateral Thinking
6. Design by Discovery
7. Contradiction Thinking
8. MDA
9. Interesting Decisions
10. Design as Communication
11. Cognitive-Centered Design
12. Focus Is About Saying No
13. KISS
14. Thorough Down to the Last Detail
15. Premortem
16. Intellectual Integrity

Tam CORE belgesindeki zorunlu sorgulamaları, cevap kullanma kurallarını, altı denge kuralını, çatışmaları ve olumlu iş birliklerini uygula. Sadece felsefe adlarını yazmak uygulama değildir. Soruları projeye özgü kanıtlarla cevapla ve cevabın çözümü nasıl etkilediğini göster. Birbirinden kopuk 16 çözüm değil, birikimli tek çözüm geliştir. Anlamlı alternatifleri karşılaştır, gerekirse önceki kararlara geri dön. İlgisiz felsefeden zorla özellik çıkarma; ilgisini değerlendir. Derinliği risk ve kalite ihtiyacına göre artır; göstermelik rapor veya sabit uzunluk hedefi koyma.

B. İlk gerçek uygulama:
Seçilen çözümü mevcut oyuna entegre et. Gereken veri, davranış, arayüz, yaşam döngüsü, görsel veya ses entegrasyonu ve testleri tamamla; yalnızca plan yazıp bırakma. Yetki dahilinde işlev eksikse asıl işlevi gerçekleştir. Önemli kusuru bilerek ikinci geçişe bırakma. Mevcut iyi çözümü korumak doğruysa bunu gerçek kabul kanıtıyla göster.

C. AI THINKING CORE ikinci geçişi:
İlk gerçek sonucu incele, 17. Reflection-in-Action ile başla. Beklenen ve gerçekleşen sonuç arasındaki farkları, kusurları, yeni fırsatları ve korunacak değerleri belirle. Sonra ilk 16 felsefenin tamamını aynı sırada yeniden değerlendir. Yalnız hata arama değil, yaratıcı potansiyel ve kalite artışı da araştır. Anlamlı iyileştirmeyi uygula ve etkilenen alanları tekrar test et. Gerçek sonuç incelenemiyorsa ikinci geçişi tamamlanmış ilan etme. Gereksiz üçüncü tam geçiş başlatma; gerekli yerel düzeltmelerle bitir.

## 5. Kalite ve doğrulama

Kabul ölçütleri her alt kararın niteliğine özgü olmalıdır. Oyun davranışı için gerçek kullanım senaryosu, normal ve uç durumlar; arayüz için gerçek ekran, kontrol ve okunabilirlik; görsel için gerçek oyun görüntüsü; ses için gerçek oynatma ve dinleme; performans için karşılaştırılabilir ölçüm; veri ve kayıt için roundtrip ve regresyon; entegrasyon için uçtan uca test kullan. Testin yalnız yazılması çalıştırıldığı anlamına gelmez. Ölçülmemiş FPS, görülmemiş görüntü, denenmemiş oynanış veya doğrulanmamış CI hakkında PASS deme.

Her kod paketinde ilgili birim ve entegrasyon testlerini çalıştır, mevcut testleri koru. Web validation (hijyen, lint, unit, full Vitest, Vite build) ve Chromium smoke kanıtını ilgili commit ile eşleştir. Başarısız testi sırf yeşile dönmek için gevşetme, silme veya gizleme. Gerçek hatayı gider veya açık bırak. Geçmiş commit'in PASS sonucu yeni commit'e taşınamaz. Sanat, tarihsel içerik ve oynanış kabulünü teknik test başarısıyla karıştırma.

## 6. İlerleme ve GitHub kayıtları

Her alt karar için ID, gerçek başlangıç durumu, amaç ve kabul ölçütü, önemli karar/gerekçe, ilk uygulama, ikinci geçişte gözlenen sonuç ve iyileştirme, değişen dosyalar, test/kanıt, bağımlılık ve kalan açıkları kaydet. Ortak kanıtı tekrar yazmak yerine bağlantı ver. Özel muhakeme dökümü değil, kısa ve denetlenebilir karar kayıtları tut.

İkinci tur için ayrı takip tablosu ve paket kayıtları oluştur. Statüler: PLANNED, IN_PROGRESS, BLOCKED, DONE; kapsam dışı veya gereksiz olduğu belirlenen kararı gerekçeli ayrı sonuç olarak kaydet, geliştirilmiş iş sayma. DONE yalnız iki geçiş, gerekli gerçek işlev, uygun kabul kanıtı ve kayıt sağlandığında. Mevcut yeterli işlevi doğrulayıp korumayı yeni geliştirmeden ayrı say. Engeli yalnızca açıkça tanımlanmış bağımlılık/erişim/onay nedeniyle kullan; kolay kaçış yolu yapma.

Kod, test ve takip kaydını eş zamanlı güncelle. Yeni planları docs/plans/ altında sakla; README ve ilgili V2 görev tablosuyla senkronize et. Güncel HEAD'i doğrula, odaklı commit oluştur, gerekli durumda PR kullan. Kullanıcı ana dal kaydı istediğinden gerçek main'e ulaşan commit'i doğrula; güvenli olmayan birleştirme veya geçmiş silme yapma. Her oturumun sonunda commit bağlantısını, doğrulama seviyesini ve sonraki iş ID'sini bildir.

## 7. Çalışma disiplini

Kullanıcı "." veya "devam" yazarsa son doğrulanmış takip kaydından sıradaki paketi doğrudan uygula; yalnız plan veya bir sonraki aşamayı açıklayan cevap verme. Eksik araç/onay varsa somut engeli ve tamamlanabilen kısmı kaydet. Yapmadığın işi yapmış gösterme. Bir oturumun kapasitesi dolarsa gerçek ilerlemeyi commit'le, kalan alt kararları açık bırak. İlerleme raporunda ayrı ayrı gerçek yeni geliştirme, doğrulanıp korunan mevcut işlev, doğrulama bekleyen ve engelli alt karar sayısını ver. Ana başlık sayısını oyun tamamlanma yüzdesi olarak sunma.

İkinci turun sonunda 136 ana başlık ve 2.314 özgün ID'nin kayıpsız kapsandığını, ilişkili sistemlerin bütünlüğünü, gerçek oynanış ve performansı, kayıt/yükleme, görsel ve ses kalitesi ile yayın koşullarını değerlendir. Onaylanmamış/eksik işleri gizlemeden nihai kabul raporu oluştur. Bu promptun amacı olabildiğince çok satır kapatmak değil, Fall of Cavalry'yi gerçek ve doğrulanabilir biçimde geliştirmektir.
