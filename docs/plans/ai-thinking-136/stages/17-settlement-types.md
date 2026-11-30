# 17 — Yerleşim türleri
2026-11-30 · IN_PROGRESS · 17+18 ikili paket. Başlangıç 2b7ed6947b593db216ad0b18c468a726569c35b3. AI THINKING CORE kaynak belgesi, MASTER ve mevcut şehir GDD 01, faction art bible 03, city-scene-defs, city-state, settlement-picking kaynakları yeniden incelendi. 07'deki arayüz kararları korunur. Ana web kapsamı; Unity/3D savaş dalı değişmez. Nihai D00/G02/G03/G09 sanat ve coğrafya kapıları açık.

## İlk geçiş 01–16
01 mevcut yerleşim türü/konum doğruluğu; 02 eksik koordinat, gerçek origin, unknown type ve görünür seçim; 03 dört mevcut tür, tier ve role birbirine karıştırılmaz; 04 mevcut settlement-picking ve city-info-model; 05 yeni settlement taxonomy yerine kaynak doğruluğu; 06 missing x/y önce sıfıra düşüyor, subtitle eksik type'ı town gösteriyor; 07 geçerli origin ile bilinmeyen konumu ayrı tut; 08 oyuncu yanlış yerleşime tıklamasın; 09 mevcut seçeneklerin doğruluğu; 10 açık Türkçe tür; 11 unknown bilgisi; 12 yeni liman/çiftlik/maden/bağımsız üretim/göçebe tipi yok; 13 küçük doğrulama; 14 her koordinat ekseni ve gerçek 0; 15 fixture ve tam test; 16 mevcut dört tür dışında gerçek simülasyon iddiası yok. İkinci geçiş exact CI sonrası.

| ID | Özgün başlık | Kaynak ve karar |
|---|---|---|
| 17.01 | Büyük şehirler | city ve tier/role mevcut; tarihsel büyük şehir verisi D00/D01. |
| 17.02 | Küçük şehirler | town ve tier mevcut; sınıflandırma korunur, yeni pop eşikleri yok. |
| 17.03 | Köyler | village mevcut, agrarian rol; tam köy ekonomisi 23–33. |
| 17.04 | Kaleler | fort mevcut ve military rol; yeni kale/kuşatma mekanikleri yok. |
| 17.05 | Limanlar | port_area pasif, ayrı liman settlement türü doğrulanmadı; kullanıcı onayı gerekli. |
| 17.06 | Çiftlikler | Çiftlik bağımsız settlement türü doğrulanmadı; mevcut food/housing alanları bunun yerine geçmez. |
| 17.07 | Madenler | Bağımsız maden settlement tipi doğrulanmadı; üretim 27. |
| 17.08 | Kervansaraylar | caravan_area bina havuzu kervansaray; ayrı settlement tipi doğrulanmadı. |
| 17.09 | Askerî yerleşimler | fort ve city military role mevcut, ayrı askerî settlement veya aktif military_area yok. |
| 17.10 | Bağımsız üretim tesisleri | production_area içindeki binalar mevcut; bağımsız tesis tipi doğrulanmadı. |
| 17.11 | Göçebe yerleşimleri | Göçebe settlement tipi doğrulanmadı; 14/47. |
| 17.12 | Yerleşimlerin bağlı oldukları idari yapılar | Mevcut owner/faction/role ve city tier; resmi idari hiyerarşi D00/24. Konum seçimi ve tür gösterimi düzeltildi. |

## Uygulama 17A
39656baa0c9fe5e8d631601f9f3cf88b05d24610: js/systems/settlement-picking.js finite x/y fallback, koordinat yoksa NaN ve mesafe Infinity; mevcut gerçek 0 geçerli. js/ui/city-info-model.js getSettlementTypeLabel dört mevcut türü Türkçeleştirir, eksik/unsupported türü bilinmiyor gösterir. CityServicesUI subtitle yeni helper. Unit test gerçek origin ve eksik konum ayrımı. Tür/rol/tier, ekonomi, kayıt şeması ve harita yerleşimi değişmedi. Nihai tarihsel taksonomi D00 açık. 

## İkinci geçiş / kabul
Exact 563a570baa3a8ccedf88570e538cf0d1fff7d083: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46388524500) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46388524583) completed/success. Overview hidden 447541, leaked 0, visible 70, full runtime completed PASS_BOOT_WORLD_SAVELOAD. Önceki HUD timeout tekrarlanmadı, kesin nedeni belirlenmedi. Reflection ve 01–16: önceki problem ve kaynak kapsamı, mevcut küçük düzeltmeler, gerçek test, korunmuş değerler ve açık doğal/nihai görsel kapsam yeniden değerlendirildi. DONE mevcut teknik kapsamla sınırlı; tarihsel takvim, gerçek bilgi snapshot, final şehir art ve yeni türler açık.
