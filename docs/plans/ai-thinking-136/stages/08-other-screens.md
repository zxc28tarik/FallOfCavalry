# 08 — Diğer oyun ekranları
2026-11-30 · IN_PROGRESS · başlangıç 1e3bff07698b40f6813b2aac513b4b73e86b185c. 07 exact iki PASS. Kök web kapsamı; 3D IMP önceki kararları ayrı korunur. MASTER 23 özgün başlık.

## İlk geçiş 01–16
01 sorun: mevcut ekranların gerçek kullanımı ve hatalı sunum, 02 kayıt yuvası seçimi/aktarımı/ret/Esc, kamp nöbet değişimi, 03 eski UI ve ortak Türkçe dil, 04 gerçek SaveManager/CampUI kullan, 05 yeni ekran yerine mevcut mekanik düzeltmesi, 06 kamp refresh boş info ve transfer hardcoded manual1/başarısız import kapanması, 07 kolaylık ve yanlış kayıt riski, 08 kullanıcıya doğru durum bilgisi; insan testi yok, 09 doğru seçili kayıt ve açık ret, 10 mevcut sefer verisi kayıt özeti değildir, 11 Türkçe ve aria etiketleri, 12 yeni karakter/organizasyon/ekipman ekranı icat edilmez, 13 küçük değişiklik, 14 seçili slot, metin korunması, kamp refresh, 15 invalid import ve yanlış tuş etkileşimi test, 16 gerçek kanıt beklenir. 17 Reflection ve 01–16 ikinci geçiş exact sonuç sonrası.

## MASTER 23 alt başlık
| ID | Konu | Önceki kaynak ve karar |
|---|---|---|
| 08.01 | Karakter ekranı | Karakter ekranı için ayrı gerçek UI doğrulanmadı; 34–44. |
| 08.02 | Envanter ekranı | Şehir pazarında envanter miktarı, kamp taşıma bilgisi mevcut; tam ekran 28/61. |
| 08.03 | Ekipman ekranı | Tam kampanya ekipman ekranı doğrulanmadı; 71; 3D sabit arketip kararı korunur. |
| 08.04 | Ordu yönetimi ekranı | Canvas roster/deploy, 3D ayrı grup hazırlığı var; kampanya yönetimi 54/59. |
| 08.05 | Asker geliştirme ekranı | Settlement upgradePanel mevcut, erişim ve mekanik kanıtı ayrı; 60. |
| 08.06 | Yoldaş ekranı | Yoldaş UI doğrulanmadı; 42. |
| 08.07 | Organizasyon ekranı | Organizasyon UI doğrulanmadı; 43. |
| 08.08 | Hizip ekranı | Yerel hizip UI doğrulanmadı; 47. |
| 08.09 | Aile ekranı | Aile ekranı doğrulanmadı; 40/41. |
| 08.10 | Diplomasi ekranı | CityServicesUI renderDiplomacy mevcut; 50. |
| 08.11 | Devlet ekranı | Devlet ekranı doğrulanmadı; 45/46. |
| 08.12 | Mülk yönetimi ekranı | Mülk ekranı doğrulanmadı; 25. |
| 08.13 | Kervan yönetimi ekranı | Kervan alanı/kontrat mevcut; tam kervan yönetimi 33. |
| 08.14 | Görev günlüğü | QuestManager ve gizli questPanel var; görünür günlük ve gerçek akış 107. |
| 08.15 | Rapor ekranı | AccountingUI ve mevcut olay modalı var; tam rapor 52, eksik değer sunumu ayrıca incele. |
| 08.16 | Karşılaşma ekranı | EncounterManager ve encounterModal mevcut; 106. |
| 08.17 | Diyalog ekranı | Tam diyalog sistemi doğrulanmadı; 110. |
| 08.18 | Savaş öncesi hazırlık ekranı | 3D IMP-247 önceki tasarım ve hazırlık kanıtı korunur; 72/75. |
| 08.19 | Birlik konuşlandırma ekranı | 3D mevcut konuşlandırma; 75, tekrar uygulama yok. |
| 08.20 | Savaş sonucu ekranı | 3D mevcut sonuç; 85, kampanya bağlantısı ayrı; Canvas sonucu 06C. |
| 08.21 | Duraklatma menüsü | Mevcut pause 05 ve 3D ayrı doğrulanmış; yeniden yazma yok. |
| 08.22 | Kayıt ekranı | SaveManager mevcut kayıt paneli; 08A seçili yuva ve aktarım durum bilgisi. |
| 08.23 | Yükleme ekranı | SaveManager mevcut yükleme; 08A hatada kapanmama ve seçili yuva, 128 kalıcılık/atomiklik. |

## Uygulama 08A
- bdb67fbe1666ca865f8ea0fa62d1e1990da84ea3: CampUI getInfo/merged refresh, UIManager mevcut lojistik ve nöbet olasılığı hesabını tekrar kullanır, Türkçe, aria-pressed; kamp mekanikleri değişmedi. Unit test mevcut ağırlık/kapasite ve değişen nöbet verisi. Kamp ana envanter ekranı değildir.
- SaveManager mevcut kayıt paneli Türkçe, mevcut sefer sayıları olarak işaretlendi. Aktarım slotu açıkça gösterilir; E dışa aktarımı görünür pencereye açar, I doğrudan eski textarea içeriğini içe almak yerine pencere açar. UIManager aktarım düğmeleri seçili yuvayı kullanır. Hatalı içe aktarma açık kalır ve durum mesajı gösterir; Esc pencereyi kapatır, mevcut kayıt paneline dönülür. InputManager boş/başarısız yükleme paneli kapatmaz. Core input transfer açıkken information overlay ile engellenir. Kayıt formatı, save-system, oyun hesapları değiştirilmedi.
- 08B gerçek Chromium kontrolü: runtime API ile manual2 aktarım aç, geçersiz JSON gir, hata ve metnin korunması, Escape ve geri dönüş. Geçersiz metin storage aşamasından önce reddedilir. Başarılı import ve overwrite onayı/atomik geri alma 128'de ayrıca doğrulanmalı; burada eklenmedi. Kamp gerçek DOM nöbet ve accounting eksik veriler ayrıca açık. Mevcut 3D/Unity/şehir sistemi değişmedi. Geri alma 08B sonra 08A, 07 kabul kaydı korunur. Exact CI bekleniyor.

## 08C — test hataları ve düzeltme
3ecd3f4d17af654134034e5e4c139de2f2a0b589 exact Web validation [46381415566](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46381415566) FAIL 522/523, tek eski İngilizce title/body beklentisi; Chromium [46381415300](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46381415300) FAIL job 141721163823: #uiPanel z55 #btnImportSave click intercept. 2a096208b456d47e83e331e3502a8930b2c437d4 düzeltme: dört exact metin beklentisi Türkçeye uyumlandı, assertion kaldırılmadı; #saveTransferModal z60; mevcut test force click kullanmıyor. 09–10 aynı paket, yeni exact doğrulama beklenir. Reflection: yerelleştirme önce eski beklentileri taramalı; child modal gerçek stacking ve pointer testi zorunlu. 08 IN_PROGRESS.

## İkinci geçiş / kabul 30 Kasım
Exact f0036dac54fc95168f165e93e542d7219d78e6eb: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46382684733), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46382684686) completed/success. 524/524 unit; full 936 passed, 1 skipped. Reflection ve 01–16 tekrar: mevcut teknik amaç ve gerçek test korundu, yeni tasarım gerekmiyor; kaynak/girdi ve scope açık, mevcut callback ve 2D/3D ayrımı korunur, kullanıcı deneyimi ve bütün doğal akışlar ölçülmedi, gerçek testte doğrulanan davranışla sınırlı kabul. 08 kayıt aktarım invalid metin ve Esc, 09 pointer/camera izolasyonu, 10 merkez no-op kontrolü geçti. DONE yalnız mevcut teknik kapsam; doğal successful import ve full input/renderer/visual kabulü ayrı. 
