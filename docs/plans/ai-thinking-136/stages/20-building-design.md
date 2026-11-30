# 20 — Bina tasarımı
2026-11-30 · IN_PROGRESS · başlangıç 563a570baa3a8ccedf88570e538cf0d1fff7d083. Önceki city-overhaul 01,02,03,05 ve city-state/scene/catalog kaynakları esas. MASTER korunur. Dokuz işlevsel alan + pasif port = 10 şablon alanı; altyapı ayrı görünmez, diplomasi iç çekirdekte. Askerî ve liman kararları korunur.

## İlk geçiş 01–16
01 kaynak bina katalog sözleşmesi ve gerçek art durumu; 02 area pool/overlay/manifest/servis; 03 özgün 2D ve tek perspektif; 04 mevcut catalogue API; 05 yeni bina çizmek yerine veri referansını koru; 06 list API shallow array alias; 07 erişim ve kaynak mutation ayrımı; 08 gerçek siluet/estetik ölçülmedi; 09 işlev etiketi; 10 planlanan etki vs uygulanmış mekanik; 11 oyuncuya açık bilgi; 12 iç mekân gezintisi/nihai art yok; 13 mevcut getCityBuildingDef kopyasını kullan; 14 tüm mevcut scene referansları, visible infrastructure; 15 unit mutation regression; 16 final art onayı açık. Reflection actual CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 20.01 | Bina geometrisi | 2D base/overlay ve mevcut area hotspot, yeni 3D geometri yok. |
| 20.02 | Bina boyutları | Aynı alan siluetinde uyumlu oran; gerçek asset yok. |
| 20.03 | Bina katları | Katlar final çizim tasarımı. |
| 20.04 | Bina cepheleri | Faction art bible cephe farkları; final çizim açık. |
| 20.05 | Çatılar | Medeniyet çatı farkları korunur. |
| 20.06 | Pencereler | Pencere tasarımı final asset. |
| 20.07 | Kapılar | Kapı tasarımı final asset. |
| 20.08 | Balkonlar | Balkon gerekliliği bina tipine bağlı; final art. |
| 20.09 | Merdivenler | Merdiven görseli final art; gezinti yok. |
| 20.10 | Sütunlar | Sütunlar tip/faction art. |
| 20.11 | Kemerler | Kemerler tip/faction art. |
| 20.12 | Taş yüzeyler | Taş malzeme final art G02/G09. |
| 20.13 | Ahşap yüzeyler | Ahşap malzeme final art. |
| 20.14 | Sıva yüzeyleri | Sıva malzeme final art. |
| 20.15 | Metal parçalar | Metal malzeme final art. |
| 20.16 | Yapı süslemeleri | Süsleme tip/faction art. |
| 20.17 | Bina iç mekânları | Bina içine girilmeyecek; interior gameplay yok. |
| 20.18 | Bina dış mekânları | Base/overlay ile dış görünüm; final art açık. |
| 20.19 | Bina çevresindeki nesneler | Altyapı büyük bina olarak çizilmez; çevre prop ayrı. |
| 20.20 | Bina ışıklandırması | Ortak ışık yönü faction art bible; final art G02. |
| 20.21 | Bina yaşanmışlık hissi | Yaşanmışlık hissi için final çizim değerlendirmesi; yeni asset yok. |
| 20.22 | Bina hasarı ve yıpranması | Hasar/yıpranma görseli doğrulanmadı; mekanik icat edilmez. |
| 20.23 | Bina çeşitlendirme sistemi | Beş manifest template, baseImage boş, alan doluluk varyantları ve katalog referans testleri. |
| 20.24 | Bina kullanımının görsel olarak anlaşılması | Mevcut label/service bağlantıları korunur; amaçlanan fayda/olası bedel etiketi; gerçek siluet testi açık. |

## 20A
city-building-catalog listCityBuildingDefs ve listCityBuildingsForService mevcut derin alan kopyası helper'ını kullanır; kaynak array mutation önlenir, katalog değerleri değişmez. tests/unit/city-area-catalog.test.js beş sahnenin bina referans/slot uyumu, altyapı görünmezliği, kaynak array koruması ve 19 görsel doluluk kontrolü. Osmanlı manifest status template, boş baseImage; final G09/G02/G03 açık. Bu tur yeni geometri, cephe, sanat veya mekanik üretilmedi. 

## İkinci geçiş / kabul
Exact 401b42bddd2cfc46ef5e3bd1659d1725b04c5fb3: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46389436193) ve [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46389436043) completed/success. Reflection + 01–16 tekrar: mevcut görsel doluluk ve kaynak veri problemleri kapsamındaki küçük düzeltme ve test başarılı; önceki GDD korunur, yeni mekanik veya final art kabulü yok. DONE mevcut teknik kapsamla sınırlı; gerçek inşa sınırı, başlangıç dağılımı, kilitli dolu legacy kayıt ve görseller açık.
