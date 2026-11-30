# 33 — Kervan sistemi
2026-11-30 · IN_PROGRESS · başlangıç d064b9b935a6f17ffb16ba93fa91a0b46553e727. Kullanıcının dört aşamalı paket talebi. MASTER ve mevcut CityManager/EconomyManager/trade/contracts/world-ai/recruitment/SaveManager kaynakları incelendi. Kök web kapsamı, 3D/Unity ve final atlas değişmez.

## İlk geçiş 01–16
01 tekrarlanan hedef; 02 mevcut home/arrival; 03 geçici party modeli; 04 pickNextTarget; 05 yeni ekonomi yerine varış doğruluğu; 06 home dışlama mevcut hedefi tekrarlatıyor; 07 home korunur; 08 doğal seyahat ölçülmedi; 09 tutarlı hareket; 10 mevcut sunum; 11 gereksiz aynı hedef önleme; 12 gerçek yük/bütçe yok; 13 mevcut selector; 14 finite coords/string id; 15 iki şehir fixture; 16 coğrafi yol ve kalıcılık açık. Reflection ve tekrar actual CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 33.01 | Kervan oluşturma | Mevcut spawnPartyCaravan. |
| 33.02 | Kervan kimliği | Geçici world party id. |
| 33.03 | Kervan sahibi | Faction owner, bireysel mülk sahibi değil. |
| 33.04 | Kervan yöneticisi | Atanmış kişi yok. |
| 33.05 | Kervan personeli | Personel kaydı yok. |
| 33.06 | Kervan muhafızları | Muhafız kadrosu yok. |
| 33.07 | Taşıma hayvanları | Hayvan kaydı yok. |
| 33.08 | Kervan kapasitesi | Gerçek taşıma kapasitesi yok. |
| 33.09 | Kervan yükü | Gerçek yük yok. |
| 33.10 | Kervan bütçesi | Bütçe yok. |
| 33.11 | Başlangıç şehri | homeCityId korunur. |
| 33.12 | Hedef şehir | Mevcut targetX/Y; ulaşılan şehir hariç yeni hedef. |
| 33.13 | Güzergâh | Mevcut findRoadPath interpolasyon; gerçek yol ağı değil. |
| 33.14 | Kervan hareket hızı | Mevcut speed değişmedi. |
| 33.15 | Kervanın şehirden ayrılması | Mevcut spawn ve hareket. |
| 33.16 | Kervanın şehre ulaşması | Mevcut varışta hedef değişimi düzeltildi. |
| 33.17 | Kervanın mal satın alması | Gerçek alış işlemi yok. |
| 33.18 | Kervanın mal satması | Gerçek satış işlemi yok. |
| 33.19 | Kervan giderleri | Gider kaydı yok. |
| 33.20 | Kervan kazancı | Kazanç kaydı yok. |
| 33.21 | Kervan güvenliği | Mevcut görünür world party; güvenlik simülasyonu yok. |
| 33.22 | Kervan karşılaşmaları | Mevcut karşılaşma türü; değiştirilmedi. |
| 33.23 | Kervan kayıpları | Despawn gerçek kayıp değil. |
| 33.24 | Kervan görsel modelleri | Mevcut placeholder actor; final art yok. |
| 33.25 | Kervan raporları | Gerçek rapor yok. |
| 33.26 | Kervan yönetim zekâsı | Mevcut hedef döngüsü; yeni ticaret zekâsı yok. |

## Uygulama
pickOtherSettlement geçerli koordinat/ID, current arrived city exclusion caravan only; homeCityId değişmez. Diğer party seçiciler de geçersiz şehirleri dışlar. Mevcut hız, path interpolation, despawn ve karşılaşma davranışları değişmez. Tek şehirde mevcut roam fallback. Yeni save alanı yok.

## İkinci geçiş / kabul
Exact 530eee38b12409debb960ef167ee8ab6fa292fa3: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46418286666), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46418286735) completed/success. Reflection ve 01–16 tekrar: mevcut teknik düzeltme ve test kanıtları kabul; doğal akışlar ve gerçek ekonomik ağ/kişi sicili doğrulanmadı. DONE yalnız mevcut teknik kapsam.
