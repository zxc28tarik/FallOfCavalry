# 31 — Ticaret işlemleri
2026-11-30 · IN_PROGRESS · başlangıç d064b9b935a6f17ffb16ba93fa91a0b46553e727. Kullanıcının dört aşamalı paket talebi. MASTER ve mevcut CityManager/EconomyManager/trade/contracts/world-ai/recruitment/SaveManager kaynakları incelendi. Kök web kapsamı, 3D/Unity ve final atlas değişmez.

## İlk geçiş 01–16
01 gerçek teslimat; 02 partial sale/ledger; 03 mevcut ticaret; 04 CityManager; 05 mevcut sonuç qty kullan; 06 istenen qty görev ilerletiyor; 07 doğru ekonomi/kontrat ayrımı; 08 kullanıcı ölçümü yok; 09 gerçek miktar; 10 mevcut mesaj; 11 tutarlılık; 12 yeni politika yok; 13 küçük düzeltme; 14 actual delta/qty; 15 partial fixture; 16 event wiring doğrudan DOM test edilmedi. Reflection ve tekrar actual CI sonrası.

| ID | Özgün başlık | Karar |
|---|---|---|
| 31.01 | Mal satın alma | Mevcut buy ve doğrulama. |
| 31.02 | Mal satma | Mevcut sell ve gerçekleşen qty. |
| 31.03 | Satın alınabilir miktar | Mevcut stokla sınırlı partial fill. |
| 31.04 | Satılabilir miktar | Mevcut entry qty ile sınırlı partial fill; teslimat gerçek miktar. |
| 31.05 | Alıcının ödeme kapasitesi | Mevcut gold kontrolü. |
| 31.06 | Satıcının mal kapasitesi | Market stock doğrulaması 28. |
| 31.07 | Taşıma kapasitesi | Mevcut carry overcap; yeni hard cap yok. |
| 31.08 | Ticaret maliyeti | Mevcut spentGold. |
| 31.09 | Ticaret geliri | Mevcut earnedGold/deltaGold. |
| 31.10 | Ticari kazanç hesaplaması | Mevcut net nakit akışı; maliyet bazlı kâr yok. |
| 31.11 | Şehir içi ticaret | Mevcut city market UI. |
| 31.12 | Şehirler arası ticaret | Geçici bağlantılar ve world parties; gerçek mal akışı yok. |
| 31.13 | Devletler arası ticaret | Mevcut faction price etkisi; tam ağ yok. |
| 31.14 | Ticaret temsilcileri | Gerçek temsilci yok. |
| 31.15 | Ticaret izinleri | Mevcut şehir servis kilitleri; tam izin sistemi yok. |
| 31.16 | Ticaret kısıtlamaları | Mevcut stock/qty/price guard; yeni kısıtlama yok. |
| 31.17 | Ticaret geçmişi | Günlük net akış; tam işlem geçmişi yok. |
| 31.18 | Ticari anlaşmalar | Ticari anlaşma sistemi doğrulanmadı. |

## Uygulama
CityManager DELIVERED gerçek result.qty; dailyLedger result.deltaGold kullanır ve bozuk önceki değer null kalır. Fiyat, izin, kapasite ve kontrat tasarımı değişmedi. Test gerçek partial sell; callback ve kontrat bütün akışı ayrıca açık.

## İkinci geçiş / kabul
Exact 530eee38b12409debb960ef167ee8ab6fa292fa3: [Web validation](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46418286666), [Chromium](https://github.com/zxc28tarik/FallOfCavalry/actions/runs/46418286735) completed/success. Reflection ve 01–16 tekrar: mevcut teknik düzeltme ve test kanıtları kabul; doğal akışlar ve gerçek ekonomik ağ/kişi sicili doğrulanmadı. DONE yalnız mevcut teknik kapsam.
