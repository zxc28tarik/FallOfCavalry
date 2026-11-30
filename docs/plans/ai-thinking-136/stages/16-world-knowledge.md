# 16 — Dünya bilgisi ve keşif
2026-11-30 · IN_PROGRESS. Başlangıç 2952b49ee5b6fc8c4e02017ebf10dae315e2089f. Önceki 11–14 exact Web validation + Chromium PASS. 15+16 ikişerli paket, geçici kampanya web kapsamı. 3D/Unity/nihai atlas değişmez.

## İlk geçiş 01–16
01 overview keşfedilmemiş alanı ve canlı actor eski keşfi gösteriyor; 02 üç fog seviyesi, yeni görüş ve reopen; 03 önceki FogOfWar veri sözleşmesi; 04 mevcut renderer ve overlay cache; 05 tam istihbarat yerine sunum kuralı; 06 gerçek kaynakta fog 1 actor çiziliyordu ve overview fog okumuyordu; 07 eski harita bilgisi vs güncel state; 08 oyuncu algısı insan testi açık; 09 keşif görselinin anlaşılması; 10 açıklayıcı footer; 11 koyu/soluk ayrımı; 12 timestamp, yeni keşif mekaniği, rapor, saldırı ve siyasi veri değiştirme yok; 13 scalar predicate ve cache revision; 14 fog ref, vision ref/revision ve reopen; 15 gerçek base canvas pixel kontrolü; 16 tüm renderer/şehir siyasi snapshot kapsamı açık. İkinci geçiş exact CI sonrası.

| ID | Özgün başlık | Kaynak ve karar |
|---|---|---|
| 16.01 | Bilinen bölgeler | Fog 1 ve 2 bilinen; overview soluk eski bilgi. |
| 16.02 | Bilinmeyen bölgeler | Fog 0 overview sabit koyu; ayrıntı ve owner tint gösterilmez. |
| 16.03 | Görüş alanı | Mevcut WorldGen radius 6, değiştirilmedi. |
| 16.04 | Harita keşfi | FogOfWar updateVision/explore mevcut, revision ile overview invalidation. |
| 16.05 | Savaş sisi | Mevcut fog üç seviye korunur; 3D savaş sisi ayrı. |
| 16.06 | Orduların tespit edilmesi | Dimetrik canlı NPC actor yalnız fog 2; gerçek askeri mekanik değişmez. |
| 16.07 | Kervanların tespit edilmesi | Aynı mevcut canlı actor sunum kuralı; kalıcı ticaret bilgisi 33. |
| 16.08 | Şehir bilgilerinin öğrenilmesi | Mevcut settlement ve şehir hizmetleri korunur; tam bilgi kaydı 52. |
| 16.09 | Bilginin kaynağı | Bilgi kaynağı sistemi doğrulanmadı; 51/52. |
| 16.10 | Bilginin güncelliği | Mevcut fog güncel görme vs eski keşif; timestamp yok. |
| 16.11 | Eski bilgilerin gösterilmesi | Eski keşif soluk ve canlı sahiplik yok; son bilinen sahiplik snapshot uydurulmaz. |
| 16.12 | Oyuncunun bildikleri ile gerçek dünya arasındaki ayrım | Görüntüleme düzeyinde ayrım; ana harita statik şehir ve siyasi veri/legacy renderer kapsamlı bilgi izolasyonu açık. |

## 16A/B
881adf8d01096210fc29a1714f93197dfc3400d3: FogOfWar.revision ve lastVisionKey, explore/reveal/hide ve görüş merkezi değişiminde invalidation; mevcut updateVision taraması/radius değişmedi. WorldMapOverlay mevcut base canvas cache fog/vision referansı ve revision ile güncellenir; yeniden açılışta force render. Fog 0 koyu, 1 soluk ve güncel owner tint kapalı, 2 mevcut renk; fog yoksa mevcut full-map fallback. Shared scalar policy, dimetrik renderer canlı actor için fog 2 şartı; player her zaman. Dünya state, NPC hareketi/karşılaşma ve görüş mesafesi değişmez. Unit test level/revision. Chromium yeni gerçek runtime overview backing canvas piksel taraması: tüm örneklenen fog0 pikselleri koyu ve görünür bölge var. Test natural keşif yolculuğu değil; mevcut runtime. Eski bilinen coğrafya gerçek snapshot değildir; doğrudan fog array değişimleri ve aynı vision key'de external mutation, siyasi sahipliğin cache refresh, diğer renderer ve bilgi kaynakları ayrıca açık. 3D savaş ve Unity değişmedi. Nihai sanat onayı değil.

## 30 Kasım — ilk doğrulama
Exact 2b7ed6947b593db216ad0b18c468a726569c35b3: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46387242811) PASS, [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46387242723) FAIL job 141740557157. start-preview matches, worldHud wait görünür, ardından #worldHudPause click timeout hidden. Yeni world-overview-knowledge aşamasına ulaşmadı. Kesin neden bilinmiyor; doğal rastlantısal geçiş olası fakat kanıt yok. 39656baa0c9fe5e8d631601f9f3cf88b05d24610 smoke catch'e mode/gameMode/encounter/day/hudHidden ve failure screenshot eklendi. Eski assertion, oyun davranışı ve yeni overview pixel testi değiştirilmedi, encounter kapatılmadı. Tekrar CI ile doğrula; 15/16 IN_PROGRESS.

## İkinci geçiş / kabul
Exact 563a570baa3a8ccedf88570e538cf0d1fff7d083: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46388524500) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46388524583) completed/success. Overview hidden 447541, leaked 0, visible 70, full runtime completed PASS_BOOT_WORLD_SAVELOAD. Önceki HUD timeout tekrarlanmadı, kesin nedeni belirlenmedi. Reflection ve 01–16: önceki problem ve kaynak kapsamı, mevcut küçük düzeltmeler, gerçek test, korunmuş değerler ve açık doğal/nihai görsel kapsam yeniden değerlendirildi. DONE mevcut teknik kapsamla sınırlı; tarihsel takvim, gerçek bilgi snapshot, final şehir art ve yeni türler açık.
