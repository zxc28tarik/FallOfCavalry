# 13 — Yollar ve ulaşım
2026-11-30 · IN_PROGRESS. Başlangıç 75a1ade5757e577c9fd58ace8cc2ccfbb646f22c. 13+14 kullanıcı talebiyle aynı paket. 11/12 Chromium PASS, Web validation FAIL (kamera smoke rastlantısal assertion). Mevcut geçici dünya ve onay kapıları korunur. 3D/Unity değişmez.

## İlk geçiş 01–16
01 mevcut seyahat API ve yol hesaplayıcısında sayısal doğruluk; 02 sıfır başlangıç, invalid hedef ve mevcut hedef; 03 MapData ve geçici harita ayrımı; 04 mevcut fonksiyonlar; 05 yeni güzergâh motoru yerine küçük hata düzeltmesi; 06 gScore 0 || Infinity ve clamp invalid koordinatı origin'e çeviriyor; 07 gerçek düzeltme ile kapsamlı rota tasarımı ayrı; 08 kullanıcı deneyimi ölçülmedi; 09 geçersiz hedef mevcut seçimi bozmasın; 10 mevcut durum mesajları; 11 beklenmedik origin yolculuğunu önle; 12 D00/liman/kalıcı ekonomi değiştirme; 13 nullish lookup; 14 finite doğrulaması; 15 unit regresyon; 16 mevcut pathfinder'ın aktif kampanya bağlantısı doğrulanmadı. İkinci geçiş exact CI sonrası.

| ID | Özgün başlık | Kaynak ve karar |
|---|---|---|
| 13.01 | Ana yollar | Mevcut roads geçici; sınıflandırma D00/D01. |
| 13.02 | Yerel yollar | Yerel yol sınıfları doğrulanmadı; nihai atlas D01. |
| 13.03 | Ticaret yolları | findRoadPath mevcut fakat düz interpolasyon gerçek ağ değil; 33. |
| 13.04 | Dağ geçitleri | Dağ pass carve geçici; nihai coğrafya D00. |
| 13.05 | Nehir geçitleri | crossings ve movement masks; mevcut kurallar korunur. |
| 13.06 | Köprüler | Mevcut crossing kayıtları; final art 12. |
| 13.07 | Deniz ulaşımı | Onaylı deniz seyahat mekanizması doğrulanmadı. |
| 13.08 | Liman bağlantıları | Liman pasif; kullanıcı kapısı korunur. |
| 13.09 | Güzergâh hesaplama | Pathfinder sıfır maliyet ve invalid girdi düzeltildi; aktif kampanya henüz bağlanmış değil. |
| 13.10 | Alternatif güzergâhlar | Gerçek alternatif rota yok; yeni sistem D01/31. |
| 13.11 | Araziye göre seyahat hızı | Mevcut getMovementContextAt ve lojistik; biyom etkileri ayrı. |
| 13.12 | Yol kullanım avantajları | Mevcut ROAD_SPEED_MULT korunur. |
| 13.13 | Yol engelleri | Mevcut nehir engeli; tam segment/collision kontrolü açık. |
| 13.14 | Güzergâh güvenliği | Mevcut encounterMult; kapsamlı güvenlik sistemi uydurulmaz. |
| 13.15 | Yolculuk süresi | Gerçek seyahat süresi ekranı doğrulanmadı. |
| 13.16 | Hedef değiştirme | setPlayerDestination invalid girdi artık reddedilir, mevcut hedef korunur. |
| 13.17 | Yolculuğu durdurma | cancelPlayerDestination mevcut; yeniden yazılmaz. |
| 13.18 | Hedefe varış davranışı | completePlayerArrival mevcut; büyük dt/engel sınırı ayrı açık. |

## Uygulama
Pathfinder.findPath: nullish score fallback, sıfır geçerli; NaN/Infinity/invalid maxSteps reddi. Heuristic, komşuluk, mevcut hareket maliyeti değiştirilmedi; optimal rota iddiası yok. WorldManager.setPlayerDestination: nonfinite hedefi mevcut state değişmeden reddet. Unit fixture ve mevcut testler. Dünya geometrisi, geçit/seyahat hızları, NPC hareketi değiştirilmedi. Gerçek yol ağı (world-ai.findRoadPath düz interpolasyon), segment engelleri ve doğal seyahat ayrıca açık.

## İkinci geçiş ve kabul 30 Kasım
Exact 2952b49ee5b6fc8c4e02017ebf10dae315e2089f [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46384826603), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46384826580) completed/success. Unit 529 PASS, full 941 PASS, 1 skipped. Audit 762552 tiles, 881 settlements, 304 roads, 3 rivers, 4 crossings; 0 errors, 1 warning TILE_OWNERS_UNASSIGNED; invalid biome/flags/fog/politicalOwner all 0. Reflection/01–16 tekrar: gerçek sorun ve kapsam korunur, mevcut kaynak/test kanıtı, yeni sistem gerekmiyor, kullanıcı tasarım onayı yerine geçmez, önceki kararlar ve sınırlı uygulama korunur, ölçülmeyen kapsam açık. DONE yalnız mevcut teknik değerlendirme; gerçek final atlas/estetik/rota/varlık yaşam döngüsü değil. 
