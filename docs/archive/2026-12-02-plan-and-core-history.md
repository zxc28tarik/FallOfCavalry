# Plan ve CORE tarihsel kayıtları — 2 Aralık 2026 checkpoint

Bu kayıt önceki indekslerin, eski çalışma talimatlarının ve ilk tur kronolojisinin tarihsel metnini korur. Durum ifadeleri kaynak tarihlerine aittir; güncel kabul için `docs/plans/ai-thinking-136/PROGRESS.md` (ilk tur) ve `second-pass/TRACKER.csv` (ikinci tur) esas alınır. Bağlantılar orijinal commit'e sabitlenmiştir; güncel dosya dizini [burada](../plans/README.md).


---

## Kaynak: [docs/plans/README.md](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/README.md)

# FallOfCavalry Web — Planlar, Kararlar ve İlerleme Kayıtları

**Kapsam:** Yalnız `zxc28tarik/FallOfCavalry` web oyunu. `FallOfCavalry-Unity` ayrı projedir.

## Ana belge setleri
- [30 Kasım 2026 — AI THINKING CORE hat uzlaştırma ve önceki 247 kararın devri](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/BRANCH-RECONCILIATION-2026-11-30.md): ayrı 3D/ana web kaynakları, [136 alan dizini](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/PRIOR-STAGE-INDEX.md), [247 karar dizini](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/PRIOR-247-CROSSWALK.md); 06 kabul engeli ve önceki KISS kararlarının korunması.
- [29 Kasım 2026 — AI THINKING CORE / 136 aşamalı bütünsel ayrıştırma](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/README.md): 136 ana alan, 2.314 alt başlık, ayrı aşama karar kayıtları ve doğrulama; mevcut web master planını geçersiz kılmaz.
- [18 Kasım 2026 — BİRLEŞİK WEB MASTER PLAN V2](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/web-rebuild-v2/README.md): yeni dünya verisi + özgün 2D, 18 iş hattı/131 icra paketi, eski 215+72 planla çapraz izleme
- [18 Kasım 2026 — Eski dünya verileri ve görsellerin kullanıcı onaylı silinmesi](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/2026-11-18-requested-legacy-world-art-deletion.md): aktif olsa bile silme kararı, kapsam ve geçici procedural boot
- [17 Kasım 2026 — Derin kod, asset ve kullanım denetimi V2](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/2026-11-17-web-derin-kod-asset-denetimi-v2.md): aktif/ertelenen kaynaklar, 2 yayın yolu, görev bağlantıları, smoke ve harita veri riski
- [17 Kasım 2026 — Güncel CI lint temizliği ve bağımlılık risk kaydı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/2026-11-17-web-current-ci-lint-and-dependencies.md): yedi lint uyarısı + npm audit risk kapısı
- [17 Kasım 2026 — Kapalı dimetrik overview kodu temizliği](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/2026-11-17-web-dead-overview-removal.md): sabit kapalı 2D render yolu ve SHA eşleştirmeli test kanıtı
- [17 Kasım 2026 — Web GitHub otomatik test kapısı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/2026-11-17-web-ci-test-gate.md): CI yapılandırması ve PASS kabul şartı
- [17 Kasım 2026 — ESLint ve kullanılmayan kod temizliği](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/2026-11-17-web-source-lint-cleanup.md): 6 eski uyarı giderildi; referans test protokolü
- [17 Kasım 2026 — Eski görseller ve kullanılmayan kod temizliği](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/2026-11-17-web-unused-code-assets-cleanup.md): 77 dosyalık kontrollü silme ve korunan aktif bağımlılıklar
- [17 Kasım 2026 — Web branch temizleme envanteri (CSV)](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/2026-11-17-web-branch-cleanup-candidates.csv): her dalın tam SHA'sı, PR ilişkisi ve korunma/silme kararı
- [17 Kasım 2026 — Web deposu temizlik denetimi ve değişiklik kaydı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/2026-11-17-web-repository-cleanup.md): takip edilen geçici dosyalar, arşiv ve geri alma planı
- [17 Kasım 2026 — Unity dalları / yanlış repo denetimi](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/2026-11-17-unity-branch-repo-denetimi.md): web deposundaki çift Impl-0–8 dalları ve ayrı Unity deposunun en ileri S4 çizgisi
- [17 Kasım 2026 — GitHub mevcut durum / hasar raporu](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/2026-11-17-web-github-durum-raporu.md)
- [Web bağımsız geliştirme master planı V1](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/web-development-v1/README.md): 72 iş paketi; hasar tespiti, entegrasyon ve geliştirme ağacı
- [2D görsel sistemini sıfırdan kurma master planı V1](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/2d-visual-rebuild-v1/README.md): 15 faz, 200 iş + 15 kalite kapısı; asker görselleri son faz

## Kalıcı kayıt kuralı
Yeni veya revize edilen `.md` planlar, karar defterleri, görev takip tabloları, teknik araştırmalar, kapsamlı hasar raporları ve diğer projeye özgü planlama dosyaları **aynı çalışma sırasında bu GitHub reposuna commit edilmelidir**. Yeni belgelerin bağlantısı bu dizine eklenir. Dosyalar yalnızca sohbet eki veya ZIP'te bırakılmaz. GitHub'a aktarım başarısızsa durum açıkça bildirilir.

**Referans:** Kök [`AGENTS.md`](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/AGENTS.md) ve [`CLAUDE.md`](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/CLAUDE.md).

## Öncelik ve belge statüsü
1. Kullanıcının en güncel açık onayı.
2. Projenin güncel master planı ve karar kaydı.
3. Tarihsel planlar, eskiden alınmış ekran görüntüleri ve eski kod yalnızca kanıt/referans.

Eski belgelerdeki “GitHub'a henüz aktarılmadı” türü ifadeler **o belgenin hazırlandığı tarihteki durumu** anlatır; güncel kayıt durumu için GitHub commit geçmişi esas alınır.

## Kontrol / durum takibi
- `web-development-v1`: planlama kaydı, 72 görev (bunlar tamamlandı olarak kabul edilmez).
- `2d-visual-rebuild-v1`: 215 görev/kapı, asker görselleri G14 son faz. CSV ve JSON takip dosyaları kaynak niteliğindedir.
- Görevlerin `DONE` durumu için commit + doğrulama kanıtı zorunludur.
- Excel pano ve arşiv ZIP dosyaları daha önce sohbet eki olarak verilmiştir; GitHub'da sürümlenen ana takip kaynakları CSV/JSON'dur. Bunlardan Excel dışa aktarılabilir.


- [30 Kasım 2026 — CORE 11 ve 12](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/11-world-structure.md): tüm geçici harita katmanlarının teknik denetimi ve [görsel referans kayıtları](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/12-world-visuals.md); final D00/G02/G03 kapıları açık.

- [30 Kasım 2026 — CORE 13 ve 14](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/13-roads-travel.md): mevcut seyahat API ve [dünya varlıkları](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/14-world-entities.md) teknik doğrulama; önceki dünya kararları korunur.

- [30 Kasım 2026 — CORE 15 ve 16](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/15-world-time.md): mevcut gün sayacı ve [keşif bilgi sunumu](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/16-world-knowledge.md); yeni takvim/atlas yok.

- [30 Kasım 2026 — CORE 17 ve 18](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/17-settlement-types.md): mevcut yerleşim türleri ve [şehir fiziksel şablonları](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/18-city-physical-design.md), onaylı alan tasarımı korunur.

- [30 Kasım 2026 — CORE 19/20](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/19-city-functional-areas.md): alan doluluk ve [bina katalog sözleşmesi](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/20-building-design.md), mevcut GDD ve final sanat kapıları korunur.

- [30 Kasım 2026 — CORE 21/22](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/21-city-functional-buildings.md): gerçek servis kaynakları ve [altyapı kayıt durumu](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/22-city-infrastructure.md), organik etkiler ayrı açık.

- [30 Kasım 2026 — CORE 23/24](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/23-city-population.md): nüfus kayıtları ve [şehir yönetim yetkisi](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/24-city-management.md); demografi ve yeni idari mekanikler ayrı.

- [30 Kasım 2026 — CORE 25/26](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/25-property-ownership.md): şehir sahiplik kaydı ve [mal kimliği](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/26-goods.md); bağımsız mülk sistemi ve tam ekonomi açık.

- [30 Kasım 2026 — CORE 27/28](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/27-production.md): mevcut günlük market güncellemesi ve [stok hareketi bütünlüğü](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/28-stock-storage.md); gerçek üretim zinciri ve depo sistemi açık.

- [30 Kasım 2026 — CORE 29/30](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/29-supply-demand-pricing.md): mevcut fiyat doğrulaması ve [dönemsel nakit akışı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/30-money-finance.md); yeni ekonomi politikası yok.

- [30 Kasım 2026 — CORE 31–34](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/31-trade-transactions.md): [tüccar bağlantıları](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/32-merchants-networks.md), [kervanlar](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/33-caravans.md), [karakter kimliği](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/34-character-identity.md). Mevcut teknik kapsam; dört aşamalı paket.

- [30 Kasım 2026 — CORE 35–38](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/35-character-importance.md): [statlar](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/36-character-stats.md), [yaşam döngüsü](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/37-character-lifecycle.md), [ilişkiler](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/38-character-relationships.md); kişi sicili bağımlılığı ve tasarım sınırları açık.

- [30 Kasım 2026 — CORE 39–42](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/39-character-behaviour.md): [aile](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/40-family-system.md), [hane](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/41-households-dynasties.md), [yoldaşlar](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/42-companions.md). Mevcut hareket veri kontrolü ve açık karakter bağımlılıkları; öneriler onay veya gerçek uygulama değildir.

- [30 Kasım 2026 — CORE 43–46](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/43-player-organization.md): [görev yetkisi](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/44-assignment-authority.md), [devletler](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/45-states.md), [devlet yönetimi](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/46-state-governance.md). Mevcut faction/ödeme kontrolleri, organizasyon ve görev tasarım bağımlılıkları.

- [30 Kasım 2026 — CORE 47–50](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/47-local-factions.md): [iç siyaset](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/48-internal-politics.md), [din ve mezhep](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/49-religion-denomination.md), [diplomatik ilişkiler](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/50-diplomatic-relations.md). Mevcut bölge tarihi/işlem sonucu düzeltmeleri; gerçek kişi ve topluluk sicili açık.

- [30 Kasım 2026 — CORE 51–54](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/51-messengers-communication.md): [raporlar](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/52-reports-knowledge.md), [devletler arası savaş kayıtları](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/53-interstate-war-records.md), [ordu kayıtları](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/54-army-records.md). Haberleşme bağımlılığı ve mevcut teknik kayıt kontrolleri.

- [30 Kasım 2026 — CORE 55–58](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/55-command-structure.md): [temin](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/56-recruitment.md), [sınıf sunumu](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/57-soldier-class-catalogue.md), [bireysel kayıt](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/58-individual-soldier-records.md). Mevcut veri/sunum düzeltmeleri ve açık komutan sicili.

- [30 Kasım 2026 — CORE 59–62](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/59-unit-group-records.md): [eğitim](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/60-training-progression.md), [lojistik raporu](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/61-logistics-reporting.md), [maaş muhasebesi](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/62-payroll-accounting.md). Mevcut kayıt ve rapor kontrolleri, eğitim bağımlılığı açık.

- [30 Kasım 2026 — CORE 63–66](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/63-morale-reporting.md): [katalog kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/64-weapon-catalogue-audit.md), [G14 görsel kapısı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/65-weapon-visual-gate.md), [mekanik kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/66-weapon-mechanics-scope.md). Mevcut moral raporu ve açık bağımlılıklar; yeni silah/görsel/mekanik yok.

- [30 Kasım 2026 — CORE 67–70](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/67-armor-clothing-records.md): [mekanik kapsam](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/68-armor-mechanics-scope.md), [kalkan sicili](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/69-shield-records-scope.md), [binek profil bütünlüğü](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/70-mount-profile-integrity.md). Mevcut kayıt ve profil kontrolleri; yeni içerik ve sanat yok.

- [30 Kasım 2026 — CORE 71–74](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/71-equipment-record-scope.md): [başlangıç veri kontrolü](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/72-deploy-input-integrity.md), [arazi kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/73-battlefield-scope.md), [sektör sayısı bütünlüğü](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/74-sector-count-integrity.md). Mevcut geçerli akış korunur; nihai ekipman ve coğrafya açık.

- [30 Kasım 2026 — CORE 75–78](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/75-deployment-ui-integrity.md): [görsel dizilim kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/76-formation-visual-scope.md), [emir kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/77-order-scope.md), [animasyon kayıt bütünlüğü](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/78-animation-record-integrity.md). Mevcut arayüz ve görsel kayıt kontrolleri.

- [30 Kasım 2026 — CORE 79–82](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/79-animation-metadata-integrity.md): [menzilli kapsam](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/80-ranged-content-scope.md), [binek kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/81-mounted-content-scope.md), [fizik kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/82-physics-scope.md). Genel ilk tur; görsel metadata kontrolü, açık kapsamlar ikinci ayrıntılı turda yeniden ele alınacak.

- [30 Kasım 2026 — CORE 83–86](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/83-balance-scope.md): [kuşatma kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/84-siege-scope.md), [sonuç ekranı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/85-result-presentation-integrity.md), [insan modeli kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/86-human-model-scope.md). İlk tur sonuç sunumu düzeltmesi, G14 korunur.

- [30 Kasım 2026 — CORE 87–90](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/87-character-appearance-scope.md): [görsel havuz](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/88-visual-pool-integrity.md), [at modeli kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/89-horse-model-scope.md), [sivil model kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/90-civilian-model-scope.md). İlk tur teknik veri kontrolü; yeni sanat yok.

- [30 Kasım 2026 — CORE 91–94](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/91-environment-prop-scope.md): [görünürlük indeksi](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/92-anchor-query-integrity.md), [frame sözleşmesi](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/93-animation-frame-contract.md), [insan animasyonu kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/94-human-animation-scope.md). İlk tur teknik kontroller; yeni sanat yok.

- [30 Kasım 2026 — CORE 95–98](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/95-animation-lifecycle-integrity.md): [at animasyonu](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/96-horse-animation-scope.md), [binici animasyonu](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/97-mounted-animation-scope.md), [çevre animasyonu](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/98-environment-animation-scope.md). İlk tur yaşam döngüsü kontrolleri; sanat kapıları korunur.

- [30 Kasım 2026 — CORE 99–102](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/99-individual-ai-scope.md): [birlik kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/100-group-ai-scope.md), [komutan kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/101-commander-ai-scope.md), [kampanya simülasyonu yapılandırması](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/102-world-ai-config-integrity.md). İlk tur teknik veri kontrolü.

- [30 Kasım 2026 — CORE 103–106](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/103-city-ai-scope.md): [ticaret paneli](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/104-caravan-trade-ui-integrity.md), [diplomatik kapsam](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/105-diplomatic-ai-scope.md), [karşılaşma paneli](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/106-encounter-overlay-integrity.md). İlk tur ortak teknik UI kontrolü.

- [30 Kasım 2026 — CORE 107–110](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/107-quest-record-integrity.md): [şablon aktarımı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/108-quest-template-integrity.md), [sözleşme kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/109-contract-scope.md), [diyalog kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/110-dialogue-scope.md). İlk tur görev kayıt kontrolleri.

- [30 Kasım 2026 — CORE 111–114](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/111-world-event-record-integrity.md): [oyuncu ilerleme kapsamı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/112-player-progression-scope.md), [kampanya devamlılığı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/113-campaign-continuity-scope.md), [sanat yönetimi](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/114-art-direction-scope.md). İlk tur olay kaydı kontrolleri.

- [30 Kasım 2026 — CORE 115–136 ve ilk tur kapanışı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/FIRST-PASS-CLOSURE.md): 22 başlık kayıtları, gerçek teknik kapsam, doğrulama eksikleri ve ikinci ayrıntılı tur yaklaşımı. [136 başlık durumu](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/PROGRESS.md).

- [CORE ikinci tur geliştirme ana promptu](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/SECOND-PASS-PROMPT.md) — 2.314 alt kararın ayrı kabulü, gerçek uygulama, CORE iki geçişi, GitHub/QA disiplini. İkinci tur uygulaması henüz başlamadı.

- [CORE ikinci tur yürütme merkezi](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/second-pass/README.md) — 2314 ayrı alt karar, P2-00 başlangıç kanıtı ve 01 paketleri; exact CI/browser açık.

- [CORE P2-01.02 menü arka planı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/second-pass/P2-01.02.md) — mevcut CSS atmosferi, responsive ışık, opak fallback ve izole Chromium kanıtı; tam oyun kabulü açık.

- [CORE P2-01.03–01.04 logo ve tipografi](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/second-pass/P2-01.03-01.04.md) — tek yerel geçici SVG, başlık hiyerarşisi, altı viewport; gerçek oyun ve final sanat kabulü açık.


---

## Kaynak: [docs/plans/ai-thinking-136/README.md](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/README.md)

# AI THINKING CORE — 136 aşamalı çalışma

2026-11-29: Kullanıcı 136 seferde bitirmeyi ve her ilerlemeyi kaydetmeyi istedi. [MASTER](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/MASTER.md) sabit 136/2314 envanteri, [PROGRESS](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/PROGRESS.md) canlı durum tablosudur. Her aşama için stages/NN-*.md dosyası açılır. Mevcut plan ve yetki sınırları korunur; web/Unity karıştırılmaz.

## Her aşama kayıt sözleşmesi
- Başlangıç SHA, kapsam, mevcut gerçek davranış ve kanıtlar.
- Birinci geçiş: 01–16 felsefe sırasıyla, her ilgili sorunun projeye özgü sonucu ve karar etkisi; ekle/değiştir/koru/çıkar/ertele önerileri ve gerekçeler. Gereksiz tekrara gerek yok; önemli öneriler atlanmaz. İlgisiz maddeler nedenleriyle işaretlenir.
- Uygulama: değişiklik kimliği, dosya, önce/sonra, nasıl, neden, etkiler, korunan değer, geri alma; öneri ile uygulanan ayrılır.
- İkinci geçiş: Reflection-in-Action, gerçek sonuç ve yeni bilgi, ardından 01–16 yeniden tarama; ek düzeltmeler ve korunan değerler. Test yoksa başarı varsayılmaz.
- Test ve kanıt: SHA, komut, sonuç, görsel gözlem, açık riskler. DONE sadece uygulama+kanıt; engelli ise BLOCKED, devam eden ise IN_PROGRESS. Aşama dışında keşfedilen değerli fikirler kaydedilir, izinsiz uygulanmaz.
- Her ilerleme commit edilir; ana dala erişilebilirliği ve commit URL doğrulanır. Aynı dosya güncellenirken önceki kayıtlar silinmez. Tamamlanmamış aşamayı tamamlandı sayma; 136 sıra korunur.

İlk aşama: [01 Ana başlangıç menüsü](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/01-main-menu.md).

## 30 Kasım — zorunlu önceki karar ve çalışma hattı kapısı
[Hat uzlaştırma](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/BRANCH-RECONCILIATION-2026-11-30.md), [136 alan dizini](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/PRIOR-STAGE-INDEX.md), [247 karar çapraz dizini](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/PRIOR-247-CROSSWALK.md). Her aşamadan önce ilgili önceki kararları ve doğru giriş noktası/branch/SHA'yı incele. 3D savaş için gerçek oynanabilir HTML ve IMP dalı, kök web kampanya için main; Unity ayrı. KISS kullanıcı retleri korunur. Aynı kararı tekrar uygulama; önceki gerçek kanıtı kabul et, eksikleri ayrı tut. Aday eşlemeler DONE değildir. Şu an 06 BLOCKED; doğal 3D test hatası giderilmeden 06 kabul edilmez. 

## Kullanıcı çalışma temposu — 30 Kasım
09+10 ile başlayarak iki ardışık alan aynı çalışma paketinde ele alınır; 11+12, 13+14 şeklinde. Ayrı MASTER ID'ler, önceki karar kaynakları, her aşamanın iki geçişi, test/kabul ve kayıtlar korunur. Bir aşama hata verirse bitmiş sayılmaz; aynı paket içinde doğrulanmış düzeltme yapılabilir.

## Çalışma temposu güncellemesi — 30 Kasım
Kullanıcı 31–34 ile başlayarak dörderli paket istedi. Sonraki 35–38, 39–42 vb. (son paket kalan sayıya göre). Önceki ikili tempo yerine geçer; ayrı MASTER ID, iki geçiş, gerçek uygulama, exact test ve kabul şartları değişmez.


---

## Kaynak: [docs/plans/ai-thinking-136/PROGRESS.md](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/PROGRESS.md)


## 30 Kasım — önceki kararların devri
[Hat uzlaştırma kaydı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/BRANCH-RECONCILIATION-2026-11-30.md) ve [136 alan dizini](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/PRIOR-STAGE-INDEX.md). 01–05 DONE yalnız kök web kapsamı; 06C kök web testleri PASS, ancak 3D hattı kabul edilmedi ve önceki kullanıcı KISS kısıtlarıyla çelişen Canvas HUD port edilmeyecek. 06 BLOCKED: IMP-15D doğal savaş testi FAIL. 07 ve sonraki aşamalar PLANNED; önceki 247 karar yeniden icat edilmez. MASTER değişmedi.

- 30 Kasım devam: IMP-15D 13/26 unfinished; 3D entegre dalda geçici geri dönüş eb61a0fcdc3ac7c95817503a55978919d37c87f7. IMP-15D aday ve geçmiş korunur. 06 BLOCKED, yeniden doğrulama beklenir. Ayrıntı: [hat uzlaştırma kaydı](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/BRANCH-RECONCILIATION-2026-11-30.md).

- 30 Kasım: [07 şehir ön incelemesi](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/stages/07-city-ui-preaudit.md) kaynakları ve 22 alt başlık korunarak hazırlandı. 07 PLANNED; 06 kabulü tamamlanmadan kod değişikliği yok.

- 30 Kasım devam: 06 doğru 3D IMP-15C geri yükleme exact SHA eb61a0fcdc3ac7c95817503a55978919d37c87f7 beş test PASS; DONE yalnız HUD değerlendirmesi, ertelenen ve IMP-15D ayrı açık. Eski Canvas HUD port edilmez; root UI çelişkisi açık. 07 IN_PROGRESS, gerçek kaynak eksikleri üzerine küçük kod değişikliği ve test.

- 30 Kasım: kullanıcı isteğiyle 09+10 ve sonraki işler ikişerli paket; her sıra ve ayrı test kabulü korunur. 08 FAIL, 08C düzeltildi ama yeni test bekleniyor. 09/10 IN_PROGRESS, DONE değil.

- 30 Kasım: 08/09/10 exact f0036dac54fc95168f165e93e542d7219d78e6eb Web validation + Chromium PASS; mevcut teknik kapsam DONE. 11/12 IN_PROGRESS, nihai D00/G02/G03 kararları açık; yeni atlas/asset üretilmez.

- 30 Kasım: 11/12 exact 75a1ade5757e577c9fd58ace8cc2ccfbb646f22c Chromium PASS, full test FAIL 937 passed/1 failed/1 skipped (kamera sarsıntısı random assertion). 13+14 aynı pakette, test düzeltmesi dahil; 11–14 IN_PROGRESS. Final dünya/sanat onay kapıları değişmedi.

- 30 Kasım: 11–14 exact 2952b49ee5b6fc8c4e02017ebf10dae315e2089f Web + Chromium PASS; mevcut teknik kapsam DONE. Nihai coğrafya/art ve aktif rota/kalıcı varlık sistemi açık. 15/16 IN_PROGRESS; yeni CI bekleniyor.

- 30 Kasım: 15/16 exact 2b7ed6947b593db216ad0b18c468a726569c35b3 Web validation PASS, Chromium FAIL worldHudPause hidden before overview step. 17/18 code/validation IN_PROGRESS. Yeni browser test failure-runtime diagnostics, assertion korunur. 15–18 exact CI bekleniyor; final atlas/art açık.

- 30 Kasım: 15–18 exact 563a570baa3a8ccedf88570e538cf0d1fff7d083 Web/Chromium PASS, overview hidden 447541 pixels/leaked 0/visible 70. Mevcut teknik kapsam DONE, doğal HUD hatası tekrarlanmadı ama kök neden kesin değil. 19–20 IN_PROGRESS.

- 30 Kasım: 19/20 exact 401b42bddd2cfc46ef5e3bd1659d1725b04c5fb3 Web/Chromium PASS; mevcut teknik kapsam DONE. 21/22 IN_PROGRESS. Final bina çizimi, gerçek hizmet ve altyapı simülasyonu açık.

- 30 Kasım: 21/22 exact fc4201eeac2a28e413bfccd2dd874f4b554336fb Web + Chromium PASS, mevcut teknik kapsam DONE. 23/24 IN_PROGRESS, demografi ve idari organik simülasyon açık.

- 30 Kasım: 23/24 exact 0028bbc11d1225f790df8524bdb53e8e803e74f6 Web/Chromium PASS, mevcut teknik kapsam DONE. 25/26 IN_PROGRESS; gerçek estate ve tam ekonomi simülasyonu açık.

- 30 Kasım: 25/26 exact 0084dbe829e4bb910f8c0ab7cfbba9daab886edb Web + Chromium PASS, mevcut teknik kapsam DONE. 27/28 IN_PROGRESS; gerçek üretim ve bağımsız depolar açık.

- 30 Kasım: 27/28 exact 65448966b03ed0be59bfc43540ae584b6be4e44b Web/Chromium PASS, teknik kapsam DONE. 29/30 IN_PROGRESS, gerçek üretim/talep ve finans defteri açık.

- 30 Kasım: 29/30 exact d064b9b935a6f17ffb16ba93fa91a0b46553e727 Web/Chromium PASS, teknik kapsam DONE. Kullanıcı 31–34 ile dörderli ilerleme istedi. 31–34 IN_PROGRESS; gerçek ticari ağ, kervan ekonomisi ve kişi sicili açık.

- 30 Kasım: 31–34 exact 530eee38b12409debb960ef167ee8ab6fa292fa3 Web/Chromium PASS, mevcut teknik kapsam DONE. 35–38 IN_PROGRESS; 35/38 tasarım kaydı, gerçek sistem bloke; 36/37 mevcut teknik düzeltmeler, exact CI açık. 35/38 sonraki test geçse bile gerçek uygulama kabulü değildir.

- 30 Kasım: exact 48fa08ac868a8427a472b0279caf32924021c638 Web/Chromium PASS; 36/37 teknik kapsam DONE, 35/38 BLOCKED. 39 mevcut party kayıt düzeltmesi IN_PROGRESS. 40/41/42 tasarım önerileri BLOCKED; kalıcı kişi sicili ve bağlantılı görev/ekonomi mimarisi açık. 36 teknik DONE, 1 IN_PROGRESS, 5 BLOCKED, 94 henüz ele alınmadı.

- 30 Kasım: 39–42 exact dc35f203854dbbbd2a5e7ef2186eedb5a56a5722 Web/Chromium PASS; 39 teknik DONE, 40–42 BLOCKED. 43/44 BLOCKED; 45/46 mevcut kayıt ve ödeme kontrolü IN_PROGRESS. 37 teknik DONE, 7 BLOCKED, 2 IN_PROGRESS, 90 henüz ele alınmadı.

- 30 Kasım: 45/46 exact 07d22a0758c989ede14a90380893b8eda1310aab Web/Chromium PASS; teknik DONE. 47/49 BLOCKED; 48/50 mevcut teknik kontrol IN_PROGRESS. 39 teknik DONE, 9 BLOCKED, 2 IN_PROGRESS, 86 henüz ele alınmadı.

- 30 Kasım: 48/50 exact 99166dd1ddd155166a11535ca2dedfc50170ba7e Web/Chromium PASS; teknik DONE. 51 BLOCKED; 52–54 teknik kayıt kontrolleri IN_PROGRESS. 41 teknik DONE, 10 BLOCKED, 3 IN_PROGRESS, 82 henüz ele alınmadı.

- 30 Kasım: 52–54 exact 12b4f12109ef30b67edbd2c1e39c7f485e6dcc37 Web/Chromium PASS; teknik DONE. 55 BLOCKED; 56–58 kayıt/sunum kontrolleri IN_PROGRESS. 44 teknik DONE, 11 BLOCKED, 3 IN_PROGRESS, 78 henüz ele alınmadı.

- 30 Kasım: 56–58 exact a6e54170b37710a8972b91a9e4dc9e1b2fb82f72 Web/Chromium PASS; teknik DONE. 55 BLOCKED. 59/61/62 mevcut kayıt ve rapor kontrolleri IN_PROGRESS; 60 BLOCKED. 47 teknik DONE, 12 BLOCKED, 3 IN_PROGRESS, 74 henüz ele alınmadı.

- 30 Kasım: 59/61/62 exact ff5decec2e38e3238afa66da6c4819e3ddf24a0a Web/Chromium PASS; teknik DONE. 60 BLOCKED. 63 moral raporu IN_PROGRESS; 64–66 BLOCKED, mevcut içerik ve G14 kararı korunur. 50 teknik DONE, 15 BLOCKED, 1 IN_PROGRESS, 70 henüz ele alınmadı.

- 30 Kasım: 63 düzeltme ve regresyon 5881f333d777ec6669ff259c64f4377525ccf3a1; exact CI henüz doğrulanmadı. 67/70 mevcut kayıt/profil kontrolleri IN_PROGRESS; 68/69 BLOCKED. 50 teknik DONE, 17 BLOCKED, 3 IN_PROGRESS, 66 henüz ele alınmadı. G14 ve ayrı 3D kararları korunur.

- 30 Kasım: 71/73 BLOCKED; 72/74 mevcut arayüz ve veri sınırı kontrolleri IN_PROGRESS. 63/67/70 exact CI doğrulanmadı. 50 teknik DONE, 19 BLOCKED, 5 IN_PROGRESS, 62 henüz ele alınmadı.

- 30 Kasım: 75/78 arayüz ve animasyon kayıt bütünlüğü IN_PROGRESS; 76/77 kapsam açık BLOCKED. 50 teknik DONE, 21 BLOCKED, 7 IN_PROGRESS, 58 henüz ele alınmadı. Exact CI doğrulanmadı.

- 30 Kasım: kullanıcı ilk turu 136'ya kadar genel paketlerle sürdürmeyi, ana dal genel kabulünden sonra alt karar düzeyinde ayrıntılı ikinci turu istedi. 79 görsel metadata IN_PROGRESS; 80–82 BLOCKED. 50 teknik DONE, 24 BLOCKED, 8 IN_PROGRESS, 54 henüz ele alınmadı. Exact CI doğrulanmadı; ilk tur kapsam kaydı tam geliştirme değil.

- 30 Kasım: 85 mevcut sonuç ekranı veri bütünlüğü IN_PROGRESS; 83/84/86 BLOCKED. 50 teknik DONE, 27 BLOCKED, 9 IN_PROGRESS, 50 henüz ele alınmadı. Exact CI açık; ilk tur kapsam kaydı tam geliştirme değildir.

- 30 Kasım: 88 mevcut görsel havuz ve metadata kontrolleri IN_PROGRESS; 87/89/90 BLOCKED. 50 teknik DONE, 30 BLOCKED, 10 IN_PROGRESS, 46 henüz ele alınmadı. Exact CI açık; yeni sanat yok.

- 30 Kasım: 92 görünürlük sorgusu ve 93 frame sözleşmesi IN_PROGRESS; 91/94 BLOCKED. 50 teknik DONE, 32 BLOCKED, 12 IN_PROGRESS, 42 henüz ele alınmadı. Exact CI açık; yeni sanat veya dünya verisi yok.

- 30 Kasım: 95 animasyon havuzu yaşam döngüsü IN_PROGRESS; 96–98 BLOCKED. 50 teknik DONE, 35 BLOCKED, 13 IN_PROGRESS, 38 henüz ele alınmadı. Exact CI açık; yeni klip veya sanat yok.

- 30 Kasım: 102 kampanya simülasyonu yapılandırma bütünlüğü IN_PROGRESS; 99–101 BLOCKED. 50 teknik DONE, 38 BLOCKED, 14 IN_PROGRESS, 34 henüz ele alınmadı. Exact CI açık; yeni AI karar davranışı yok.

- 30 Kasım: 104/106 ortak ticaret paneli yaşam döngüsü IN_PROGRESS; 103/105 BLOCKED. 50 teknik DONE, 40 BLOCKED, 16 IN_PROGRESS, 30 henüz ele alınmadı. Exact CI açık; yeni AI karar davranışı yok.

- 30 Kasım: 107 görev kaydı ve 108 şablon aktarımı IN_PROGRESS; 109/110 BLOCKED. 50 teknik DONE, 42 BLOCKED, 18 IN_PROGRESS, 26 henüz ele alınmadı. Exact CI açık; yeni görev türü veya diyalog içeriği yok.

- 30 Kasım: 111 olay kaydı IN_PROGRESS; 112–114 BLOCKED. 50 teknik DONE, 45 BLOCKED, 19 IN_PROGRESS, 22 henüz ele alınmadı. Exact CI açık; yeni kampanya veya sanat içeriği yok.

- 30 Kasım: 115–136 genel ilk tur kaydı işlendi. 50 teknik DONE, 32 IN_PROGRESS, 54 BLOCKED, 0 PLANNED. Toplam 2314 alt karar. [İlk tur kapanış denetimi ve ikinci tur yöntemi](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/FIRST-PASS-CLOSURE.md). Exact CI/browser açık; oyun tamamlanmadı veya yayınlanmadı.


---

## Kaynak: [docs/plans/ai-thinking-136/second-pass/README.md](https://github.com/zxc28tarik/FallOfCavalry/blob/cc1bdbc9c9cbefd7517e78f9d2592058215b5bce/docs/plans/ai-thinking-136/second-pass/README.md)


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
