# 14 — Dünya üzerindeki varlıklar
2026-11-30 · IN_PROGRESS. Başlangıç 75a1ade5757e577c9fd58ace8cc2ccfbb646f22c. 13+14 kullanıcı talebiyle aynı paket. 11/12 Chromium PASS, Web validation FAIL (kamera smoke rastlantısal assertion). Mevcut geçici dünya ve onay kapıları korunur. 3D/Unity değişmez.

## İlk geçiş 01–16
01 mevcut varlık projeksiyonunun kayıt bütünlüğü; 02 null/undefined/dead/live; 03 authoritative worldAi ile görünür liste ayrı; 04 syncVisiblePartiesToWorld; 05 yeni karakter/varlık sistemi yerine guard; 06 null kayıt filter geçip map'te party.kind erişimi hatası; 07 dayanıklılık ve kaynak verinin korunması; 08 gerçek kullanıcı deneyimi ölçülmedi; 09 bilgi tutarlılığı; 10 mevcut tür etiketi; 11 arayüz çökmesin; 12 gerçek ordu/karakter/elçi/kervan sistemi uydurma; 13 küçük filter; 14 kaynak listesi mutasyonsuz; 15 regression unit; 16 null kayıt kaynaktan onarılmış sayılmaz. İkinci geçiş exact CI sonrası.

| ID | Özgün başlık | Kaynak ve karar |
|---|---|---|
| 14.01 | Oyuncu ordusu | Mevcut playerParty ve roster; 54. |
| 14.02 | Devlet orduları | Geçici patrol; gerçek devlet ordusu ile eşitlenmez; 54. |
| 14.03 | Bağımsız askerî gruplar | Mevcut spawnParty/quest; tam bağımsız örgüt sistemi açık. |
| 14.04 | Haydut grupları | Mevcut worldAi bandit kayıtları; mekanik değiştirilmedi. |
| 14.05 | Tüccar kervanları | Geçici caravan ve merchant; stok taşıyan gerçek ağ 33. |
| 14.06 | Seyahat eden karakterler | Mevcut noble/refugee/merchant/villagers, gerçek kalıcı kişi değildir. |
| 14.07 | Ulaklar | Mevcut messenger varlık türü; gerçek haberleşme 51. |
| 14.08 | Elçiler | Gerçek diplomatik elçi varlığı doğrulanmadı; 51. |
| 14.09 | Göçebe topluluklar | Göçebe topluluk sistemi doğrulanmadı; 47/102. |
| 14.10 | Kamp alanları | Mevcut camp state ve 08 UI; ayrı dünya kamp nesnesi doğrulanmadı. |
| 14.11 | Dünya üzerindeki görev noktaları | Quest spawnParty ve POI; 107. |
| 14.12 | Dünya varlıklarının hareketleri | Mevcut world-ai update, gerçek yol ağı açık. |
| 14.13 | Varlıkların birbirini fark etmesi | Mevcut karşılaşma algısı; mekanik değiştirilmedi. |
| 14.14 | Varlıklar arası karşılaşmalar | Mevcut EncounterManager/WorldPartyManager; 106. |
| 14.15 | Takip ve kaçış | Mevcut basit AI; kapsamlı mekanik 102. |
| 14.16 | Dünya varlıklarının kalıcılığı | SaveManager worldAi snapshot mevcut, despawn silme ile gerçek kalıcılık aynı değil; 128. Null/dead render projection guard. |

## Uygulama
WorldPartyManager.syncVisiblePartiesToWorld geçerli nesne ve alive !== false filtreler; mevcut authoritative list değişmeden görünür world/game/state listesi senkron. Test null/dead/live ve source preservation. Gerçek doğal karşılaşma, kalıcı kimlik, kayıt yükleme ve bütün varlık hareketleri ayrıca açık. Yeni gameplay türleri eklenmedi.

## İkinci geçiş ve kabul 30 Kasım
Exact 2952b49ee5b6fc8c4e02017ebf10dae315e2089f [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46384826603), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46384826580) completed/success. Unit 529 PASS, full 941 PASS, 1 skipped. Audit 762552 tiles, 881 settlements, 304 roads, 3 rivers, 4 crossings; 0 errors, 1 warning TILE_OWNERS_UNASSIGNED; invalid biome/flags/fog/politicalOwner all 0. Reflection/01–16 tekrar: gerçek sorun ve kapsam korunur, mevcut kaynak/test kanıtı, yeni sistem gerekmiyor, kullanıcı tasarım onayı yerine geçmez, önceki kararlar ve sınırlı uygulama korunur, ölçülmeyen kapsam açık. DONE yalnız mevcut teknik değerlendirme; gerçek final atlas/estetik/rota/varlık yaşam döngüsü değil. 
