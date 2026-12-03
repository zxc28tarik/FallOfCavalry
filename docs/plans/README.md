# FallOfCavalry Web — güncel belge dizini

Yalnız ana web kampanyası; ayrı WebGL RTS ve Unity için aşağıdaki kapsam ayrımını kullan. Başlangıç talimatı: [AGENTS.md](../../AGENTS.md). Kullanıcının son açık onayı > güncel karar kayıtları > tarihsel kanıt. Tarihsel raporları güncel durum olarak yorumlama.

## Kararlar ve sistemler
| Konu | Açılacak belge |
|---|---|
| Dünya, sanat, save, motor ve yayın için onay/engel kapıları | [V2 karar ve risk defteri](web-rebuild-v2/03_KARAR_RISK_VE_UYUM.md) |
| Eski harita/art silme kararı, geçici procedural dünya | [18 Kasım kesin karar](2026-11-18-requested-legacy-world-art-deletion.md) |
| Şehir tasarımı, bina kataloğu, sanat, uygulama ve mekanikler | [Şehir belge seti](../city-overhaul/) |
| 2D teslim şartları, entegrasyon, katalog, kalite ve G14 | [Görsel V1 dizini](2d-visual-rebuild-v1/README.md), [V2 geçerlilik farkları](web-rebuild-v2/03_KARAR_RISK_VE_UYUM.md#c-eski-iki-planın-yeni-döneme-aktarılması) |
| Teknik yayın ve kaynak/çıktı ayrımı | [Release](../release-build.md), [AGENTS](../../AGENTS.md) |
| Kabul ve doğrulama | [V2 QA](web-rebuild-v2/04_KABUL_QA_KAPILARI.md), [regresyon](../regression-checklist.md) — yalnız izin verilen çalışma sırasında |

## Geliştirme planları
- [V2 yürütme merkezi](web-rebuild-v2/README.md): 131 koordinasyon paketi; [takip CSV](web-rebuild-v2/02_GOREV_TAKIP_V2.csv). 215 görsel ve 72 web görevinin yerine bağımsız +131 iş eklemez.
- [Web V1](web-development-v1/README.md): 72 görev; ayrıntılı görev ve bağımlılık kaydı. [2D V1](2d-visual-rebuild-v1/README.md): 215 görev/kapı, CSV ve JSON korunur. Her ikisinde V2'nin geçersiz kıldığı eski dünya verisi ve pilot varsayımlarını uygulama.
- [CORE 136/2314 giriş ve konu yönlendirmesi](ai-thinking-136/README.md): birinci tur kayıtları, ikinci tur kabulü ve önceki 247 karar ayrı. Tek bir ID ile ilgili dosyaya git; MASTER veya CSV'yi bütünüyle bağlama alma.

## Çalışma hatları
- Ana kampanya: main; kaynak `index.html`, `js/`, `css/`, `assets/`; çıktı `playable/`.
- Ayrı WebGL RTS: [hat uzlaştırma](ai-thinking-136/BRANCH-RECONCILIATION-2026-11-30.md), [sandbox giriş bilgisi](../../FOC-Visual-Sandbox/README_CURRENT.md). Doğru dal/SHA ve KISS kararları kontrol edilmeden port/merge yok.
- Unity: [ayrı repo](https://github.com/zxc28tarik/FallOfCavalry-Unity); burada değişiklik yapılmaz.

## Tarihsel kaynaklar (yalnız gerektiğinde)
- [17 Kasım denetim ve temizlik raporları](../archive/) — geçmiş SHA, dal envanteri, CI, lint, veri ve asset denetimleri. Geçmiş PASS ve açık riskler güncel kanıt değildir.
- [Plan/CORE tarihsel indeks ve kronoloji](../archive/2026-12-02-plan-and-core-history.md); [ilk tur kapanışı](ai-thinking-136/FIRST-PASS-CLOSURE.md); [eski ilerleme](../../progress.md).
- 17 Kasım bağımlılık uyarıları ve üretim/dev ayrımı için [risk notu](../archive/2026-11-17-web-current-ci-lint-and-dependencies.md) (yeniden doğrulama açık).

Yeni veya revize edilen proje kararını ve takip kaydını aynı çalışma içinde GitHub'a commit et; ilgili mevcut dizini güncelle. CSV/JSON kaynak kayıtları korunur. DONE, ilgili kabul kapsamı ve gerçek kanıtla sınırlıdır; eski tarihli GitHub'a aktarılmadı ifadeleri geçmiş durumu belirtir.
