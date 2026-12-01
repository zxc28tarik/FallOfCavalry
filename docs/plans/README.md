# FallOfCavalry Web — Planlar, Kararlar ve İlerleme Kayıtları

**Kapsam:** Yalnız `zxc28tarik/FallOfCavalry` web oyunu. `FallOfCavalry-Unity` ayrı projedir.

## Ana belge setleri
- [30 Kasım 2026 — AI THINKING CORE hat uzlaştırma ve önceki 247 kararın devri](ai-thinking-136/BRANCH-RECONCILIATION-2026-11-30.md): ayrı 3D/ana web kaynakları, [136 alan dizini](ai-thinking-136/PRIOR-STAGE-INDEX.md), [247 karar dizini](ai-thinking-136/PRIOR-247-CROSSWALK.md); 06 kabul engeli ve önceki KISS kararlarının korunması.
- [29 Kasım 2026 — AI THINKING CORE / 136 aşamalı bütünsel ayrıştırma](ai-thinking-136/README.md): 136 ana alan, 2.314 alt başlık, ayrı aşama karar kayıtları ve doğrulama; mevcut web master planını geçersiz kılmaz.
- [18 Kasım 2026 — BİRLEŞİK WEB MASTER PLAN V2](web-rebuild-v2/README.md): yeni dünya verisi + özgün 2D, 18 iş hattı/131 icra paketi, eski 215+72 planla çapraz izleme
- [18 Kasım 2026 — Eski dünya verileri ve görsellerin kullanıcı onaylı silinmesi](2026-11-18-requested-legacy-world-art-deletion.md): aktif olsa bile silme kararı, kapsam ve geçici procedural boot
- [17 Kasım 2026 — Derin kod, asset ve kullanım denetimi V2](2026-11-17-web-derin-kod-asset-denetimi-v2.md): aktif/ertelenen kaynaklar, 2 yayın yolu, görev bağlantıları, smoke ve harita veri riski
- [17 Kasım 2026 — Güncel CI lint temizliği ve bağımlılık risk kaydı](2026-11-17-web-current-ci-lint-and-dependencies.md): yedi lint uyarısı + npm audit risk kapısı
- [17 Kasım 2026 — Kapalı dimetrik overview kodu temizliği](2026-11-17-web-dead-overview-removal.md): sabit kapalı 2D render yolu ve SHA eşleştirmeli test kanıtı
- [17 Kasım 2026 — Web GitHub otomatik test kapısı](2026-11-17-web-ci-test-gate.md): CI yapılandırması ve PASS kabul şartı
- [17 Kasım 2026 — ESLint ve kullanılmayan kod temizliği](2026-11-17-web-source-lint-cleanup.md): 6 eski uyarı giderildi; referans test protokolü
- [17 Kasım 2026 — Eski görseller ve kullanılmayan kod temizliği](2026-11-17-web-unused-code-assets-cleanup.md): 77 dosyalık kontrollü silme ve korunan aktif bağımlılıklar
- [17 Kasım 2026 — Web branch temizleme envanteri (CSV)](2026-11-17-web-branch-cleanup-candidates.csv): her dalın tam SHA'sı, PR ilişkisi ve korunma/silme kararı
- [17 Kasım 2026 — Web deposu temizlik denetimi ve değişiklik kaydı](2026-11-17-web-repository-cleanup.md): takip edilen geçici dosyalar, arşiv ve geri alma planı
- [17 Kasım 2026 — Unity dalları / yanlış repo denetimi](2026-11-17-unity-branch-repo-denetimi.md): web deposundaki çift Impl-0–8 dalları ve ayrı Unity deposunun en ileri S4 çizgisi
- [17 Kasım 2026 — GitHub mevcut durum / hasar raporu](2026-11-17-web-github-durum-raporu.md)
- [Web bağımsız geliştirme master planı V1](web-development-v1/README.md): 72 iş paketi; hasar tespiti, entegrasyon ve geliştirme ağacı
- [2D görsel sistemini sıfırdan kurma master planı V1](2d-visual-rebuild-v1/README.md): 15 faz, 200 iş + 15 kalite kapısı; asker görselleri son faz

## Kalıcı kayıt kuralı
Yeni veya revize edilen `.md` planlar, karar defterleri, görev takip tabloları, teknik araştırmalar, kapsamlı hasar raporları ve diğer projeye özgü planlama dosyaları **aynı çalışma sırasında bu GitHub reposuna commit edilmelidir**. Yeni belgelerin bağlantısı bu dizine eklenir. Dosyalar yalnızca sohbet eki veya ZIP'te bırakılmaz. GitHub'a aktarım başarısızsa durum açıkça bildirilir.

**Referans:** Kök [`AGENTS.md`](../../AGENTS.md) ve [`CLAUDE.md`](../../CLAUDE.md).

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


- [30 Kasım 2026 — CORE 11 ve 12](ai-thinking-136/stages/11-world-structure.md): tüm geçici harita katmanlarının teknik denetimi ve [görsel referans kayıtları](ai-thinking-136/stages/12-world-visuals.md); final D00/G02/G03 kapıları açık.

- [30 Kasım 2026 — CORE 13 ve 14](ai-thinking-136/stages/13-roads-travel.md): mevcut seyahat API ve [dünya varlıkları](ai-thinking-136/stages/14-world-entities.md) teknik doğrulama; önceki dünya kararları korunur.

- [30 Kasım 2026 — CORE 15 ve 16](ai-thinking-136/stages/15-world-time.md): mevcut gün sayacı ve [keşif bilgi sunumu](ai-thinking-136/stages/16-world-knowledge.md); yeni takvim/atlas yok.

- [30 Kasım 2026 — CORE 17 ve 18](ai-thinking-136/stages/17-settlement-types.md): mevcut yerleşim türleri ve [şehir fiziksel şablonları](ai-thinking-136/stages/18-city-physical-design.md), onaylı alan tasarımı korunur.

- [30 Kasım 2026 — CORE 19/20](ai-thinking-136/stages/19-city-functional-areas.md): alan doluluk ve [bina katalog sözleşmesi](ai-thinking-136/stages/20-building-design.md), mevcut GDD ve final sanat kapıları korunur.

- [30 Kasım 2026 — CORE 21/22](ai-thinking-136/stages/21-city-functional-buildings.md): gerçek servis kaynakları ve [altyapı kayıt durumu](ai-thinking-136/stages/22-city-infrastructure.md), organik etkiler ayrı açık.

- [30 Kasım 2026 — CORE 23/24](ai-thinking-136/stages/23-city-population.md): nüfus kayıtları ve [şehir yönetim yetkisi](ai-thinking-136/stages/24-city-management.md); demografi ve yeni idari mekanikler ayrı.

- [30 Kasım 2026 — CORE 25/26](ai-thinking-136/stages/25-property-ownership.md): şehir sahiplik kaydı ve [mal kimliği](ai-thinking-136/stages/26-goods.md); bağımsız mülk sistemi ve tam ekonomi açık.

- [30 Kasım 2026 — CORE 27/28](ai-thinking-136/stages/27-production.md): mevcut günlük market güncellemesi ve [stok hareketi bütünlüğü](ai-thinking-136/stages/28-stock-storage.md); gerçek üretim zinciri ve depo sistemi açık.

- [30 Kasım 2026 — CORE 29/30](ai-thinking-136/stages/29-supply-demand-pricing.md): mevcut fiyat doğrulaması ve [dönemsel nakit akışı](ai-thinking-136/stages/30-money-finance.md); yeni ekonomi politikası yok.

- [30 Kasım 2026 — CORE 31–34](ai-thinking-136/stages/31-trade-transactions.md): [tüccar bağlantıları](ai-thinking-136/stages/32-merchants-networks.md), [kervanlar](ai-thinking-136/stages/33-caravans.md), [karakter kimliği](ai-thinking-136/stages/34-character-identity.md). Mevcut teknik kapsam; dört aşamalı paket.

- [30 Kasım 2026 — CORE 35–38](ai-thinking-136/stages/35-character-importance.md): [statlar](ai-thinking-136/stages/36-character-stats.md), [yaşam döngüsü](ai-thinking-136/stages/37-character-lifecycle.md), [ilişkiler](ai-thinking-136/stages/38-character-relationships.md); kişi sicili bağımlılığı ve tasarım sınırları açık.

- [30 Kasım 2026 — CORE 39–42](ai-thinking-136/stages/39-character-behaviour.md): [aile](ai-thinking-136/stages/40-family-system.md), [hane](ai-thinking-136/stages/41-households-dynasties.md), [yoldaşlar](ai-thinking-136/stages/42-companions.md). Mevcut hareket veri kontrolü ve açık karakter bağımlılıkları; öneriler onay veya gerçek uygulama değildir.

- [30 Kasım 2026 — CORE 43–46](ai-thinking-136/stages/43-player-organization.md): [görev yetkisi](ai-thinking-136/stages/44-assignment-authority.md), [devletler](ai-thinking-136/stages/45-states.md), [devlet yönetimi](ai-thinking-136/stages/46-state-governance.md). Mevcut faction/ödeme kontrolleri, organizasyon ve görev tasarım bağımlılıkları.

- [30 Kasım 2026 — CORE 47–50](ai-thinking-136/stages/47-local-factions.md): [iç siyaset](ai-thinking-136/stages/48-internal-politics.md), [din ve mezhep](ai-thinking-136/stages/49-religion-denomination.md), [diplomatik ilişkiler](ai-thinking-136/stages/50-diplomatic-relations.md). Mevcut bölge tarihi/işlem sonucu düzeltmeleri; gerçek kişi ve topluluk sicili açık.

- [30 Kasım 2026 — CORE 51–54](ai-thinking-136/stages/51-messengers-communication.md): [raporlar](ai-thinking-136/stages/52-reports-knowledge.md), [devletler arası savaş kayıtları](ai-thinking-136/stages/53-interstate-war-records.md), [ordu kayıtları](ai-thinking-136/stages/54-army-records.md). Haberleşme bağımlılığı ve mevcut teknik kayıt kontrolleri.

- [30 Kasım 2026 — CORE 55–58](ai-thinking-136/stages/55-command-structure.md): [temin](ai-thinking-136/stages/56-recruitment.md), [sınıf sunumu](ai-thinking-136/stages/57-soldier-class-catalogue.md), [bireysel kayıt](ai-thinking-136/stages/58-individual-soldier-records.md). Mevcut veri/sunum düzeltmeleri ve açık komutan sicili.

- [30 Kasım 2026 — CORE 59–62](ai-thinking-136/stages/59-unit-group-records.md): [eğitim](ai-thinking-136/stages/60-training-progression.md), [lojistik raporu](ai-thinking-136/stages/61-logistics-reporting.md), [maaş muhasebesi](ai-thinking-136/stages/62-payroll-accounting.md). Mevcut kayıt ve rapor kontrolleri, eğitim bağımlılığı açık.

- [30 Kasım 2026 — CORE 63–66](ai-thinking-136/stages/63-morale-reporting.md): [katalog kapsamı](ai-thinking-136/stages/64-weapon-catalogue-audit.md), [G14 görsel kapısı](ai-thinking-136/stages/65-weapon-visual-gate.md), [mekanik kapsamı](ai-thinking-136/stages/66-weapon-mechanics-scope.md). Mevcut moral raporu ve açık bağımlılıklar; yeni silah/görsel/mekanik yok.

- [30 Kasım 2026 — CORE 67–70](ai-thinking-136/stages/67-armor-clothing-records.md): [mekanik kapsam](ai-thinking-136/stages/68-armor-mechanics-scope.md), [kalkan sicili](ai-thinking-136/stages/69-shield-records-scope.md), [binek profil bütünlüğü](ai-thinking-136/stages/70-mount-profile-integrity.md). Mevcut kayıt ve profil kontrolleri; yeni içerik ve sanat yok.

- [30 Kasım 2026 — CORE 71–74](ai-thinking-136/stages/71-equipment-record-scope.md): [başlangıç veri kontrolü](ai-thinking-136/stages/72-deploy-input-integrity.md), [arazi kapsamı](ai-thinking-136/stages/73-battlefield-scope.md), [sektör sayısı bütünlüğü](ai-thinking-136/stages/74-sector-count-integrity.md). Mevcut geçerli akış korunur; nihai ekipman ve coğrafya açık.

- [30 Kasım 2026 — CORE 75–78](ai-thinking-136/stages/75-deployment-ui-integrity.md): [görsel dizilim kapsamı](ai-thinking-136/stages/76-formation-visual-scope.md), [emir kapsamı](ai-thinking-136/stages/77-order-scope.md), [animasyon kayıt bütünlüğü](ai-thinking-136/stages/78-animation-record-integrity.md). Mevcut arayüz ve görsel kayıt kontrolleri.

- [30 Kasım 2026 — CORE 79–82](ai-thinking-136/stages/79-animation-metadata-integrity.md): [menzilli kapsam](ai-thinking-136/stages/80-ranged-content-scope.md), [binek kapsamı](ai-thinking-136/stages/81-mounted-content-scope.md), [fizik kapsamı](ai-thinking-136/stages/82-physics-scope.md). Genel ilk tur; görsel metadata kontrolü, açık kapsamlar ikinci ayrıntılı turda yeniden ele alınacak.

- [30 Kasım 2026 — CORE 83–86](ai-thinking-136/stages/83-balance-scope.md): [kuşatma kapsamı](ai-thinking-136/stages/84-siege-scope.md), [sonuç ekranı](ai-thinking-136/stages/85-result-presentation-integrity.md), [insan modeli kapsamı](ai-thinking-136/stages/86-human-model-scope.md). İlk tur sonuç sunumu düzeltmesi, G14 korunur.

- [30 Kasım 2026 — CORE 87–90](ai-thinking-136/stages/87-character-appearance-scope.md): [görsel havuz](ai-thinking-136/stages/88-visual-pool-integrity.md), [at modeli kapsamı](ai-thinking-136/stages/89-horse-model-scope.md), [sivil model kapsamı](ai-thinking-136/stages/90-civilian-model-scope.md). İlk tur teknik veri kontrolü; yeni sanat yok.

- [30 Kasım 2026 — CORE 91–94](ai-thinking-136/stages/91-environment-prop-scope.md): [görünürlük indeksi](ai-thinking-136/stages/92-anchor-query-integrity.md), [frame sözleşmesi](ai-thinking-136/stages/93-animation-frame-contract.md), [insan animasyonu kapsamı](ai-thinking-136/stages/94-human-animation-scope.md). İlk tur teknik kontroller; yeni sanat yok.

- [30 Kasım 2026 — CORE 95–98](ai-thinking-136/stages/95-animation-lifecycle-integrity.md): [at animasyonu](ai-thinking-136/stages/96-horse-animation-scope.md), [binici animasyonu](ai-thinking-136/stages/97-mounted-animation-scope.md), [çevre animasyonu](ai-thinking-136/stages/98-environment-animation-scope.md). İlk tur yaşam döngüsü kontrolleri; sanat kapıları korunur.

- [30 Kasım 2026 — CORE 99–102](ai-thinking-136/stages/99-individual-ai-scope.md): [birlik kapsamı](ai-thinking-136/stages/100-group-ai-scope.md), [komutan kapsamı](ai-thinking-136/stages/101-commander-ai-scope.md), [kampanya simülasyonu yapılandırması](ai-thinking-136/stages/102-world-ai-config-integrity.md). İlk tur teknik veri kontrolü.

- [30 Kasım 2026 — CORE 103–106](ai-thinking-136/stages/103-city-ai-scope.md): [ticaret paneli](ai-thinking-136/stages/104-caravan-trade-ui-integrity.md), [diplomatik kapsam](ai-thinking-136/stages/105-diplomatic-ai-scope.md), [karşılaşma paneli](ai-thinking-136/stages/106-encounter-overlay-integrity.md). İlk tur ortak teknik UI kontrolü.

- [30 Kasım 2026 — CORE 107–110](ai-thinking-136/stages/107-quest-record-integrity.md): [şablon aktarımı](ai-thinking-136/stages/108-quest-template-integrity.md), [sözleşme kapsamı](ai-thinking-136/stages/109-contract-scope.md), [diyalog kapsamı](ai-thinking-136/stages/110-dialogue-scope.md). İlk tur görev kayıt kontrolleri.

- [30 Kasım 2026 — CORE 111–114](ai-thinking-136/stages/111-world-event-record-integrity.md): [oyuncu ilerleme kapsamı](ai-thinking-136/stages/112-player-progression-scope.md), [kampanya devamlılığı](ai-thinking-136/stages/113-campaign-continuity-scope.md), [sanat yönetimi](ai-thinking-136/stages/114-art-direction-scope.md). İlk tur olay kaydı kontrolleri.

- [30 Kasım 2026 — CORE 115–136 ve ilk tur kapanışı](ai-thinking-136/FIRST-PASS-CLOSURE.md): 22 başlık kayıtları, gerçek teknik kapsam, doğrulama eksikleri ve ikinci ayrıntılı tur yaklaşımı. [136 başlık durumu](ai-thinking-136/PROGRESS.md).

- [CORE ikinci tur geliştirme ana promptu](ai-thinking-136/SECOND-PASS-PROMPT.md) — 2.314 alt kararın ayrı kabulü, gerçek uygulama, CORE iki geçişi, GitHub/QA disiplini. İkinci tur uygulaması henüz başlamadı.

- [CORE ikinci tur yürütme merkezi](ai-thinking-136/second-pass/README.md) — 2314 ayrı alt karar, P2-00 başlangıç kanıtı ve 01 paketleri; exact CI/browser açık.

- [CORE P2-01.02 menü arka planı](ai-thinking-136/second-pass/P2-01.02.md) — mevcut CSS atmosferi, responsive ışık, opak fallback ve izole Chromium kanıtı; tam oyun kabulü açık.

- [CORE P2-01.03–01.04 logo ve tipografi](ai-thinking-136/second-pass/P2-01.03-01.04.md) — tek yerel geçici SVG, başlık hiyerarşisi, altı viewport; gerçek oyun ve final sanat kabulü açık.
