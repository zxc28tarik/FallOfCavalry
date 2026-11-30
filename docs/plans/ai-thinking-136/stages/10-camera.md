# 10 — Kamera sistemi
2026-11-30 · IN_PROGRESS. Kullanıcı açık talebi: bundan sonra 136 sırasını ikişerli paketlerle ele al, 09+10 birlikte. Her aşamanın özgün alt başlıkları, ayrı karar kaydı ve kabul kanıtı korunur; 08 testleri başarısız olduğundan 08C düzeltmesi aynı pakette. Önceki 3D IMP-247 kararı ve doğrulanmış 3D eb61a0fcdc3ac7c95817503a55978919d37c87f7 korunur. Bu paket yalnız kök web input/harita kamera ve kayıt arayüzü, savaş simülasyonu/3D/Unity değişmez. Kaynak başlangıç 3ecd3f4d17af654134034e5e4c139de2f2a0b589.

## İlk geçiş 01–16
01 zoom sırasında kamera merkezi kayması ve modal kenar kaydırma, 02 zoom limitleri/no-op/kenar, 03 mevcut harita projeksiyonu, 04 ortak WorldManager kamera metodu, 05 cursor anchor yerine merkez (mevcut dimetric config merkeze bağlı), 06 gerçek view-config/WorldSim pan ve clamp, 07 zoom odağı ile dünya sınırı, 08 deneyim insan ölçümü yok, 09 yönelimi koru, 10 mevcut harita görünümü, 11 ani kaymayı azalt, 12 3D kamera ve şehir gezintisi değiştirme, 13 mevcut merkez hesabı, 14 finite ve pozitif factor/limit, 15 merkez invariant/overlay pan, 16 kenar clamp ve takip davranışının kapsamı açık. İkinci geçiş exact CI sonrası.

## MASTER 15 alt başlık
| ID | Özgün başlık | Kaynak ve karar |
|---|---|---|
| 10.01 | Dünya haritası kamerası | Root WorldManager/WorldSimManager mevcut; merkez koruyan zoom. |
| 10.02 | Şehir kamerası | Alan tabanlı statik şehir sahnesi; şehir gezintisi yok, yeni kamera yok. |
| 10.03 | Savaş kamerası | 3D ayrı kaynak, IMP 03.01–03.03 ve 13.06–13.10; mevcut. |
| 10.04 | Kamera dönüşü | 3D mevcut; dünya dönüşü yeni karar gerektirir. |
| 10.05 | Kamera eğimi | 3D mevcut; dünya eğimi değiştirilmedi. |
| 10.06 | Yakınlaştırma | Mevcut factor ve min/max, zoomMapCamera merkez korur. |
| 10.07 | Uzaklaştırma | Mevcut factor ve min/max, zoomMapCamera merkez korur; sıfır/invalid girdi no-op. |
| 10.08 | Kamera hareket hızı | Mevcut hız/Shift/zoom ölçeği korunur. |
| 10.09 | Kamera yumuşatma | Mevcut pan ivme ve sönümleme; bilgi penceresi açıkken hız sıfır. |
| 10.10 | Kamera sınırları | Mevcut clampCameraToWorld korunur; kenarda merkez kayabilir. |
| 10.11 | Nesne takip etme | Mevcut followParty davranışı korunur; yeni takip mekanizması yok. |
| 10.12 | Birliğe odaklanma | Root centerCameraOnParty, 3D IMP 03.03; mevcut. |
| 10.13 | Kamera çarpışmaları | 3D kamera fiziksel çarpışma kanıtı doğrulanmadı; root 2D yeni fizik yok. |
| 10.14 | Savaş sektörleri arasında kamera geçişi | 3D IMP 10.01, 21.03; mevcut önceki kapsam; yeni entegrasyon yok. |
| 10.15 | Kamera konumunun korunması | İç bölgede zoom merkezi korunur; mevcut kayıt/kamera konumu ve şehir dönüş davranışları değiştirilmedi; tüm geçişler 123/128. |

## Uygulama 10A
2a096208b456d47e83e331e3502a8930b2c437d4: WorldManager.zoomMapCamera mevcut factor/min/max/clamp, iç viewport merkezi korunur; InputManager wheel bu API, delta=0/invalid yok. WorldSimManager overlay/paused pan engeli ve hız sıfırlama; mevcut zoom/hız/Shift/ivme/sönümleme/followParty korunur. Unit tests/map-camera-zoom.test.js merkez/no-op/invalid; Chromium runtime API fixture center, overlay edge pan, pointer cancel. Gerçek kullanıcı fare tekerleği, sınır ve diğer renderer tam doğrulaması açık. 3D/Unity değiştirilmedi. 

## İkinci geçiş / kabul 30 Kasım
Exact f0036dac54fc95168f165e93e542d7219d78e6eb: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46382684733), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46382684686) completed/success. 524/524 unit; full 936 passed, 1 skipped. Reflection ve 01–16 tekrar: mevcut teknik amaç ve gerçek test korundu, yeni tasarım gerekmiyor; kaynak/girdi ve scope açık, mevcut callback ve 2D/3D ayrımı korunur, kullanıcı deneyimi ve bütün doğal akışlar ölçülmedi, gerçek testte doğrulanan davranışla sınırlı kabul. 08 kayıt aktarım invalid metin ve Esc, 09 pointer/camera izolasyonu, 10 merkez no-op kontrolü geçti. DONE yalnız mevcut teknik kapsam; doğal successful import ve full input/renderer/visual kabulü ayrı. 
