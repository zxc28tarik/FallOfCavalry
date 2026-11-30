# 09 — Kontroller ve etkileşim
2026-11-30 · IN_PROGRESS. Kullanıcı açık talebi: bundan sonra 136 sırasını ikişerli paketlerle ele al, 09+10 birlikte. Her aşamanın özgün alt başlıkları, ayrı karar kaydı ve kabul kanıtı korunur; 08 testleri başarısız olduğundan 08C düzeltmesi aynı pakette. Önceki 3D IMP-247 kararı ve doğrulanmış 3D eb61a0fcdc3ac7c95817503a55978919d37c87f7 korunur. Bu paket yalnız kök web input/harita kamera ve kayıt arayüzü, savaş simülasyonu/3D/Unity değişmez. Kaynak başlangıç 3ecd3f4d17af654134034e5e4c139de2f2a0b589.

## İlk geçiş 01–16
01 açık bilgi ekranları ve canvas girdisi çakışıyor, 02 fare basma/taşıma/bırakma/pencere kaybı ve modal, 03 önceki sağ tık ve seçili grup KISS kararı korunur, 04 ortak isInformationOverlayOpen kullanılır, 05 yeni input framework yerine mevcut korumayı genişlet, 06 gerçek pointer/core/keyboard yolları ayrı bulundu, 07 menü odağı ile canlı oyun durumu ayrımı, 08 kullanıcı kontrolü tutarlı; insan testi yok, 09 istem dışı harita eylemi engelleme, 10 mevcut geri bildirim korunur, 11 kapatılabilir bilgi ekranı, 12 yeni savaş seçimi/emir/diyalog yok, 13 küçük guard/cancel helper, 14 mouseleave/blur ve lifecycle cleanup, 15 pointer leak ve stale state test, 16 tüm girdilerin kapsamlı izolasyonu iddia edilmez. İkinci geçiş exact CI sonrası.

## MASTER 19 alt başlık
| ID | Özgün başlık | Kaynak ve karar |
|---|---|---|
| 09.01 | Fare kontrolleri | InputManager ve core input mevcut; açık modalda map/battle canvas girdisi koruması. |
| 09.02 | Klavye kontrolleri | Mevcut kısayol ve metin alanı koruması; kayıt/hesap ekranları core klavye engeline dahil. |
| 09.03 | Tekli seçim | 3D IMP 03.04 tek grup; kök Canvas eski seçim, değiştirme. |
| 09.04 | Çoklu seçim | 3D IMP 03.05 ve 19.14; mevcut karar, yeni root seçim motoru yok. |
| 09.05 | Alan çizerek seçim | 3D önceki seçim kaynakları yeniden teyit edilmeli; alan çizerek seçim tamamlandı varsayılmaz. |
| 09.06 | Nesne seçimini kaldırma | 3D IMP 03.06; root seçim semantiği değiştirilmedi. |
| 09.07 | Sağ tıklama davranışları | 3D IMP 07.01 sağ tık bağlamsal menü kararı; root kampanya sağ tık davranışı korunur. |
| 09.08 | Sol tıklama davranışları | Root harita hedef/şehir giriş, 3D grup seçimi ayrı korunur. |
| 09.09 | Çift tıklama davranışları | Çift tıklama genel davranışı bu tur doğrulanmadı. |
| 09.10 | Sürükleme işlemleri | Root sağ fare tracking mouseleave/blur ile temizlenir; yeni drag davranışı yok. |
| 09.11 | Kısayol tuşları | Mevcut kısayollar korunur; kayıt aktarım pencere hatası 08C. |
| 09.12 | Emir verme kontrolleri | 3D IMP komut etkileşimi korunur, yeni savaş davranışı yok. |
| 09.13 | Emir iptal etme | 3D IMP 07.05; root mevcut iptal korunur; stale pointer temizliği. |
| 09.14 | Dünya haritası kontrolleri | Root sol tık, yakın şehir, sağ tık ve zoom; modal girdi izolasyonu. |
| 09.15 | Savaş kontrolleri | 3D IMP önceki gerçek HUD/selection testleri; değiştirilmedi. |
| 09.16 | Şehir içi etkileşim | 07 gerçek DOM alan/bina/çıkış geçti. |
| 09.17 | Diyalog kontrolleri | Tam diyalog 110'a bağlı. |
| 09.18 | Arayüz ile oyun kontrollerinin çakışmaması | 09A doğrudan canvas ve core input koruması, saveLoad/accounting; modal stacking 08C; tam global focus stack açık. |
| 09.19 | Kontrol geri bildirimleri | Mevcut etkileşim ipuçları; 3D IMP 07.09, 22.06, 22.10; yeni savaş geri bildirimi yok. |

## Uygulama 09A
2a096208b456d47e83e331e3502a8930b2c437d4: UIManager information overlay saveLoadOpen/accounting dahil; GameInputManager isPointerUiBlocked, doğrudan canvas event guard, sağ fare leave/blur reset; GameFlowManager cleanup; core input mouse/touch/teker ve sorgularda guard. Mevcut eylemler ve kısayol atamaları korunur. 08C z-index düzeltmesi. Smoke canlı API overlay pan ve pointer cancel; gerçek tüm fiziksel input senaryoları, touch cihazı ve global modal stack açık. Geri alma 09A/10A ortak commit revert; 08C ayrı tekrar gerekebilir. 

## İkinci geçiş / kabul 30 Kasım
Exact f0036dac54fc95168f165e93e542d7219d78e6eb: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46382684733), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46382684686) completed/success. 524/524 unit; full 936 passed, 1 skipped. Reflection ve 01–16 tekrar: mevcut teknik amaç ve gerçek test korundu, yeni tasarım gerekmiyor; kaynak/girdi ve scope açık, mevcut callback ve 2D/3D ayrımı korunur, kullanıcı deneyimi ve bütün doğal akışlar ölçülmedi, gerçek testte doğrulanan davranışla sınırlı kabul. 08 kayıt aktarım invalid metin ve Esc, 09 pointer/camera izolasyonu, 10 merkez no-op kontrolü geçti. DONE yalnız mevcut teknik kapsam; doğal successful import ve full input/renderer/visual kabulü ayrı. 
