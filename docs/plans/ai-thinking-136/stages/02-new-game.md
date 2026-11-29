# 02 — Yeni oyun ve başlangıç

2026-11-29. IN_PROGRESS. Başlangıç SHA: 73336605324739f417da6255dfc37518e737cdf4. Web; Unity dokunulmadı. AI THINKING CORE v1.0 kaynak belgesinin iki geçiş, birikimli karar ve doğrulama kuralları kullanıldı. Kaynak: index.html, StartScreen, GameFlowManager, WorldSimManager, WorldGenManager, FACTIONS, map-data ve mevcut browser smoke. Önceki 01 CI PASS, geçici procedural harita ve yeni tarihsel coğrafya onayı sınırı korunur.

## Birinci geçiş — karar çıktıları
| Felsefe | Projeye özgü sonuç, öneri ve uygulama etkisi |
|---|---|
| 01 Problem Framing | Yeni oyuncu hangi sancağı ve gerçek başlangıç kaynaklarını seçtiğini bilmeli; yanlış vaat ve geçersiz başlangıç engellenmeli. Tam karakter yaratma değil. |
| 02 The Door Problem | Başlamadan seçilmemiş sancak, hatalı seed, çift tıklama, yükleme hatası, geri dönüş, kayıt ve harita konumu ayrı durumlar. Seed ve random loading sırasında kilitli; gerçek konum yoksa oyun başlamaz. |
| 03 Conceptual Integrity | Ana menü Türkçe; bu ekran aynı dil ve görsel dili korur. Gerçek dünya geçici; tarihsel konum vaat edilmez. |
| 04 Leverage Points | StartScreen önizlemesi, GameFlowManager kaynak aktarımı ve ortak roster sayısı en yüksek etkili üç nokta. Ayrı kampanya motoru yok. |
| 05 Lateral Thinking | Alternatif: tüm karakter özelliklerini aç; çok aşamalı sihirbaz; gerçek verileri gösteren tek ekran. Sonuncu seçildi, diğerleri ileriki alanlara bırakıldı. |
| 06 Design by Discovery | FACTIONS beş oynanabilir sancak için altın ve şöhret sağlıyor. WorldSimManager ortak 6 piyade/3 okçu üretiyor; faction armyHint farklı vaat. Paylaşılan sayılarla mevcut kadroyu dürüstçe göster. |
| 07 Contradiction Thinking | Seçim derinliği ile doğruluk: altın/şöhret gerçekten farklı, ordu şimdilik ortak. Sahte doktrin bonusu veya faction asker tipi ekleme. |
| 08 MDA | Mekanik: gerçek seçim/seed; dinamik: kaynak farkıyla farklı başlangıç imkanı; hedef deneyim: ilk sefere güven. Oyuncu hissi henüz ölçülmedi. |
| 09 Interesting Decisions | Altın/şöhret gerçek ödünleşmesi görünür; karakter geçmişi, zorluk ve bölge seçenekleri gerçek sistem olmadığından taklit edilmez. |
| 10 Design as Communication | Eylem başlığı, seçili sancak, gerçek sayı, geçici harita uyarısı, dünya kodu aralığı, erişilebilir durum ve ilerleme. |
| 11 Cognitive-Centered Design | Sancak + kaynak özeti + seed + başla, gereksiz stat listesi yok. Renk tek işaret değil (aria-pressed + görünür odak). |
| 12 Focus Is About Saying No | Dünya coğrafyasını, sahiplik, asker kompozisyonu, zorluk ve karakter sistemini değiştirme; 34–36/57/11/135'e bırak. |
| 13 KISS | Ortak roster sabitleri ve küçük saf seed/başlangıç konumu yardımcıları. Var olan kayıt ve yükleme sistemi korunuyor. |
| 14 Thorough Down to the Last Detail | Geçersiz seed açık uyarı, sayı aralığı, yükleme kilidi, gerçek progressbar, konumda hız ve eski hedef sıfırlama, focus. |
| 15 Premortem | Sıfır/su başlangıcı, başlangıç hatası sonrası yanlış başarı logu, parti şöhreti ile state ayrımı, menüde çalışan autosave ve seed taşması. Gerçek CI ile kontrol; ikinci kampanya reseti ayrıca açık. |
| 16 Intellectual Integrity | Sancak bonusu ve tarihsel konum uydurulmaz; mevcut geçici dünya ve 9 kişilik kadro belirtilir. Gerçek test olmadan DONE değil. |

## 16 alt başlık karar ve uygulama kaydı
| ID | Durum / karar | Nasıl / neden |
|---|---|---|
| 02.01 | Değiştir | index + CSS + StartScreen: seçim ve kaynak özeti, Türkçe dil, odak ve durum. |
| 02.02 | Koru/geliştir | Mevcut oynanabilir FACTIONS filtresi; seçili buton aria-pressed. |
| 02.03 | Geliştir, bölge seçimi ertelendi | Eski asset start tile bulunmazsa mevcut geçici yerleşimlerden aynı sancak sahibini tercih et, uygun değilse geçilebilir ilk yerleşim; sahiplik değiştirme. Konum tarihsel onay değildir. |
| 02.04 | Ertele | Kalıcı karakter yaratma webde hazır değil; 34. |
| 02.05 | Ertele | Karakter kimliği/name doğrulanmadan sahte metin girişi yok. |
| 02.06 | Ertele | Görsel karakter ve asset kapıları. |
| 02.07 | Ertele | Gerçek geçmiş ve etkileri karakter sisteminde. |
| 02.08 | Sınırlı uygula | Mevcut başlangıç şöhreti gerçek party değerine aktarılır; yeni stat formülü yok. |
| 02.09 | Ertele | Ekipman ve envanter sistemi ayrı; sahte başlangıç eşyası yok. |
| 02.10 | Geliştir | Altın önizlemesi faction.startingGold; mevcut gerçek aktarım korunur. |
| 02.11 | Geliştir | Mevcut 6 piyade/3 okçu sayıları ortak kaynaktan; gerçek başlangıç önizlemesi; state army toplamı. Yeni troop sınıfı eklenmez. |
| 02.12 | Koru | Mevcut diplomasi başlangıcı; yeni otomatik ilişki yok. |
| 02.13 | Ertele | Zorluk parametreleri yok; sahte seçenek yok. |
| 02.14 | Geliştir | 1–2147483647 tam sayı seed doğrulama, aynı değer korunur, random aralıkta; procedural kaynak değişmedi. |
| 02.15 | Geliştir | Geçerli konum başlamadan çözülür, oyuncu hedef/hız sıfırlanır, state player konumu eşlenir; başlangıç başarısızsa yanlış başarı yazma. |
| 02.16 | Geliştir | Başlangıç kaynağı, geçici dünya ve yükleme durumu görünür, autosave uyarısı. |

## İkinci geçiş — kaynak ve önceki gerçek testten öğrenme
Reflection-in-Action: 01 Chromium koşusu gerçek açılış ve ilk dünya akışının çalıştığını doğruladı. 02 değişiklikleri bu akışa dayanır. Eski 01 smoke sadece seed/faction seçip dünyayı açıyordu, önizleme ile gerçek kaynak eşleşmesini test etmiyordu. Yeni smoke bu kontrolü, geçersiz seed'i, seçim durumunu ve konumu ekler. Gerçek 02 çalışma sonucu henüz yok; bu bölüm ön kaynak taramasıdır, final ikinci geçiş değildir.
| Felsefe | Yeniden tarama / karar |
|---|---|
| 01 | Sınır yeni oyun; tam karakter tasarımına sapma yok. |
| 02 | Yükleme kilidi erken alınır; hata sonrası finally; konum preflight; geri tuşu yüklemede kapalı. |
| 03 | 01 görsel dili; geçici dünya uyarısı korunur. |
| 04 | Sayıları tek kaynakta tut, mevcut üretimle önizleme bağını koru. |
| 05 | Daha zengin çok adımlı yaratım için gelecekte gerçek sistemler beklenir. |
| 06 | 01 gerçek dünya testi üzerine önizleme/runtime eşleşme testi. |
| 07 | Gerçek sayı ile farklı doktrin vaatleri çatışması giderilir; doktrin metni mevcut içerik olarak kalır. |
| 08 | Yeni oyuncu deneyimi gerçek gözlem gerektiriyor. |
| 09 | Gerçek altın/şöhret değerleri korunur; yeni stratejik bonus yok. |
| 10 | Hatalı seed, seçili durum, progressbar ve autosave uyarısı. |
| 11 | Tek ekran, klavye ve görünür focus. |
| 12 | Karakter/bölge/yeni dünya verileri ertelenir; Unity dışarıda. |
| 13 | Yeni bağımsız kampanya mimarisi yok. |
| 14 | Dar ekran ve görsel okunabilirlik ayrıca incelenmeli. |
| 15 | Mevcut kampanyadan yeni oyun açıldığında eski state kalabilir; güvenli reset/migration henüz çözümlenmedi (123/128 ile ilişki). Menüde autosave durduruldu. |
| 16 | Unit + Chromium + Web validation exact SHA sonuçları gelmeden DONE değil; görüntü, ikinci kampanya ve tüm beş sancak ayrı test edilmedi. |

## Test ve geri alma
Yeni saf yardımcılar için unit; mevcut Chromium akışına seçilmeden Başla disabled, geçersiz seed, erişilebilir seçim, gerçek başlangıç altın/şöhret/kadro eşleşmesi ve pozitif konum kontrolü eklendi. Eski world/save roundtrip korunuyor. CI bekliyor. Revert bu uygulama commitini, önceki 01 kodu korunur. 01'in DONE kayıt güncellemesi ayrı mantıksal işlem, revert sonrası yeniden yazılmalı.

## İlerleme 3 — gerçek sonuç, ikinci geçiş kapanışı
- 79dd26e87143ac01f20cb53abec6f9d181da1726 SHA için [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46209509495) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46209509494) completed/success. Exact SHA doğrulandı.
- Testin gerçek kapsamı: kayıtsız menü, seçim yapılmadan başlama engeli, geçersiz seed, seçili kart, kaynak önizlemesiyle gerçek altın/şöhret/kadro eşleşmesi, pozitif konum, dünya ve kayıt roundtrip. Görsel screenshot incelenmedi. Tüm sancaklar ve ikinci kampanya reseti test edilmedi.
- Reflection sonrası karar: çekirdek başlangıç akışı korunur; 01–16 önceki ikinci kaynak taramasının kararları gerçek smoke ile çelişmedi. Yeni geliştirme fırsatı: gerçek zorluk ayarı BattleRosterManager.applyDifficultyToEnemyUnit içinde mevcut; 02.13 tamamen yok varsayımı düzeltilir, 03'te bu ayarı başlangıçtan erişilebilir yap. Tarihsel bölge/karakter oluşturma ve kampanya reseti takipte. DONE çekirdek kapsam; eksik özellikler topluca tamamlanmış değildir.
